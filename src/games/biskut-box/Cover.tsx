import { CardFace } from './components/CardFace';
import { CookieShape } from './components/Cookie';

const CELL = 80;
const DRAWN = ['M0 0H80', 'M80 0V80', 'M0 80H80', 'M0 0V80', 'M80 80H160', 'M160 80V160'];

export function Cover() {
  return (
    <svg viewBox="0 0 400 240" className="block h-full w-full" aria-hidden="true">
      <g transform="translate(46 40)">
        <path d={DRAWN.join('')} fill="none" stroke="#ffb3cf" strokeWidth="7" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${((i % 2) + 0.5) * CELL} ${(Math.floor(i / 2) + 0.5) * CELL}) scale(3.4)`}>
            <CookieShape bitten={i === 0} />
          </g>
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={(i % 3) * CELL} cy={Math.floor(i / 3) * CELL} r="7" fill="#fff" />
        ))}
      </g>
      <svg x="256" y="44" width="110" height="154" viewBox="0 0 60 84" overflow="visible">
        <g transform="rotate(8 30 42)">
          <CardFace value={4} />
        </g>
      </svg>
    </svg>
  );
}
