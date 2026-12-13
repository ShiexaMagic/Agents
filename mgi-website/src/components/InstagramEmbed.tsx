// Shows an Instagram post or reel through Instagram's own embed page.
export function InstagramEmbed({ code, title }: { code: string; title: string }) {
  return (
    <iframe
      className="ig-embed"
      src={`https://www.instagram.com/p/${code}/embed/`}
      title={title}
      loading="lazy"
      allowFullScreen
      scrolling="no"
    />
  );
}
