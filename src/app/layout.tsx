import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import {
  PROFILE,
  UI_COPY,
  getPortfolioJsonLd,
} from '@/content/portfolio';
import { getSiteUrl } from '@/lib/site';
import './globals.css';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const INIT_PREFERENCES_SCRIPT = `(function(){try{var t=localStorage.getItem('bt_portfolio_theme');var theme=(t==='light'||t==='dark')?t:'dark';document.documentElement.setAttribute('data-theme',theme);var q=new URLSearchParams(window.location.search).get('lang');var l=(q==='en'||q==='pt')?q:localStorage.getItem('bt_portfolio_lang');var lang=(l==='en'||l==='pt')?l:'pt';document.documentElement.setAttribute('data-lang',lang);document.documentElement.setAttribute('lang',lang==='en'?'en':'pt-BR');}catch(e){document.documentElement.setAttribute('data-theme','dark');document.documentElement.setAttribute('data-lang','pt');}})();`;

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: UI_COPY.pt.pageTitle,
  description: UI_COPY.pt.metaDescription,
  authors: [{ name: PROFILE.name, url: siteUrl }],
  creator: PROFILE.name,
  keywords: [
    'Bruno Trindade',
    'Product Engineer',
    'Morada.ai',
    'Harness Engineering',
    'Context Engineering',
    'AI-Native SDLC',
    'Model Context Protocol',
    'MCP',
    'Next.js',
    'TypeScript',
    'Full-Stack Engineer',
    'Belo Horizonte',
  ],
  alternates: {
    canonical: '/',
    types: {
      'text/markdown': '/index.md',
    },
  },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: PROFILE.name,
    title: UI_COPY.pt.pageTitle,
    description: UI_COPY.pt.metaDescription,
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
  },
  twitter: {
    card: 'summary_large_image',
    title: UI_COPY.pt.pageTitle,
    description: UI_COPY.pt.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#08090B' },
    { media: '(prefers-color-scheme: light)', color: '#FAFAFB' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const jsonLd = getPortfolioJsonLd(siteUrl);

  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      data-lang="pt"
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: INIT_PREFERENCES_SCRIPT }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
