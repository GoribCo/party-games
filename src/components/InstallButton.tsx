'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { useText } from '@/i18n/settings';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

/** Shown only when the browser offers to install the site as an app. */
export function InstallButton() {
  const { t } = useText();
  const [offer, setOffer] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onOffer = (e: Event) => {
      e.preventDefault();
      setOffer(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setOffer(null);
    window.addEventListener('beforeinstallprompt', onOffer);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onOffer);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (!offer) return null;
  return (
    <button
      onClick={() => {
        void offer.prompt();
        setOffer(null);
      }}
      className="grid min-h-10 shrink-0 place-items-center rounded-md border border-current px-3 font-medium hover:bg-current/10 max-sm:w-10 max-sm:border-0 max-sm:px-0"
      title={t('install')}
    >
      <Download className="h-5 w-5 sm:hidden" aria-hidden="true" />
      <span className="max-sm:sr-only">{t('install')}</span>
    </button>
  );
}
