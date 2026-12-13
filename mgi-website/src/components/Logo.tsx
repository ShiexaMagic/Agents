import { Aperture } from './Aperture';

// MGI mark: red circle with a white aperture, "MGI" bold and "PRODUCTION" small and spaced beside it.
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo" style={{ ['--logo' as string]: `${size}px` }}>
      <Aperture className="logo-mark" fill="var(--red)" />
      <span className="logo-text">
        <b>MGI</b>
        <small>PRODUCTION</small>
      </span>
    </span>
  );
}
