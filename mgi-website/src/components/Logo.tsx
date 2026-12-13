// MGI mark: red circle with a white aperture, "MGI" bold and "PRODUCTION" small beside it.
export function Logo({ size = 40 }: { size?: number }) {
  const blades = Array.from({ length: 6 }, (_, i) => i * 60);
  return (
    <span className="logo">
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="var(--red)" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" strokeWidth="5" />
        {blades.map((a) => (
          <line key={a} x1="50" y1="20" x2="62" y2="47" stroke="#fff" strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
        ))}
      </svg>
      <span className="logo-text">
        <b>MGI</b>
        <small>PRODUCTION</small>
      </span>
    </span>
  );
}
