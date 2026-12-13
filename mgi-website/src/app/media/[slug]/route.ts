import { loadImage } from '@/lib/store';

// Serves thumbnails saved by the admin (copied from Instagram/Facebook, whose image links expire).
export async function GET(_: Request, ctx: RouteContext<'/media/[slug]'>) {
  const { slug } = await ctx.params;
  const img = await loadImage(slug);
  if (!img) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(img.bytes), {
    headers: { 'Content-Type': img.type, 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
