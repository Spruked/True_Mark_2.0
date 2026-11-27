"""True Mark Mint website backend.

Serves the built React site and a small API:
  GET  /api/health     liveness check
  GET  /api/status     what is open to the public right now
  POST /api/inquiries  stores an early-access request in SQLite

Checkout and certification stay closed until the engines pass verification.
Nothing here simulates a purchase, a mint or a registry entry.
"""

from __future__ import annotations

import os
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr, Field

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = Path(os.environ.get("TRUEMARK_DATA_DIR", BASE_DIR / "data"))
DB_PATH = DATA_DIR / "inquiries.sqlite3"
DIST_DIR = Path(os.environ.get("TRUEMARK_DIST_DIR", BASE_DIR.parent / "frontend" / "dist"))
REGISTRY_URL = os.environ.get("TRUEMARK_REGISTRY_URL", "https://certsig.com/verify")

# Flip these only after the certificate and minting engines pass acceptance.
CERTIFICATION_OPEN = os.environ.get("TRUEMARK_CERTIFICATION_OPEN", "false").lower() == "true"
CHECKOUT_ENABLED = os.environ.get("TRUEMARK_CHECKOUT_ENABLED", "false").lower() == "true"

app = FastAPI(title="True Mark Mint website", docs_url=None, redoc_url=None)


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(DB_PATH)) as db, db:
        db.execute(
            """CREATE TABLE IF NOT EXISTS inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                received_at TEXT NOT NULL,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                interest TEXT NOT NULL,
                notes TEXT NOT NULL,
                client_ip TEXT
            )"""
        )


init_db()


class Inquiry(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    interest: Literal["knowledge", "heirloom", "legacy", "licensable", "unsure"] = "unsure"
    notes: str = Field(default="", max_length=2000)
    website: str = Field(default="", max_length=200)  # honeypot; people leave it empty


@app.get("/api/health")
def health() -> dict:
    return {"ok": True}


@app.get("/api/status")
def status() -> dict:
    return {
        "certification_open": CERTIFICATION_OPEN,
        "checkout_enabled": CHECKOUT_ENABLED,
        "registry_url": REGISTRY_URL,
    }


@app.post("/api/inquiries", status_code=201)
def create_inquiry(inquiry: Inquiry, request: Request) -> dict:
    if inquiry.website:
        # Bots fill the hidden field. Accept quietly, store nothing.
        return {"received": True}
    name = inquiry.name.strip()
    if not name:
        raise HTTPException(status_code=422, detail="Name is required.")
    with closing(sqlite3.connect(DB_PATH)) as db, db:
        cur = db.execute(
            "INSERT INTO inquiries (received_at, name, email, interest, notes, client_ip) "
            "VALUES (?, ?, ?, ?, ?, ?)",
            (
                datetime.now(timezone.utc).isoformat(),
                name,
                str(inquiry.email).lower(),
                inquiry.interest,
                inquiry.notes.strip(),
                request.client.host if request.client else None,
            ),
        )
        return {"received": True, "id": cur.lastrowid}


# Serve the prerendered site: every page is its own HTML file.
#   /how-it-works  -> dist/how-it-works/index.html
#   /how-it-works/ -> 301 to /how-it-works (one canonical address per page)
#   unknown paths  -> dist/404.html with status 404
if DIST_DIR.is_dir():
    app.mount("/assets", StaticFiles(directory=DIST_DIR / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def site(path: str):
        if path.startswith("api/"):
            raise HTTPException(status_code=404)
        if path.endswith("/") and path.strip("/"):
            return RedirectResponse(url="/" + path.strip("/"), status_code=301)
        root = DIST_DIR.resolve()
        candidates = [root / path / "index.html", root / path] if path else [root / "index.html"]
        for candidate in candidates:
            candidate = candidate.resolve()
            if candidate.is_file() and (candidate == root or root in candidate.parents):
                return FileResponse(candidate)
        return FileResponse(root / "404.html", status_code=404)
