import { SITE } from '@/content';
import { T } from '@/i18n/T';
import { InstallButton } from './InstallButton';
import { MuteButton } from './MuteButton';
import { SettingsMenu } from './SettingsMenu';
import { FooterNav, PageLink, TabBar } from './SiteNav';
import { LocalLink } from './LocalLink';

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-72 -72 144 144" className={className} aria-hidden="true">
      <rect x="-66" y="-66" width="132" height="132" rx="26" fill="#17203a" />
      <path
        fill="#ffbf1f"
        transform="scale(.8)"
        d="M28.7 50.0L10.1 50.0L10.1 -4.5L9.6 -10.6L8.4 -15.6L6.3 -19.6L3.2 -22.4L-1.0 -24.1L-4.8 -24.7L-8.3 -24.6L-12.0 -24.0L-15.1 -22.7L-17.6 -20.8L-19.5 -18.3L-21.2 -13.4L-14.6 -12.5L-8.8 -10.4L-4.0 -7.2L-2.0 -5.2L-0.3 -2.9L1.0 -0.3L1.9 2.6L2.7 9.1L2.5 13.0L1.7 16.5L0.5 19.8L-1.1 22.6L-3.3 25.2L-7.3 28.4L-10.4 30.1L-15.8 32.1L-21.8 33.2L-28.6 33.6L-34.2 33.3L-40.0 32.4L-40.0 17.1L-28.6 17.6L-23.0 17.1L-20.2 16.2L-18.1 14.8L-16.7 12.9L-16.0 10.6L-16.0 7.9L-16.7 5.6L-18.1 3.7L-20.2 2.3L-23.0 1.4L-26.5 0.9L-39.6 0.9L-39.4 -12.7L-38.7 -16.9L-37.6 -20.9L-35.0 -26.4L-32.7 -29.8L-28.5 -34.2L-25.3 -36.5L-19.9 -39.1L-15.9 -40.1L-11.5 -40.6L-4.9 -40.4L-1.1 -39.7L3.9 -37.7L6.7 -35.8L10.1 -32.0L10.1 -50.0L28.7 -50.0L28.7 -39.3L40.0 -39.3L40.0 -24.4L28.7 -24.4Z"
      />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="z-30 bg-paper pt-[env(safe-area-inset-top)] max-lg:sticky max-lg:top-0">
      <div className="site-wrap flex min-h-14 lg:min-h-18 items-center gap-1 sm:gap-5">
        <LocalLink
          href="/"
          className="group mr-auto flex items-center gap-2.5 text-xl font-semibold tracking-tight whitespace-nowrap"
        >
          <BrandMark className="h-8 w-8 transition-transform group-hover:-rotate-6 group-active:-rotate-12 motion-reduce:transition-none" />
          {SITE.name}
        </LocalLink>
        <InstallButton />
        <PageLink id="score" className="max-sm:hidden" />
        <PageLink id="about" className="max-sm:hidden" />
        <PageLink id="help" className="max-sm:hidden" />
        <div className="flex items-center">
          <MuteButton />
          <div className="max-lg:hidden">
            <SettingsMenu />
          </div>
        </div>
      </div>
    </header>
  );
}

export const SiteFooter = () => (
  <>
    <footer>
      <div className="site-wrap py-5 text-dim">
        <FooterNav links={SITE.links} />
        <p className="mt-2">
          © {new Date().getFullYear()} GoribCo. <T k="footer" />
        </p>
      </div>
    </footer>
    <TabBar links={SITE.links} />
  </>
);
