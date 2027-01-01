'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Palette } from 'lucide-react';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import { playSound } from '@/games/shared/sound';
import { changeLang, useLang, useSetting, useText } from '@/i18n/settings';

const never = () => () => {};
/** An iPhone or iPad where the site is not installed yet; Safari never offers it by itself. */
const onIphone = () =>
  /iPhone|iPad/.test(navigator.userAgent) && !window.matchMedia('(display-mode: standalone)').matches;

/** iPhones cannot vibrate for a website, and computers only pretend to. */
const onVibratingPhone = () => 'vibrate' in navigator && window.matchMedia('(pointer: coarse)').matches;

/** The settings behind one button, like on gorib.tech. */
export function SettingsMenu({
  tab = false,
}: {
  /** Drawn as a tab of the bar at the bottom. */
  tab?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { t } = useText();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={box} className={tab ? 'grid flex-auto' : 'relative'}>
      <button
        ref={button}
        type="button"
        onClick={() => {
          if (!open) playSound('open');
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('settings')}
        title={t('settings')}
        className={
          tab ? TAB : 'grid h-10 w-10 place-items-center rounded-md hover:bg-current/10 aria-expanded:bg-current/10'
        }
      >
        <Palette className={tab ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden="true" />
        {tab && t('settings')}
      </button>
      {open && <div className="fixed inset-0 z-40 bg-black/45 lg:hidden" onClick={() => setOpen(false)} />}
      {open && (
        <div
          role="dialog"
          aria-label={t('settings')}
          className="z-50 space-y-5 border-line bg-paper p-5 font-site text-base text-ink shadow-2xl max-lg:sheet lg:motion-safe:animate-rise lg:absolute lg:top-full lg:right-0 lg:mt-2 lg:w-80 lg:rounded-lg lg:border"
        >
          <SettingsChoices />
        </div>
      )}
    </div>
  );
}

/**
 * The settings themselves. In a game the menu has its own button for the sound, and the font size stays as it is, because
 * games fit the screen exactly.
 */
export function SettingsChoices({ inGame = false }: { inGame?: boolean }) {
  const canVibrate = useSyncExternalStore(never, onVibratingPhone, () => false);
  const canInstall = useSyncExternalStore(never, onIphone, () => false);
  const [theme, setTheme] = useSetting('theme');
  const [fontSize, setFontSize] = useSetting('fontSize');
  const [sound, setSound] = useSetting('gameSound');
  const [vibration, setVibration] = useSetting('vibration');
  const lang = useLang();
  const { t } = useText();
  return (
    <>
      {!inGame && (
        <Choice
          label={t('sound')}
          value={sound ?? 'on'}
          options={{ on: t('on'), off: t('off') }}
          onChange={(v) => setSound(v === 'on' ? null : v)}
        />
      )}
      {canVibrate && (
        <Choice
          label={t('vibration')}
          value={vibration ?? 'on'}
          options={{ on: t('on'), off: t('off') }}
          onChange={(v) => setVibration(v === 'on' ? null : v)}
        />
      )}
      <Choice
        label={t('theme')}
        value={theme ?? 'system'}
        options={{ system: t('system'), light: t('light'), dark: t('dark') }}
        onChange={(v) => setTheme(v === 'system' ? null : v)}
      />
      {!inGame && (
        <Choice
          label={t('fontSize')}
          value={fontSize ?? 'medium'}
          options={{ small: t('small'), medium: t('medium'), large: t('large') }}
          onChange={(v) => setFontSize(v === 'medium' ? null : v)}
        />
      )}
      <Choice
        label={t('language')}
        value={lang}
        options={LANGUAGES}
        onChange={(v) => changeLang(v as Lang)}
        ownLanguage
      />
      {canInstall && <p className="text-[0.9375rem] text-dim">{t('iosInstall')}</p>}
    </>
  );
}

/** One button of the bar at the bottom of the phone site. The open page, or an open menu, is filled. */
export const TAB =
  'flex h-14 flex-auto flex-col items-center justify-center gap-0.5 rounded-[0.85rem] px-1 text-xs font-medium whitespace-nowrap text-dim transition-transform active:scale-95 motion-reduce:transition-none aria-[current]:bg-tint aria-[current]:font-bold aria-[current]:text-accent motion-safe:aria-[current]:*:animate-bump aria-expanded:bg-tint aria-expanded:text-accent';

interface ChoiceProps {
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
  /** Each option is written in the language it stands for. */
  ownLanguage?: boolean;
}

function Choice({ label, value, options, onChange, ownLanguage }: ChoiceProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.9375rem] text-dim">{label}</legend>
      <div className="grid grid-cols-3 gap-1.5">
        {Object.entries(options).map(([key, name]) => (
          <label
            key={key}
            lang={ownLanguage ? key : undefined}
            className="grid min-h-10 cursor-pointer place-items-center rounded-md border border-line px-1 text-center text-[0.9375rem] leading-tight font-medium hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name={label}
              className="sr-only"
              checked={value === key}
              onChange={() => onChange(key)}
            />
            {name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
