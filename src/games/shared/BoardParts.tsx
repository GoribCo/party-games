/** The large button under a board. */
export const MAIN_BUTTON =
  'flex w-full max-w-md items-center justify-center gap-2 justify-self-center rounded-full bg-ink px-6 py-3.5 text-lg font-extrabold text-paper transition active:scale-95 disabled:opacity-40 sideways:py-2';

/** Above a board: what to do now, and under it a line about what just happened. */
export function Message({ title, warn = false, children }: { title: string; warn?: boolean; children: React.ReactNode }) {
  return (
    <div aria-live="polite" className="min-h-16 text-center sideways:min-h-0">
      <p className="font-display text-2xl leading-tight font-bold wrap-break-word sideways:text-xl">{title}</p>
      <p className={`mt-1 font-semibold sideways:mt-0 sideways:text-sm ${warn ? 'text-warn' : 'text-dim'}`}>{children}</p>
    </div>
  );
}
