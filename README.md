# True Mark Mint website

React + Vite frontend, FastAPI backend.

## Develop

```bash
# backend (port 13101)
cd backend
pip install -r requirements.txt
uvicorn app.main:app --port 13101 --reload

# frontend (Vite dev server proxies /api to 13101)
cd frontend
npm install
npm run dev
```

## Production

```bash
cd frontend && SITE_URL=https://your-domain npm run build
cd ../backend && uvicorn app.main:app --host 0.0.0.0 --port 13101
```

FastAPI serves `frontend/dist` and the API from one process.

## Pages and crawlers

Every page has its own URL and is prerendered to static HTML at build time, so
crawlers read finished pages without running JavaScript. React then takes over
for in-page interaction and navigation.

| URL | Page |
| --- | --- |
| `/` | Home |
| `/what-we-certify` | Certificate classes |
| `/how-it-works` | Certification process |
| `/assurance-levels` | Assurance levels |
| `/certification-and-nft` | Certification with or without an NFT |
| `/verify` | Verify a certificate |
| `/early-access` | Early-access request |

Each page gets its own title, meta description and Open Graph tags from
`frontend/src/routes.js`. With `SITE_URL` set, the build also writes canonical
URLs and `sitemap.xml`; `robots.txt` is always written. Trailing slashes
redirect (301) to the canonical address; unknown paths return the 404 page with
status 404.

## API

- `GET /api/health` liveness
- `GET /api/status` what is open: `certification_open`, `checkout_enabled`, `registry_url`
- `POST /api/inquiries` stores an early-access request in `backend/data/inquiries.sqlite3`

## Settings (environment variables)

- `TRUEMARK_CERTIFICATION_OPEN` / `TRUEMARK_CHECKOUT_ENABLED`: both `false` until the engines pass acceptance
- `TRUEMARK_REGISTRY_URL`: defaults to `https://certsig.com/verify`
- `TRUEMARK_DATA_DIR`, `TRUEMARK_DIST_DIR`

## Content

All copy and product data live in `frontend/src/content.js`. The certificate on
the page is a labeled specimen (not issued, not registered, not valid for
verification). No sample customers, prices or transactions.
