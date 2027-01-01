import { Hand } from 'lucide-react';
import { useCommonTexts } from '../texts';

interface PassPhoneProps {
  name: string;
  color: string;
  /** What the person is about to do, or who may look. */
  children: React.ReactNode;
  onReady: () => void;
}

/** Between two people's turns: says who gets the phone, and shows nothing until that person says they have it. */
export function PassPhone({ name, color, children, onReady }: PassPhoneProps) {
  const { s, fill } = useCommonTexts();
  return (
    <div className="grid h-full min-h-0 place-content-center justify-items-center gap-4 p-4 text-center text-ink sideways:gap-2">
      <svg
        viewBox="0 0 64 64"
        className="h-28 w-28 animate-nudge sideways:h-16 sideways:w-16"
        fill="none"
        aria-hidden="true"
      >
        <rect x="21" y="8" width="22" height="42" rx="4" fill={color} />
        <rect x="24" y="13" width="16" height="30" rx="1.5" fill="#fff" />
        <path d="M6 44c7 12 20 16 26 16s19-4 26-16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="m50 45 8-1 1 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h2
        className="max-w-[88vw] font-display text-3xl leading-tight font-bold wrap-break-word sm:text-4xl sideways:text-2xl"
        aria-live="polite"
      >
        {fill(s.pass, { name })}
      </h2>
      <p className="max-w-sm text-lg font-semibold text-dim sideways:text-base">{children}</p>
      <button
        onClick={onReady}
        autoFocus
        className="mt-2 flex max-w-[88vw] items-center gap-2 rounded-full px-8 py-4 text-lg font-extrabold text-white transition-transform active:scale-95 sideways:mt-0 sideways:py-2.5"
        style={{ background: color }}
      >
        <Hand className="h-5 w-5 shrink-0" aria-hidden="true" />{' '}
        <span className="truncate">{fill(s.iAm, { name })}</span>
      </button>
    </div>
  );
}
