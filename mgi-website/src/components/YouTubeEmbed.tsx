import { Corners } from './Viewfinder';

// A YouTube video in the same monitor frame as the Instagram reels, 16:9.
// Uses youtube-nocookie.com so no tracking cookies are set until the visitor presses play.
export function YouTubeEmbed({ id, title, label, linkText }: { id: string; title: string; label: string; linkText: string }) {
  return (
    <figure className="reel reel-wide">
      <figcaption className="reel-bar">
        <span className="rec-dot" aria-hidden="true" />
        <span>{label}</span>
        <span className="reel-code">YouTube</span>
      </figcaption>
      <div className="reel-screen reel-screen-wide">
        <Corners />
        <iframe
          className="yt-embed"
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
        />
      </div>
      <a className="reel-link" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">
        {linkText} <span aria-hidden="true">↗</span>
      </a>
    </figure>
  );
}
