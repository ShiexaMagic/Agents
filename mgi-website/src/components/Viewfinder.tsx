// Four corner brackets, as in a camera viewfinder. Place inside a positioned element.
export function Corners({ className = '' }: { className?: string }) {
  return (
    <span className={`corners ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export function Rec({ label = 'REC' }: { label?: string }) {
  return (
    <span className="rec">
      <span className="rec-dot" />
      {label}
    </span>
  );
}
