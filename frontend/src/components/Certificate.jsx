import { useMemo } from "react";

// Generated security-print linework: a guilloché frame band, fine background
// waves and a rosette seal. Everything is computed, nothing is an image.

const W = 1100;
const H = 850;

function pathFrom(points) {
  return points
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ") + " Z";
}

// Rounded-rectangle (superellipse) band with a sine offset along its length.
function bandPath(a, b, amp, waves, phase, n = 10) {
  const pts = [];
  const steps = 1400;
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const x = Math.sign(c) * Math.abs(c) ** (2 / n) * a;
    const y = Math.sign(s) * Math.abs(s) ** (2 / n) * b;
    const len = Math.hypot(x / a, y / b) || 1;
    const off = amp * Math.sin(waves * t + phase);
    pts.push([W / 2 + x + (x / a / len) * off, H / 2 + y + (y / b / len) * off]);
  }
  return pathFrom(pts);
}

// Rosette: closed polar curve r(t) = base + amp * sin(k t + phase).
function rosettePath(cx, cy, base, amp, k, phase) {
  const pts = [];
  const steps = 720;
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = base + amp * Math.sin(k * t + phase);
    pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
  }
  return pathFrom(pts);
}

function wavePath(y, amp, period, phase, x0, x1) {
  const pts = [];
  for (let x = x0; x <= x1; x += 6) {
    pts.push([x, y + amp * Math.sin((x / period) * Math.PI * 2 + phase)]);
  }
  return pts
    .map(([x, yy], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${yy.toFixed(1)}`)
    .join(" ");
}

export default function Certificate({ cls }) {
  const art = useMemo(() => {
    const band = [];
    for (let i = 0; i < 9; i++) {
      band.push(bandPath(512, 387, 7, 140, (i / 9) * Math.PI));
    }
    const rosette = [];
    for (let i = 0; i < 14; i++) {
      rosette.push(rosettePath(905, 650, 74, 16, 16, (i / 14) * Math.PI * 2));
    }
    const inner = [];
    for (let i = 0; i < 8; i++) {
      inner.push(rosettePath(905, 650, 38, 8, 10, (i / 8) * Math.PI));
    }
    const waves = [];
    for (let y = 120; y <= 740; y += 14) {
      waves.push(wavePath(y, 2.2, 160, y / 40, 110, 990));
    }
    return { band, rosette, inner, waves };
  }, []);

  return (
    <svg
      className="certificate"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Specimen ${cls.title}. Not issued, not registered and not valid for verification.`}
      style={{ "--cert-color": cls.color }}
    >
      <rect x="0" y="0" width={W} height={H} rx="6" className="cert-paper" />

      <g className="cert-waves" aria-hidden="true">
        {art.waves.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      <g className="cert-band draw" aria-hidden="true">
        {art.band.map((d, i) => (
          <path key={i} d={d} pathLength="1" />
        ))}
      </g>
      <rect x="68" y="58" width={W - 136} height={H - 116} rx="4" className="cert-rule" />
      <rect x="76" y="66" width={W - 152} height={H - 132} rx="3" className="cert-rule thin" />

      <text x={W / 2} y="138" className="cert-house">True Mark Mint</text>
      <text x={W / 2} y="214" className="cert-title">{cls.title}</text>
      <text x={W / 2} y="256" className="cert-sub">
        This specimen shows the layout of a True Mark forensic certificate.
      </text>

      <g className="cert-fields">
        <text x="140" y="330" className="cert-label">Object class</text>
        <text x="140" y="360" className="cert-value">{cls.name} ({cls.code})</text>

        <text x="140" y="410" className="cert-label">Assurance</text>
        <text x="140" y="440" className="cert-value">Forensic certificate, 11 layers</text>

        <text x="140" y="490" className="cert-label">Identifier</text>
        <text x="140" y="520" className="cert-value ident">{cls.code}-SPECIMEN-2026-000000</text>

        <text x="560" y="330" className="cert-label">Integrity digest</text>
        <text x="560" y="360" className="cert-value muted">Assigned when the record is sealed</text>

        <text x="560" y="410" className="cert-label">Blockchain anchor</text>
        <text x="560" y="440" className="cert-value muted">Recorded at issuance</text>

        <text x="560" y="490" className="cert-label">Registry</text>
        <text x="560" y="520" className="cert-value">CertSig, Pro Prime Global Registry</text>
      </g>

      <line x1="140" y1="660" x2="440" y2="660" className="cert-rule" />
      <text x="140" y="688" className="cert-label">Issuing authority</text>

      <rect x="520" y="590" width="96" height="96" rx="2" className="cert-qr" />
      <text x="568" y="708" className="cert-label center">QR at issuance</text>

      <g className="cert-seal draw" aria-hidden="true">
        {art.rosette.map((d, i) => (
          <path key={`r${i}`} d={d} pathLength="1" />
        ))}
        {art.inner.map((d, i) => (
          <path key={`i${i}`} d={d} pathLength="1" />
        ))}
      </g>
      <text x="905" y="662" className="cert-seal-mark">TM</text>

      <text
        x={W / 2}
        y={H / 2 + 40}
        className="cert-specimen"
        transform={`rotate(-16 ${W / 2} ${H / 2})`}
        aria-hidden="true"
      >
        Specimen
      </text>

      <text x={W / 2} y="772" className="cert-foot">
        Specimen. Not issued, not registered and not valid for verification.
      </text>
    </svg>
  );
}
