'use client';

import { useEffect, useRef, useState } from 'react';
import { Palette } from 'lucide-react';
import { LANGUAGES } from '@/i18n/strings';
import { useLang, useSetting, useText } from '@/i18n/settings';

/** Theme, font size and language, like the button on gorib.tech. Games keep one font size, because they fit the screen exactly. */
export function SettingsMenu({ inGame = false }: { inGame?: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useSetting('theme');
  const [fontSize, setFontSize] = useSetting('fontSize');
  const [, setLang] = useSetting('uiLang');
  const lang = useLang();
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
    <div ref={box} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('settings')}
        title={t('settings')}
        className="grid h-10 w-10 place-items-center rounded-md hover:bg-current/10 aria-expanded:bg-current/10"
      >
        <Palette className="h-5 w-5" aria-hidden="true" />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={t('settings')}
          className="absolute top-full right-0 z-50 mt-2 w-[min(20rem,100vw-1.5rem)] space-y-5 rounded-lg border border-line bg-paper p-5 font-site text-base text-ink shadow-2xl"
        >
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
          <Choice label={t('language')} value={lang} options={LANGUAGES} onChange={setLang} ownLanguage />
        </div>
      )}
    </div>
  );
}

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
            <input type="radio" name={label} className="sr-only" checked={value === key} onChange={() => onChange(key)} />
            {name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
