import { useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Certificate from "./components/Certificate.jsx";
import Engraving from "./components/Engraving.jsx";
import { ROUTES } from "./routes.js";
import {
  CLASSES,
  STEPS,
  LAYERS,
  PROFILES,
  COMPARE,
  REGISTRY_URL,
} from "./content.js";

/* ---------- Site chrome ---------- */

function UtilityBar() {
  return (
    <div className="utility">
      <div className="wrap utility-inner">
        <span className="utility-owner">A Pro Prime Series AI company</span>
        <nav aria-label="Utility">
          <Link to="/verify">Verify a certificate</Link>
          <a href={REGISTRY_URL} target="_blank" rel="noopener noreferrer">
            CertSig registry
          </a>
          <Link to="/early-access">Contact</Link>
        </nav>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Link to="/" className="brand" aria-label="True Mark Mint, home">
          <img src="/brand/tm-monogram.png" alt="" width="52" height="52" />
          <span className="brand-text">
            <span className="brand-name">True Mark <span className="brand-mint">Mint</span></span>
            <span className="brand-tag">Certified knowledge objects</span>
          </span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mainnav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Main" id="mainnav" className={open ? "mainnav open" : "mainnav"}>
          <NavLink to="/what-we-certify">What we certify</NavLink>
          <NavLink to="/how-it-works">How it works</NavLink>
          <NavLink to="/assurance-levels">Assurance levels</NavLink>
          <NavLink to="/certification-and-nft">Certification and NFTs</NavLink>
        </nav>
        <Link to="/early-access" className="btn btn-primary masthead-cta">
          Request early access
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand-name">True Mark Mint</span>
            <p>
              Certification of knowledge, heirlooms and legacy records, with
              sealed evidence and independent verification through CertSig.
            </p>
          </div>
          <nav aria-label="Certification" className="footer-col">
            <h2>Certification</h2>
            <Link to="/what-we-certify">What we certify</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/assurance-levels">Assurance levels</Link>
            <Link to="/certification-and-nft">Certification and NFTs</Link>
          </nav>
          <nav aria-label="Verification" className="footer-col">
            <h2>Verification</h2>
            <Link to="/verify">Verify a certificate</Link>
            <a href={REGISTRY_URL} target="_blank" rel="noopener noreferrer">
              CertSig registry
            </a>
          </nav>
          <nav aria-label="Company" className="footer-col">
            <h2>Company</h2>
            <Link to="/early-access">Request early access</Link>
            <Link to="/early-access">Contact</Link>
          </nav>
        </div>
        <div className="disclosures">
          <h2>Important information</h2>
          <p>
            True Mark Mint is a service of Pro Prime Series AI LLC. A True Mark
            certificate records evidence and its integrity. It is not legal
            advice, does not by itself establish copyright and does not
            guarantee admissibility in any court.
          </p>
          <p>
            An NFT is optional. Owning an NFT does not transfer copyright unless
            the governing contract says so. Licensing applies only to KL, HL and
            LL objects and is governed by the contract issued with them.
          </p>
          <p>
            Certification is not yet open. Prices are per certificate, in US
            dollars, and apply when certification opens. Bulk pricing is
            available on request. Forensic assurance levels go on sale only
            after their evidence checks have passed verification testing.
          </p>
          <p className="copyright">© 2026 Pro Prime Series AI LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Shared building blocks ---------- */

function PageHeader({ title, lede }) {
  const { pathname } = useLocation();
  const route = ROUTES.find((r) => r.path === pathname);
  return (
    <div className="pagehead">
      <Engraving />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li aria-current="page">{route ? route.nav : title}</li>
          </ol>
        </nav>
        <h1>{title}</h1>
        {lede && <p className="pagehead-lede">{lede}</p>}
      </div>
    </div>
  );
}

function SidePanels({ show = ["early", "verify"] }) {
  return (
    <aside className="side" aria-label="Next steps">
      {show.includes("early") && (
        <div className="panel">
          <h2>Certification opens soon</h2>
          <p>
            Leave your details and we'll email you when True Mark opens. Nothing
            is charged now.
          </p>
          <Link to="/early-access" className="btn btn-primary btn-block">
            Request early access
          </Link>
        </div>
      )}
      {show.includes("verify") && (
        <div className="panel panel-quiet">
          <h2>Checking a certificate?</h2>
          <p>
            Scan its QR code or look up its identifier in CertSig, the Pro Prime
            Global Registry. Checking costs nothing.
          </p>
          <a
            href={REGISTRY_URL}
            className="btn btn-outline btn-block"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open CertSig
          </a>
        </div>
      )}
    </aside>
  );
}

function Inner({ title, lede, side, children }) {
  return (
    <>
      <PageHeader title={title} lede={lede} />
      <div className="wrap inner">
        <div className="inner-main">{children}</div>
        {side !== false && <SidePanels show={side} />}
      </div>
    </>
  );
}

function Check({ on }) {
  return on ? (
    <span className="check" aria-label="Included">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" /></svg>
    </span>
  ) : (
    <span className="dash" aria-label="Not included">—</span>
  );
}

/* ---------- Content blocks ---------- */

function ClassTable() {
  return (
    <div className="table-wrap">
      <table className="data">
        <caption className="sr-only">Certificate classes</caption>
        <thead>
          <tr>
            <th scope="col">Class</th>
            <th scope="col">What it covers</th>
            <th scope="col">Owned outright</th>
            <th scope="col">Licensable version</th>
          </tr>
        </thead>
        <tbody>
          {CLASSES.map((c) => (
            <tr key={c.code} style={{ "--swatch": c.color }}>
              <th scope="row">
                <span className="classcode">{c.code}</span>
                {c.name}
              </th>
              <td>{c.covers}</td>
              <td>Keep it, sell it, transfer it or pass it on.</td>
              <td>
                <span className="classcode small">{c.licensable}</span>
                Sells access to the work while you keep ownership.
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AssuranceMatrix() {
  return (
    <div className="table-wrap">
      <table className="data matrix">
        <caption className="sr-only">Evidence included at each assurance level</caption>
        <thead>
          <tr>
            <th scope="col">Evidence layer</th>
            {PROFILES.map((p) => (
              <th scope="col" key={p.layers} className="num">
                <span className="matrix-name">{p.name}</span>
                <span className="matrix-count">
                  {p.layers === 0 ? "No layers" : `${p.layers} layers`}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {LAYERS.map((l, i) => (
            <tr key={l}>
              <th scope="row">
                <span className="layer-n">{i + 1}</span>
                {l}
              </th>
              {PROFILES.map((p) => (
                <td key={p.layers} className="num">
                  <Check on={i < p.layers} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Price per certificate</th>
            {PROFILES.map((p) => (
              <td key={p.layers} className="num price">{p.price}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Available</th>
            {PROFILES.map((p) => (
              <td key={p.layers} className="num avail">{p.when}</td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function CompareTable() {
  return (
    <div className="table-wrap">
      <table className="data compare">
        <caption className="sr-only">Certification compared with certification and an NFT</caption>
        <thead>
          <tr>
            <th scope="col">What you receive</th>
            <th scope="col" className="num">Certification</th>
            <th scope="col" className="num">Certification with an NFT</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((r) => (
            <tr key={r.feature}>
              <th scope="row">{r.feature}</th>
              <td className="num"><Check on={r.cert} /></td>
              <td className="num"><Check on={r.nft} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps() {
  return (
    <ol className="steps">
      {STEPS.map((s, i) => (
        <li key={s.title}>
          <span className="step-n" aria-hidden="true">{i + 1}</span>
          <div>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Specimen() {
  const [i, setI] = useState(0);
  const cls = CLASSES[i];
  return (
    <figure className="specimen">
      <Certificate cls={cls} />
      <figcaption>
        <span id="spec-label">Show the specimen as</span>
        <div className="seg" role="radiogroup" aria-labelledby="spec-label">
          {CLASSES.map((c, n) => (
            <button
              key={c.code}
              type="button"
              role="radio"
              aria-checked={n === i}
              className={n === i ? "on" : ""}
              style={{ "--swatch": c.color }}
              onClick={() => setI(n)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

/* ---------- Home ---------- */

function Home() {
  return (
    <>
      <section className="hero">
        <Engraving />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>Mint your Mind, it's worth more than you think.</h1>
            <p>
              True Mark certifies what you know, what you have kept and what you
              will leave behind. Each object is sealed as evidence, issued a
              forensic certificate and anchored on a public blockchain, so
              anyone can check it.
            </p>
            <div className="hero-actions">
              <Link to="/early-access" className="btn btn-gold">
                Request early access
              </Link>
              <Link to="/how-it-works" className="btn btn-ghost">
                See how it works
              </Link>
            </div>
          </div>
          <Specimen />
        </div>
      </section>

      <div className="wrap verifybar-wrap">
        <div className="verifybar">
          <div>
            <h2>Verify a certificate</h2>
            <p>
              Scan the QR code on any True Mark certificate, or look up its
              identifier in CertSig, the Pro Prime Global Registry. Checking
              costs nothing.
            </p>
          </div>
          <div className="verifybar-actions">
            <a href={REGISTRY_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Open CertSig
            </a>
            <Link to="/verify" className="panel-link">What a verification checks</Link>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="classes-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="classes-h">What we certify</h2>
            <p>Three classes of object, each owned outright or licensed for use.</p>
          </div>
          <div className="products">
            {CLASSES.map((c) => (
              <Link to="/what-we-certify" className="product" key={c.code} style={{ "--swatch": c.color }}>
                <span className="classcode">{c.code}</span>
                <h3>{c.name}</h3>
                <p>{c.covers}</p>
                <span className="product-foot">
                  Licensable as <strong>{c.licensable}</strong>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="cert-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="cert-h">The certificate is the record</h2>
            <p>
              Your certificate is rendered from the sealed record. It comes as a
              printable PDF and as an image sized for marketplace display.
            </p>
          </div>
          <dl className="strip">
            <div><dt>Integrity</dt><dd>SHA-256 digest of the approved record</dd></div>
            <div><dt>Encryption</dt><dd>ChaCha20-Poly1305 for private content</dd></div>
            <div><dt>Signature</dt><dd>Ed25519 signature from the issuer</dd></div>
            <div><dt>Anchor</dt><dd>Recorded on a public blockchain</dd></div>
            <div><dt>Registry</dt><dd>CertSig, with a verification QR code</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="levels-h">
        <div className="wrap">
          <div className="section-head row">
            <div>
              <h2 id="levels-h">Assurance levels</h2>
              <p>Each level adds evidence. Every layer is checked against real proof before it counts. Prices are per certificate, in US dollars.</p>
            </div>
            <Link to="/assurance-levels" className="btn btn-outline">Compare all layers</Link>
          </div>
          <div className="table-wrap">
            <table className="data">
              <caption className="sr-only">Assurance levels</caption>
              <thead>
                <tr>
                  <th scope="col">Level</th>
                  <th scope="col" className="num">Layers</th>
                  <th scope="col">What it adds</th>
                  <th scope="col">Available</th>
                  <th scope="col" className="price">Price</th>
                </tr>
              </thead>
              <tbody>
                {PROFILES.map((p) => (
                  <tr key={p.layers}>
                    <th scope="row">{p.name}</th>
                    <td className="num tabular">{p.layers}</td>
                    <td>{p.adds}</td>
                    <td className="avail">{p.when}</td>
                    <td className="price">{p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="compare-h">
        <div className="wrap">
          <div className="section-head row">
            <div>
              <h2 id="compare-h">Certification, with or without an NFT</h2>
              <p>Certification is the product. The NFT is optional.</p>
            </div>
            <Link to="/certification-and-nft" className="btn btn-outline">Details</Link>
          </div>
          <CompareTable />
        </div>
      </section>

      <section className="promise" aria-label="The True Mark standard">
        <Engraving />
        <div className="wrap promise-inner">
          <img src="/brand/truemark-seal.png" alt="The True Mark seal" width="300" height="300" />
          <blockquote>
            <p>If better is possible, good is never enough.</p>
            <footer>The True Mark standard</footer>
          </blockquote>
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-h">
        <div className="wrap cta-inner">
          <div>
            <h2 id="cta-h">Be first when certification opens</h2>
            <p>Tell us what you'd like to certify. Nothing is charged now.</p>
          </div>
          <Link to="/early-access" className="btn btn-gold">Request early access</Link>
        </div>
      </section>
    </>
  );
}

/* ---------- Inner pages ---------- */

function CertifyPage() {
  return (
    <Inner
      title="What we certify"
      lede="Every certified object belongs to a class. The class sets the color of its certificate and what its owner can do with it."
    >
      <ClassTable />
      <h2>Owned outright or licensed</h2>
      <p>
        K, H and L objects are single items or single sets. Their owner can keep,
        sell, transfer, trade or pass them on. They are not licensable.
      </p>
      <p>
        KL, HL and LL objects are the same classes made for masterclasses,
        lessons and other work that people pay to use. The owner sells or
        licenses access while keeping ownership.
      </p>
    </Inner>
  );
}

function ProcessPage() {
  return (
    <Inner
      title="How certification works"
      lede="You stay in control at every step. Nothing is sealed or published without your approval."
    >
      <Steps />
    </Inner>
  );
}

function AssurancePage() {
  return (
    <>
      <PageHeader
        title="Assurance levels"
        lede="Each level adds evidence. Every layer is checked against real proof before it counts, so higher levels take more to qualify."
      />
      <div className="wrap inner-full">
        <AssuranceMatrix />
        <p className="note">
          Prices are per certificate, in US dollars. Bulk pricing is available
          on request. Classic certificates come in 24 designs and carry no
          forensic evidence layers. Forensic levels go on sale once their evidence checks have
          passed verification testing.
        </p>
      </div>
    </>
  );
}

function OptionsPage() {
  return (
    <Inner
      title="Certification and NFTs"
      lede="Certification is the product. The NFT is an option for people who want their object transferable as a token."
    >
      <CompareTable />
      <p className="note">
        Owning an NFT does not transfer copyright unless the contract says so.
      </p>
    </Inner>
  );
}

function VerifyPage() {
  return (
    <Inner
      title="Verify a certificate"
      lede="Anyone can check a True Mark certificate in CertSig, the Pro Prime Global Registry, at no cost."
      side={["early"]}
    >
      <div className="panel panel-feature">
        <h2>Open the registry</h2>
        <p>
          Scan the QR code printed on the certificate, or enter its identifier
          in CertSig.
        </p>
        <a href={REGISTRY_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
          Open CertSig
        </a>
      </div>
      <h2>What a verification checks</h2>
      <dl className="facts">
        <div><dt>Identity</dt><dd>The identifier was issued by True Mark and is registered</dd></div>
        <div><dt>Integrity</dt><dd>The sealed record matches its SHA-256 digest</dd></div>
        <div><dt>Signature</dt><dd>The issuer's signature is valid for that record</dd></div>
        <div><dt>Anchor</dt><dd>The blockchain anchor confirms the record existed at issuance</dd></div>
      </dl>
    </Inner>
  );
}

function EarlyAccessPage() {
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 422) {
        setState("idle");
        setError("Check your name and email address, then send the request again.");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("idle");
      setError(
        "The request didn't go through because the True Mark server couldn't be reached. Try again in a moment."
      );
    }
  }

  return (
    <Inner
      title="Request early access"
      lede="Tell us what you'd like to certify and we'll email you when True Mark opens. Nothing is charged now."
      side={["verify"]}
    >
      <div className="panel panel-form">
        {state === "sent" ? (
          <p className="form-done" role="status">
            Request received. We'll email you when certification opens.
          </p>
        ) : (
          <form className="form" onSubmit={submit}>
            <div className="form-row">
              <label>
                Name
                <input name="name" required maxLength={120} autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required maxLength={254} autoComplete="email" />
              </label>
            </div>
            <label>
              What would you certify?
              <select name="interest" defaultValue="unsure">
                <option value="knowledge">Knowledge</option>
                <option value="heirloom">An heirloom</option>
                <option value="legacy">A legacy record</option>
                <option value="licensable">Work I want to license</option>
                <option value="unsure">I'm not sure yet</option>
              </select>
            </label>
            <label>
              Anything we should know? <span className="optional">Optional</span>
              <textarea name="notes" rows={5} maxLength={2000} />
            </label>
            <label className="hp" aria-hidden="true">
              Leave this empty
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending request" : "Request early access"}
            </button>
          </form>
        )}
      </div>
    </Inner>
  );
}

function NotFound() {
  return (
    <Inner title="This page doesn't exist" side={false}>
      <p>
        The address may be mistyped or the page may have moved. Go to the{" "}
        <Link to="/">True Mark home page</Link> or{" "}
        <Link to="/verify">verify a certificate</Link>.
      </p>
    </Inner>
  );
}

const PAGES = {
  home: Home,
  certify: CertifyPage,
  process: ProcessPage,
  assurance: AssurancePage,
  options: OptionsPage,
  verify: VerifyPage,
  early: EarlyAccessPage,
  notFound: NotFound,
};

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <UtilityBar />
      <Header />
      <main id="main">
        <Routes>
          {ROUTES.map((r) => {
            const Page = PAGES[r.page];
            return <Route key={r.path} path={r.path} element={<Page />} />;
          })}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
