// Banknote-style security engraving: interlaced sine ribbons and a rosette,
// computed from fixed parameters so the server and browser draw the same thing.

const W = 1440;
const H = 720;

function wave(i, total) {
  const base = H * 0.18 + (i / total) * H * 0.64;
  const amp = 26 + 18 * Math.sin(i * 0.7);
  const k = 0.0042 + 0.0006 * Math.cos(i * 0.5);
  const ph = i * 0.31;
  let d = "";
  for (let x = 0; x <= W; x += 12) {
    const y =
      base +
      amp * Math.sin(k * x + ph) +
      10 * Math.sin(k * 3.1 * x - ph * 1.7);
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
}

function rosette(cx, cy, base, amp, petals, phase) {
  let d = "";
  for (let i = 0; i <= 720; i++) {
    const t = (i / 720) * Math.PI * 2;
    const r = base + amp * Math.sin(petals * t + phase);
    d += `${i ? "L" : "M"}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
  }
  return d + "Z";
}

const WAVES = Array.from({ length: 34 }, (_, i) => wave(i, 34));
const ROSETTE = Array.from({ length: 14 }, (_, i) =>
  rosette(1180, 360, 120 + i * 9, 22 + (i % 4) * 4, 18, i * 0.22)
);

export default function Engraving({ className = "" }) {
  return (
    <svg
      className={`engraving ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="engraving-waves">
        {WAVES.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g className="engraving-rosette">
        {ROSETTE.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
