import type { Metadata } from 'next';
import { Noto_Sans_Georgian, Oswald } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { isLocale, locales, ui } from '@/lib/content';

const oswald = Oswald({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const noto = Noto_Sans_Georgian({ subsets: ['georgian', 'latin'], variable: '--font-body', display: 'swap' });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: { default: 'MGI Production', template: '%s · MGI Production' },
    description: ui[lang].heroLead,
    alternates: { languages: { ka: '/ka', en: '/en' } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${oswald.variable} ${noto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
