import { vcard } from '@/lib/vcard';

export async function GET(_: Request, { params }: RouteContext<'/vcard/[slug]'>) {
  const { slug } = await params;
  const v = await vcard(slug.replace(/\.vcf$/, ''));
  if (!v) return new Response('Not found', { status: 404 });
  return new Response(v.text, {
    headers: {
      'content-type': 'text/vcard; charset=utf-8',
      'content-disposition': `attachment; filename="${v.contact.slug}-mgi.vcf"`,
      'cache-control': 'public, max-age=3600',
    },
  });
}
