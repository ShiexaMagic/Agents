/** Haraki brush-stroke logo for the admin login screen and navigation (uses currentColor via CSS mask). */
export function Logo() {
  return (
    <div className="haraki-admin-logo">
      <span className="haraki-admin-logo__mark" aria-hidden="true" />
      <span className="haraki-admin-logo__text">
        <strong>HARAKI</strong>
        <span>მართვის პანელი · Admin</span>
      </span>
    </div>
  );
}

export function Icon() {
  return <span className="haraki-admin-icon" aria-label="Haraki" role="img" />;
}
