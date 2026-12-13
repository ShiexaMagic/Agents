import type { Metadata, Viewport } from 'next';
import { Anton, Inter_Tight, JetBrains_Mono, Noto_Sans_Georgian } from 'next/font/google';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import '../globals.css';
import { ScrollTop } from '@/components/ScrollTop';
import { isLocale, locales, ui } from '@/lib/content';

// Latin display: Anton; Latin text: Inter Tight.
// Georgian headings: LGV Anastasia 2025 Geo Bold; Georgian text: Dachi The Lynx (both typeface.ge).
// They only cover Georgian letters (unicode-range), so Latin words and digits keep Anton/Inter.
// Noto Sans Georgian stays as the fallback for anything they lack.
const anastasia = localFont({
  src: '../../fonts/LGVAnastasia2025Geo-Bold.woff2',
  weight: '700',
  variable: '--font-ka-display',
  display: 'swap',
  fallback: [],
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+10A0-10FF, U+1C90-1CBF, U+2D00-2D2F, U+20BE' }],
});
const dachi = localFont({
  src: '../../fonts/DachiTheLynx-Regular.woff2',
  weight: '400',
  variable: '--font-ka-body',
  display: 'swap',
  fallback: [],
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+10A0-10FF, U+1C90-1CBF, U+2D00-2D2F, U+20BE' }],
});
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
    <html lang={lang} data-scroll-behavior="smooth" className={`${anton.variable} ${anastasia.variable} ${dachi.variable} ${georgian.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">{ui[lang].skip}</a>
        {children}
        <ScrollTop />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
