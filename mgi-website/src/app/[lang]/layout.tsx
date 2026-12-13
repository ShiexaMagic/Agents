import type { Metadata, Viewport } from 'next';
import { Anton, Inter_Tight, JetBrains_Mono, Noto_Sans_Georgian } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { isLocale, locales, ui } from '@/lib/content';

// Latin display: Anton. Georgian display and body: Noto Sans Georgian with its width axis,
// so Georgian headlines can be set as condensed as the Latin ones.
const anton = Anton({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-anton', display: 'swap' });
const georgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-georgian',
  display: 'swap',
});
const inter = Inter_Tight({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: '#0a0a0a', colorScheme: 'dark' };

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
    <html lang={lang} className={`${anton.variable} ${georgian.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">{ui[lang].skip}</a>
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
