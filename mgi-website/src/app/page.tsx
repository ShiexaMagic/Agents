import instagram from '../../content/instagram.json';

type Post = {
  shortcode: string;
  url: string;
  caption?: string;
  alt?: string;
  date?: string;
  files?: string[];
};

export default function Home() {
  const { profile } = instagram;
  const posts = instagram.posts as Post[];
  const name = profile.title.split('(')[0].trim() || 'MGI';

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">{profile.username ? `@${profile.username}` : 'Coming soon'}</p>
        <h1>{name}</h1>
        {profile.headerText ? <p className="bio">{profile.headerText}</p> : null}
      </header>

      {posts.length === 0 ? (
        <section className="empty">
          <p>
            No content yet. Collect MGI&apos;s Instagram with the extension in <code>instagram-collector/</code>, then run{' '}
            <code>npm run import-instagram -- ~/Downloads/MGI-instagram</code>.
          </p>
        </section>
      ) : (
        <section className="grid">
          {posts.map((post) => (
            <a key={post.shortcode} href={post.url} className="card" target="_blank" rel="noreferrer">
              {post.files?.[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/instagram/${post.files[0]}`} alt={post.alt || post.caption?.slice(0, 120) || ''} loading="lazy" />
              ) : null}
              {post.caption ? <p>{post.caption.slice(0, 160)}</p> : null}
            </a>
          ))}
        </section>
      )}
    </main>
  );
}
