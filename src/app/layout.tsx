import type { Metadata, Viewport } from 'next';
import { Fredoka, Hind, Hind_Siliguri, Nunito, Patrick_Hand } from 'next/font/google';
import { ApplySettings, SETTINGS_SCRIPT } from '@/components/ApplySettings';
import { ServiceWorker } from '@/components/ServiceWorker';
import { BASE_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from '@/site';
import './globals.css';

// next/font downloads these at build time and serves them from this site
const hind = Hind_Siliguri({
  subsets: ['latin', 'bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
});
// the same design for Hindi letters
const hindi = Hind({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hindi',
  preload: false,
});
// used inside the games, so only loaded when a game needs them
const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka', preload: false });
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', preload: false });
const patrick = Patrick_Hand({ subsets: ['latin'], weight: '400', variable: '--font-patrick', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: `${SITE_NAME}: free games for one phone`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: `${BASE_PATH}/manifest.json`,
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: 'default' },
  icons: { apple: `${BASE_PATH}/apple-touch-icon.png` },
  alternates: { canonical: `${BASE_PATH}/` },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: `${BASE_PATH}/`,
    images: [{ url: `${BASE_PATH}/og.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

// the colour of the browser's own bars, the same as the page
export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1626' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hind.variable} ${hindi.variable} ${fredoka.variable} ${nunito.variable} ${patrick.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_SCRIPT }} />
      </head>
      <body>
        <ApplySettings />
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
