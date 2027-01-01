import { useRef } from 'react';
import { CircleHelp, LayoutGrid, Maximize, Menu, Minimize, Volume2, VolumeX, type LucideIcon } from 'lucide-react';
import { playSound } from '@/games/shared/sound';
import { useFullScreen } from '@/games/shared/flow/fullScreen';
import { useSetting, useText } from '@/i18n/settings';
import { LocalLink } from './LocalLink';
import { SettingsChoices } from './SettingsMenu';
import { Sheet } from './Sheet';

const TILE =
  'group flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center text-[0.9375rem] leading-snug font-medium transition-transform active:scale-95 motion-reduce:transition-none';

function TileFace({ icon: Icon, label, note }: { icon: LucideIcon; label: string; note?: string }) {
  return (
    <>
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-tint text-accent group-aria-pressed:bg-ink group-aria-pressed:text-paper">
        <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span className="max-w-full wrap-break-word">
        {label}
        {note && <span className="block text-sm font-normal text-dim">{note}</span>}
      </span>
    </>
  );
}

interface GameMenuProps {
  title: string;
  onRules: () => void;
  /** For the link out of the game, which may have to ask first. */
  onLeave: (e: React.MouseEvent) => void;
}

/** Everything that is not needed for the next move, behind one button. */
export function GameMenu({ title, onRules, onLeave }: GameMenuProps) {
  const { t } = useText();
  const sheet = useRef<HTMLDialogElement>(null);
  const [sound, setSound] = useSetting('gameSound');
  const soundOn = sound !== 'off';
  const fullScreen = useFullScreen();

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playSound('open');
          sheet.current?.showModal();
        }}
        aria-haspopup="dialog"
        aria-label={t('menu')}
        title={t('menu')}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-white/10"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>
      <Sheet
        ref={sheet}
        title={title}
        className="site-theme mx-auto w-full max-w-[40rem] max-lg:sheet lg:mt-14 lg:mr-3 lg:mb-auto lg:max-h-[calc(100dvh-5rem)] lg:w-96 lg:rounded-xl lg:pb-5"
      >
        <div className="flex items-start gap-2 px-5 pt-2">
          <button
            type="button"
            className={TILE}
            onClick={() => {
              sheet.current?.close();
              onRules();
            }}
          >
            <TileFace icon={CircleHelp} label={t('howToPlay')} />
          </button>
          <button
            type="button"
            className={TILE}
            aria-pressed={soundOn}
            onClick={() => setSound(soundOn ? 'off' : null)}
          >
            <TileFace icon={soundOn ? Volume2 : VolumeX} label={t('sound')} note={t(soundOn ? 'on' : 'off')} />
          </button>
          {fullScreen.possible && (
            <button
              type="button"
              className={TILE}
              aria-pressed={fullScreen.on}
              onClick={() => {
                fullScreen.toggle();
                sheet.current?.close();
              }}
            >
              <TileFace
                icon={fullScreen.on ? Minimize : Maximize}
                label={t('fullScreen')}
                note={t(fullScreen.on ? 'on' : 'off')}
              />
            </button>
          )}
          <LocalLink href="/" onClick={onLeave} className={TILE}>
            <TileFace icon={LayoutGrid} label={t('allGames')} />
          </LocalLink>
        </div>
        <div className="mt-6 space-y-5 border-t border-line px-5 pt-5">
          <SettingsChoices inGame />
        </div>
      </Sheet>
    </>
  );
}
