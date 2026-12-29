function IceCream({ x, scoops, ring }: { x: number; scoops: number[]; ring: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-34 168H34L0 262Z" fill="#ffbf1f" />
      <path d="M-22 168L10 234M0 168L18 206M22 168L-10 234M0 168L-18 206" stroke="#b86e00" strokeWidth="2.5" />
      {scoops.map((total, i) => (
        <g key={total} transform={`translate(0 ${156 - i * 42})`}>
          <ellipse rx="38" ry="27" fill="#fff" stroke={ring} strokeWidth="6" />
          <text y="9" textAnchor="middle" fontSize="27" fontWeight="700" fill="#17203a">
            {total}
          </text>
        </g>
      ))}
    </g>
  );
}

export function Cover() {
  return (
    <svg viewBox="0 0 400 240" className="block h-full w-full" aria-hidden="true">
      <IceCream x={104} scoops={[6, 9]} ring="#8ee0ff" />
      <IceCream x={204} scoops={[4, 10, 15]} ring="#ffb3cf" />
      <g transform="translate(312 150) rotate(12)">
        <rect x="-38" y="-38" width="76" height="76" rx="16" fill="#fff" />
        {[[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]].map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r="7.5" fill="#17203a" />
        ))}
      </g>
    </svg>
  );
}
