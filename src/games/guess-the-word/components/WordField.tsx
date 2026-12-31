import { CornerDownLeft } from 'lucide-react';
import type { Lang } from '@/i18n/strings';

interface WordFieldProps {
  label: string;
  button: string;
  lang: Lang;
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
}

/** A field for one word, typed with the phone's own keyboard. */
export function WordField({ label, button, lang, value, onChange, onSubmit }: WordFieldProps) {
  return (
    <form
      className="mx-auto flex w-full max-w-md gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        placeholder={label}
        lang={lang}
        maxLength={30}
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="done"
        className="min-w-0 flex-1 rounded-2xl border border-ink/25 bg-tint px-4 py-3 text-lg font-bold placeholder:font-semibold placeholder:text-dim sideways:py-2"
      />
      <button className="flex shrink-0 items-center gap-2 rounded-2xl bg-ink px-4 font-extrabold text-paper transition active:scale-95">
        <CornerDownLeft className="h-5 w-5" aria-hidden="true" /> {button}
      </button>
    </form>
  );
}
