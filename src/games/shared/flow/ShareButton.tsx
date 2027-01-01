import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import type { GameInfo } from '@/games/types';
import { gamePath } from '@/games/catalogue';
import { localPath } from '@/i18n/paths';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';
import { useDelay } from '../hooks/useDelay';

const COPIED_MS = 2000;

/** Sends the address of a game to friends with the phone's own share menu; copies it where there is none. */
export function ShareButton({ info, className }: { info: GameInfo; className: string }) {
  const { lang, t, game } = useText();
  const [copied, setCopied] = useState(false);
  const { run } = useDelay();
  const { name, about } = game(info);

  const share = async () => {
    const url = `${location.origin}${BASE_PATH}${localPath(lang, gamePath(info.slug))}`;
    try {
      if (navigator.share) return await navigator.share({ title: name, text: `${name}: ${about}`, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      run(() => setCopied(false), COPIED_MS);
    } catch {
      // the share menu was closed again, or copying is not allowed
    }
  };
  const Icon = copied ? Check : Share2;
  return (
    <button type="button" onClick={share} className={className}>
      <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
      <span aria-live="polite">{t(copied ? 'linkCopied' : 'share')}</span>
    </button>
  );
}
