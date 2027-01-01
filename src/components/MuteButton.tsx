'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { useSetting, useText } from '@/i18n/settings';

/** Switches the sound of the site and all games off and on with one tap. */
export function MuteButton({
  className = 'grid h-10 w-10 place-items-center rounded-md hover:bg-current/10',
}: {
  className?: string;
}) {
  const [sound, setSound] = useSetting('gameSound');
  const { t } = useText();
  const on = sound !== 'off';
  const Icon = on ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      onClick={() => setSound(on ? 'off' : null)}
      aria-label={t('sound')}
      aria-pressed={on}
      title={`${t('sound')}: ${t(on ? 'on' : 'off')}`}
      className={className}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
