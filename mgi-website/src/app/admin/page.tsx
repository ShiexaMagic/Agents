import { adminConfigured, isAdmin } from '@/lib/auth';
import { projects as builtIn } from '@/lib/content';
import { getSite } from '@/lib/site';
import { hasRemoteStore, readStoreFresh } from '@/lib/store';
import { logoutAction } from './actions';
import { AdminApp } from './AdminApp';
import { Login } from './Login';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!adminConfigured())
    return (
      <main className="box">
        <h1>MGI admin</h1>
        <p>Set <code>ADMIN_PASSWORD</code> in Vercel → Settings → Environment Variables, then redeploy.</p>
      </main>
    );
  if (!(await isAdmin())) return <Login />;

  const store = await readStoreFresh();
  const { projects } = await getSite();
  const builtInSlugs = new Set(builtIn.map((p) => p.slug));
  const hidden = builtIn.filter((p) => store.hidden.includes(p.slug)).map((p) => ({ slug: p.slug, title: p.title.en }));
  const list = projects.map((p) => ({
    slug: p.slug, title: p.title.en, titleKa: p.title.ka, date: p.date, client: p.client, poster: p.poster ?? '',
    builtIn: builtInSlugs.has(p.slug) && !store.projects.some((x) => x.slug === p.slug),
  }));

  return (
    <main className="wrap">
      <header className="top">
        <h1>MGI admin</h1>
        <nav>
          <a href="/ka" target="_blank">Open site ↗</a>
          <form action={logoutAction}><button className="link">Log out</button></form>
        </nav>
      </header>
      {!hasRemoteStore && process.env.NODE_ENV === 'production' ? (
        <p className="warn">Storage is not connected, so saving won’t work. In Vercel open Storage → Create → Upstash for Redis, connect it to this project and redeploy.</p>
      ) : null}
      <AdminApp list={list} hidden={hidden} />
    </main>
  );
}
