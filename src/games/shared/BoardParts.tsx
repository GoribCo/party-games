/**
 * A board on one screen without scrolling: words above it, the board, a button under it.
 * On a phone held sideways the board (`BOARD_AREA`) is on the right over the full height.
 */
export const BOARD_SCREEN =
  'mx-auto grid h-(--screen) max-w-4xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[17rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2';
export const BOARD_AREA = 'min-h-0 min-w-0 sideways:col-start-2 sideways:row-span-full sideways:row-start-1';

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
