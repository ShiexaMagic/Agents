// The six-blade iris from the MGI logo.
// Geometry: a regular hexagonal opening; each blade edge is a hexagon side extended until it
// meets the outer ring, which is how a real iris diaphragm (and the logo) reads.
// `variant="line"` draws the classic shutter mark (logo, bullets, small sizes);
// `variant="blades"` draws six filled, overlapping-looking leaves for large hero use.

const R = 46; // outer ring
const r = 15; // opening (hexagon circumradius)
const C = 50;
const deg = Math.PI / 180;
const f = (n: number) => Number(n.toFixed(2));

// Hexagon vertices, rotated so the opening sits slightly off-axis like the logo.
const V = Array.from({ length: 6 }, (_, i) => {
  const a = (i * 60 - 78) * deg;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
});

// Point where the ray from A through B (continued past B) meets the outer ring.
function hitRing(A: readonly [number, number], B: readonly [number, number], radius = R) {
  const dx = B[0] - A[0];
  const dy = B[1] - A[1];
  const fx = B[0] - C;
  const fy = B[1] - C;
  const a = dx * dx + dy * dy;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - radius * radius;
  const t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  return [B[0] + t * dx, B[1] + t * dy] as const;
}

// Edge i runs V[i] -> V[i+1] and continues to E[i] on the ring.
const E = V.map((v, i) => hitRing(v, V[(i + 1) % 6]));
const angleOf = (p: readonly [number, number]) => Math.atan2(p[1] - C, p[0] - C);

// Blade i is bounded by edge i (from V[i+1] out to E[i]), the ring from E[i] to E[i+1],
// and edge i+1 back in through V[i+2] to V[i+1].
const blades = V.map((_, i) => {
  const v1 = V[(i + 1) % 6];
  const v2 = V[(i + 2) % 6];
  const e0 = E[i];
  const e1 = E[(i + 1) % 6];
  let a0 = angleOf(e0);
  let a1 = angleOf(e1);
  while (a1 < a0) a1 += Math.PI * 2;
  const arc: string[] = [];
  const steps = 10;
  for (let s = 1; s < steps; s++) {
    const a = a0 + ((a1 - a0) * s) / steps;
    arc.push(`${f(C + R * Math.cos(a))} ${f(C + R * Math.sin(a))}`);
  }
  return `M${f(v1[0])} ${f(v1[1])}L${f(e0[0])} ${f(e0[1])}L${arc.join('L')}L${f(e1[0])} ${f(e1[1])}L${f(v2[0])} ${f(v2[1])}Z`;
});
const lines = V.map((v, i) => `M${f(v[0])} ${f(v[1])}L${f(E[i][0])} ${f(E[i][1])}`);

export function Aperture({
  className,
  stroke = '#fff',
  fill = 'none',
  width = 5,
  variant = 'line',
}: {
  className?: string;
  stroke?: string;
  fill?: string;
  width?: number;
  variant?: 'line' | 'blades';
}) {
  if (variant === 'blades') {
    return (
      <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        {blades.map((d, i) => (
          <path
            key={i}
            d={d}
            fill={stroke}
            fillOpacity={0.1 + (i % 3) * 0.05}
            stroke={stroke}
            strokeWidth={width}
            strokeLinejoin="round"
          />
        ))}
        <circle cx={C} cy={C} r={R + 2.2} fill="none" stroke={stroke} strokeWidth={width} strokeOpacity={0.5} />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {fill !== 'none' ? <circle cx="50" cy="50" r="50" fill={fill} /> : null}
      <g transform={fill !== 'none' ? 'translate(50 50) scale(.74) translate(-50 -50)' : undefined}>
        <circle cx={C} cy={C} r={R} fill="none" stroke={stroke} strokeWidth={width} />
        <path d={lines.join('')} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
