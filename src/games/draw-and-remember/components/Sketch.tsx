import { pathOf } from '@/games/shared/logic/strokes';
import type { Drawing } from '../logic/engine';

/** A drawing is SIZE by SIZE. */
export const SIZE = 100;

interface SketchProps extends React.SVGProps<SVGSVGElement> {
  drawing: Drawing;
  label: string;
}

/** A sheet of paper with a drawing, as large as the room allows. */
export function Sketch({ drawing, label, className = '', ...props }: SketchProps) {
  return (
    <div className="grid h-full min-h-0 place-items-center" style={{ containerType: 'size' }}>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={label}
        className={`block aspect-square rounded-2xl bg-white shadow-lg select-none ${className}`}
        style={{ width: 'min(100cqw, 100cqh)' }}
        {...props}
      >
        {drawing.map((line, i) => (
          <path
            key={i}
            d={pathOf(line)}
            fill="none"
            stroke="#17203a"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
}
