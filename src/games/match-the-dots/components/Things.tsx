/** Six colors, each with a sign of its own, so that color is never the only difference. */
const LOOKS = [
  { color: '#d2493a', sign: 'M0-2.6 2.6 2H-2.6z' },
  { color: '#2f62c9', sign: 'M-2.2-2.2h4.4v4.4h-4.4z' },
  { color: '#e0ad2f', sign: 'M-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0' },
  { color: '#3d9a5f', sign: 'M-2.6-.8h1.8v-1.8h1.6v1.8h1.8v1.6H.8v1.8H-.8V.8h-1.8z' },
  { color: '#e07a35', sign: 'M0-2.8 2.8 0 0 2.8-2.8 0z' },
  { color: '#7d55b8', sign: 'M-2.7-1h5.4v2h-5.4z' },
];

const INK = '#17203a';

/** What the colors are painted on, drawn around the middle of a square of 20. */
const OBJECTS = [
  // balloon
  <g key="balloon">
    <path d="M0 6c-1 2 1 2 0 4" fill="none" />
    <path d="M0 6C-5 3-7-1-7-3a7 7 0 0 1 14 0c0 2-2 6-7 9z" />
  </g>,
  // fish
  <g key="fish">
    <path d="M4 0l5-4.5v9z" />
    <path d="M6 0C3 5-5 6-9 0-5-6 3-5 6 0z" />
  </g>,
  // cup
  <g key="cup">
    <path d="M5-3h2.5a2.5 2.5 0 0 1 0 6H4" fill="none" />
    <path d="M-7-6H6L4.5 7h-10z" />
  </g>,
  // leaf
  <g key="leaf">
    <path d="M-5 7-8.5 9.5" fill="none" />
    <path d="M-6 7C-8-3 0-8 8-8 8 1 3 8-6 7z" />
  </g>,
  // house
  <path key="house" d="M-7 8V-1L0-8l7 7v9z" />,
  // flower
  <g key="flower">
    {[0, 72, 144, 216, 288].map((turn) => (
      <circle key={turn} cy="-5" r="3.7" transform={`rotate(${turn})`} />
    ))}
    <circle r="3.6" />
  </g>,
];

const Sign = ({ id }: { id: number }) => <path d={LOOKS[id - 1].sign} fill="#fff" stroke="none" />;

/** A drop of paint. */
export function Paint({ id }: { id: number }) {
  return (
    <g fill={LOOKS[id - 1].color} stroke={INK} strokeWidth="0.7">
      <path d="M-7.5-3C-8-8-1-9 2-7.5 6-9 9-5 7.5-1 10 3 6 8 2 7-1 10-8 8-7 3-9.5 2-9-2-7.5-3z" />
      <Sign id={id} />
    </g>
  );
}

/** Something in this color. */
export function Painted({ id }: { id: number }) {
  return (
    <g fill={LOOKS[id - 1].color} stroke={INK} strokeWidth="0.7" strokeLinejoin="round" strokeLinecap="round">
      {OBJECTS[id - 1]}
      <Sign id={id} />
    </g>
  );
}

/** The places of up to nine dots, in rows that are easy to count. */
const DOTS: [number, number][][] = [
  [[0, 0]],
  [
    [-1, 0],
    [1, 0],
  ],
  [
    [-1, 0.8],
    [1, 0.8],
    [0, -0.9],
  ],
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ],
  [
    [-1, -1.2],
    [1, -1.2],
    [-1, 0],
    [1, 0],
    [-1, 1.2],
    [1, 1.2],
  ],
  [
    [-1.2, -1.2],
    [1.2, -1.2],
    [-1.2, 0],
    [0, 0],
    [1.2, 0],
    [-1.2, 1.2],
    [1.2, 1.2],
  ],
  [
    [-1.2, -1.2],
    [0, -1.2],
    [1.2, -1.2],
    [-1.2, 0],
    [1.2, 0],
    [-1.2, 1.2],
    [0, 1.2],
    [1.2, 1.2],
  ],
  [
    [-1.2, -1.2],
    [0, -1.2],
    [1.2, -1.2],
    [-1.2, 0],
    [0, 0],
    [1.2, 0],
    [-1.2, 1.2],
    [0, 1.2],
    [1.2, 1.2],
  ],
];

export function DotCard({ n }: { n: number }) {
  return (
    <g>
      <rect x="-8.5" y="-8.5" width="17" height="17" rx="3" fill="#fff" stroke={INK} strokeWidth="0.6" />
      {DOTS[n - 1].map(([x, y], i) => (
        <circle key={i} cx={x * 4} cy={y * 4} r="1.6" fill={INK} />
      ))}
    </g>
  );
}

export function DigitCard({ text }: { text: string }) {
  return (
    <g>
      <rect x="-8.5" y="-8.5" width="17" height="17" rx="3" fill="#fff" stroke={INK} strokeWidth="0.6" />
      <text textAnchor="middle" dy="0.36em" fontSize="12" fontWeight="700" fill="#2f62c9" className="font-display">
        {text}
      </text>
    </g>
  );
}

export const lineColor = (rule: 'color' | 'count', id: number) => (rule === 'color' ? LOOKS[id - 1].color : '#2f62c9');
