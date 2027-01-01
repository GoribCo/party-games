import { Fredoka, Hind, Hind_Siliguri, Nunito, Patrick_Hand } from 'next/font/google';
import { ApplySettings } from '@/components/ApplySettings';
import { ServiceWorker } from '@/components/ServiceWorker';
import { SETTINGS_SCRIPT } from '@/components/settingsScript';
import { TapSounds } from '@/components/TapSounds';
import { AddressLang } from '@/i18n/settings';
import type { Lang } from '@/i18n/strings';
import '@/app/globals.css';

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

/** The <html> around every page. `lang` is the language of the address. */
export function SiteDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${hind.variable} ${hindi.variable} ${fredoka.variable} ${nunito.variable} ${patrick.variable}`}
    >
      {/* the rule is for the older pages/ folder */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_SCRIPT }} />
      </head>
      <body>
        <AddressLang value={lang}>
          <ApplySettings />
          <TapSounds />
          {children}
          <ServiceWorker />
        </AddressLang>
      </body>
    </html>
  );
}
