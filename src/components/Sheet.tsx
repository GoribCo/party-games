import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useText } from '@/i18n/settings';

/** How far a finger pulls the sheet down to close it. */
const PULL = 60;

interface SheetProps {
  ref: React.RefObject<HTMLDialogElement | null>;
  title: string;
  className: string;
  children: React.ReactNode;
}

/** A panel from the bottom of the phone. Closes by pulling it down, by a tap beside it, and by a tap on a link in it. */
export function Sheet({ ref, title, className, children }: SheetProps) {
  const { t } = useText();
  const titleId = useId();
  const pulledFrom = useRef<number | null>(null);
  const close = () => ref.current?.close();

  const pull = (e: React.PointerEvent) => {
    if (pulledFrom.current === null) return;
    ref.current!.style.translate = `0 ${Math.max(0, e.clientY - pulledFrom.current)}px`;
  };
  const release = (e: React.PointerEvent) => {
    if (pulledFrom.current === null) return;
    const way = e.clientY - pulledFrom.current;
    pulledFrom.current = null;
    ref.current!.style.translate = '';
    if (e.type === 'pointerup' && way > PULL) close();
  };
  const onClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const { top, bottom, left, right } = e.currentTarget.getBoundingClientRect();
    const outside = e.clientY < top || e.clientY > bottom || e.clientX < left || e.clientX > right;
    if ((e.target === e.currentTarget && outside) || (e.target as Element).closest('a')) close();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClick={onClick}
      className={`bg-paper text-ink backdrop:bg-black/45 ${className}`}
    >
      <div
        onPointerDown={(e) => {
          if ((e.target as Element).closest('button')) return;
          pulledFrom.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={release}
        className="sticky top-0 z-10 flex touch-none items-center justify-between gap-3 bg-paper px-5 pt-6 pb-3 no-select"
      >
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 h-1 w-11 -translate-x-1/2 rounded-full bg-line lg:hidden"
        />
        <h2 id={titleId} className="truncate text-2xl font-semibold">
          {title}
        </h2>
        <button
          type="button"
          onClick={close}
          aria-label={t('close')}
          className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-tint"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
