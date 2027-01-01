/**
 * A board on one screen without scrolling: words above it, the board, a button under it.
 * On a phone held sideways the board (`BOARD_AREA`) is on the right over the full height.
 */
const screen = (width: string) =>
  `mx-auto grid h-(--screen) ${width} grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[17rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2`;
export const BOARD_SCREEN = screen('max-w-4xl');
export const BOARD_SCREEN_NARROW = screen('max-w-3xl');
export const BOARD_AREA = 'min-h-0 min-w-0 sideways:col-start-2 sideways:row-span-full sideways:row-start-1';

/** Above a board: what to do now, and under it a line about what just happened. */
export function Message({
  title,
  warn = false,
  children,
}: {
  title: string;
  warn?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div aria-live="polite" className="min-h-16 text-center sideways:min-h-0">
      <p
        key={title}
        className="animate-rise font-display text-2xl leading-tight font-bold wrap-break-word sideways:text-xl"
      >
        {title}
      </p>
      <p className={`mt-1 font-semibold sideways:mt-0 sideways:text-sm ${warn ? 'text-warn' : 'text-dim'}`}>
        {children}
      </p>
    </div>
  );
}
