// The six-blade shutter from the MGI logo, drawn as strokes so it can be reused at any size.
export function Aperture({
  className,
  stroke = '#fff',
  fill = 'none',
  width = 5,
}: {
  className?: string;
  stroke?: string;
  fill?: string;
  width?: number;
}) {
  const blades = [0, 60, 120, 180, 240, 300];
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {fill !== 'none' ? <circle cx="50" cy="50" r="50" fill={fill} /> : null}
      <circle cx="50" cy="50" r="30" fill="none" stroke={stroke} strokeWidth={width} />
      {blades.map((a) => (
        <line
          key={a}
          x1="50"
          y1="20"
          x2="62"
          y2="47"
          stroke={stroke}
          strokeWidth={width}
          strokeLinecap="round"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
    </svg>
  );
}
