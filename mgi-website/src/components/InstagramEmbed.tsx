import { Aperture } from './Aperture';
import { Corners } from './Viewfinder';

// Shows an Instagram post or reel through Instagram's own embed page, inside a monitor frame.
export function InstagramEmbed({
  code,
  title,
  label,
  href,
  linkText,
}: {
  code: string;
  title: string;
  label: string;
  href: string;
  linkText: string;
}) {
  return (
    <figure className="reel">
      <figcaption className="reel-bar">
        <span className="rec-dot" aria-hidden="true" />
        <span>{label}</span>
        <span className="reel-code">{code}</span>
      </figcaption>
      <div className="reel-screen">
        <Corners />
        <div className="reel-placeholder" aria-hidden="true">
          <Aperture stroke="var(--red)" width={3} />
          <span>Instagram · {code}</span>
        </div>
        <iframe
          className="ig-embed"
          src={`https://www.instagram.com/p/${code}/embed/`}
          title={title}
          loading="lazy"
          allowFullScreen
          scrolling="no"
        />
      </div>
      <a className="reel-link" href={href} target="_blank" rel="noreferrer">
        {linkText} <span aria-hidden="true">↗</span>
      </a>
    </figure>
  );
}
