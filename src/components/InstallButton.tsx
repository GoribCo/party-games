'use client';

import { useEffect, useState } from 'react';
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
      className="min-h-10 rounded-md border border-current px-3 font-medium hover:bg-current/10"
    >
      {t('install')}
    </button>
  );
}
