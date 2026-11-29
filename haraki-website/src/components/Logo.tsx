/**
 * The official Haraki brush-stroke logo (public/logo.svg), rendered as a CSS mask so it
 * always uses the current text color (white on dark sections, black on paper sections).
 * Size it with a height class, e.g. <Logo className="h-12" />; the width follows the 385:881 ratio.
 */
export function Logo({ className = "", label }: { className?: string; label?: string }) {
  return label ? (
    <span role="img" aria-label={label} className={`logo-mask ${className}`} />
  ) : (
    <span aria-hidden="true" className={`logo-mask ${className}`} />
  );
}
