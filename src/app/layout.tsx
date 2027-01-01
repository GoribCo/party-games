import type { Metadata, Viewport } from 'next';
import { Fredoka, Hind, Hind_Siliguri, Nunito, Patrick_Hand } from 'next/font/google';
import { ApplySettings, SETTINGS_SCRIPT } from '@/components/ApplySettings';
import { ServiceWorker } from '@/components/ServiceWorker';
import { TapSounds } from '@/components/TapSounds';
import { SITE } from '@/content';
import { BASE_PATH, SITE_ORIGIN } from '@/site';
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
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  manifest: `${BASE_PATH}/manifest.json`,
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: 'default' },
  icons: { apple: `${BASE_PATH}/apple-touch-icon.png` },
  alternates: { canonical: `${BASE_PATH}/` },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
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
        <TapSounds />
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
