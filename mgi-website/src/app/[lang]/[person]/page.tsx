// A person's digital contact card: mgi.ge/ilia. The QR code on it opens this same page.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import QRCode from 'qrcode';
import { Aperture } from '@/components/Aperture';
import { BankDetails, type BankRow } from '@/components/BankDetails';
import { Logo } from '@/components/Logo';
import { Timecode } from '@/components/Timecode';
import { Corners, Rec } from '@/components/Viewfinder';
import { card, contacts, isLocale, links, locales, site, telHref } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => contacts.filter((c) => c.card).map((c) => ({ lang, person: c.slug })));
}

const find = (slug: string) => contacts.find((c) => c.card && c.slug === slug);

export async function generateMetadata({ params }: PageProps<'/[lang]/[person]'>): Promise<Metadata> {
  const { lang, person } = await params;
  const c = find(person);
  if (!c || !isLocale(lang)) return {};
  return {
    title: { absolute: `${c.name[lang]} · ${site.company}` },
    description: `${c.role[lang]}, ${site.company}. ${c.phone} · ${c.email}`,
    // Shared by link only: keep it out of search engines.
    robots: { index: false, follow: false },
  };
}

export default async function PersonCard({ params }: PageProps<'/[lang]/[person]'>) {
  const { lang, person } = await params;
  const c = find(person);
  if (!c || !isLocale(lang)) notFound();
  const other = lang === 'ka' ? 'en' : 'ka';
  const url = `${site.url}/${c.slug}`;
  const qr = await QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'H', color: { dark: '#0a0a0a', light: '#ffffff' } });
  const initials = c.name.en.split(' ').map((w) => w[0]).join('');
  const whatsapp = `https://wa.me/${c.phone.replace(/\D/g, '')}`;
  const bankRows: BankRow[] = c.bank
    ? [
        ...c.bank.banks.map((b) => ({ key: b.iban, badge: b.bank, label: b.ie ? `${b.bank.toUpperCase()} · ${card.ie[lang]}` : card[b.bank][lang], value: b.iban })),
        { key: 'name', badge: 'person' as const, label: card.recipient[lang], value: c.name[lang] },
        ...(c.bank.id ? [{ key: 'id', label: card.id[lang], value: c.bank.id }] : []),
      ]
    : [];

  return (
    <main id="main" className="pcard">
      <div className="pcard-bg" aria-hidden="true">
        <span className="pcard-glow" />
        <Aperture className="pcard-iris" variant="blades" stroke="var(--red)" width={0.5} />
      </div>
      <Corners className="pcard-corners" />

      <header className="pcard-top">
        <Link href={`/${lang}`} aria-label={site.company}><Logo size={34} /></Link>
        <div className="pcard-hud" aria-hidden="true"><Rec /><Timecode className="tc" /></div>
        <Link className="pcard-lang" href={`/${other}/${c.slug}`} hrefLang={other}>{other === 'ka' ? 'ქა' : 'EN'}</Link>
      </header>

      <section className="pcard-body" aria-labelledby="pcard-name">
        <div className="pcard-photo">
          {c.photo ? <img src={`/${c.photo}`} alt={c.name[lang]} /> : <span className="pcard-initials" aria-hidden="true">{initials}</span>}
        </div>
        <p className="pcard-role">{c.role[lang]} · {site.company}</p>
        <h1 id="pcard-name" className="pcard-name">{c.name[lang]}</h1>

        <a className="btn btn-red pcard-save" href={`/vcard/${c.slug}.vcf`} download>
          {card.save[lang]} <span aria-hidden="true">↓</span>
        </a>
        {bankRows.length ? <BankDetails title={card.bank[lang]} rows={bankRows} hint={card.tapCopy[lang]} copiedText={card.copied[lang]} /> : null}

        <ul className="pcard-rows">
          <li><a href={telHref(c.phone)}><span>{card.phone[lang]}</span><b>{c.phone}</b></a></li>
          <li><a href={`mailto:${c.email}`}><span>{card.email[lang]}</span><b>{c.email}</b></a></li>
          <li><a href={site.url}><span>{card.website[lang]}</span><b>{site.host}</b></a></li>
          <li><a href={links.instagram} target="_blank" rel="noreferrer"><span>Instagram</span><b>@mgi.production</b></a></li>
          <li><a href={whatsapp} target="_blank" rel="noreferrer"><span>WhatsApp</span><b>{c.phone}</b></a></li>
        </ul>

        <figure className="pcard-qr">
          <div className="pcard-qr-code">
            <span dangerouslySetInnerHTML={{ __html: qr }} />
            <span className="pcard-qr-mark" aria-hidden="true"><Aperture fill="var(--red)" /></span>
          </div>
          <figcaption>
            {card.scan[lang]}
            <small>{site.host}/{c.slug}</small>
            <a href={`/qr/${c.slug}.png`} target="_blank" rel="noreferrer">{card.qrDownload[lang]} ↗</a>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
