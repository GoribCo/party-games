/** Outline of a bottle cap: a circle with a crimped edge. */
const CRIMP = Array.from({ length: 42 }, (_, i) => {
  const angle = (i / 42) * 2 * Math.PI;
  const r = i % 2 ? 30 : 34;
  return `${(r * Math.cos(angle)).toFixed(1)},${(r * Math.sin(angle)).toFixed(1)}`;
}).join(' ');

function Cap({ x, y, fill, dark }: { x: number; y: number; fill: string; dark: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={CRIMP} fill={dark} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
      <circle r="26" fill={fill} />
      <path d="M-18 -5A19 19 0 0 1 -5 -18" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function Cover() {
  return (
    <svg viewBox="0 0 400 240" className="block h-full w-full" aria-hidden="true">
      <circle cx="252" cy="104" r="78" fill="none" stroke="#ffbf1f" strokeWidth="9" />
      <path d="M96 202L214 124" stroke="#fff" strokeWidth="4" strokeDasharray="1 12" strokeLinecap="round" />
      <Cap x={252} y={100} fill="#e2445c" dark="#a51c34" />
      <Cap x={78} y={196} fill="#48b885" dark="#157d54" />
      <Cap x={352} y={196} fill="#8ee0ff" dark="#3a9cc4" />
    </svg>
  );
}
