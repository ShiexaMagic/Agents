import QRCode from 'qrcode';
import { contacts, site } from '@/lib/content';

/** A print-ready QR code (PNG, 1500 px) that opens mgi.ge/<slug>. */
export async function GET(_: Request, { params }: RouteContext<'/qr/[slug]'>) {
  const { slug } = await params;
  const c = contacts.find((p) => p.slug === slug.replace(/\.png$/, ''));
  if (!c) return new Response('Not found', { status: 404 });
  const png = await QRCode.toBuffer(`${site.url}/${c.slug}`, { width: 1500, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#0a0a0a', light: '#ffffff' } });
  return new Response(new Uint8Array(png), {
    headers: {
      'content-type': 'image/png',
      'content-disposition': `inline; filename="${c.slug}-mgi-qr.png"`,
      'cache-control': 'public, max-age=86400',
    },
  });
}
