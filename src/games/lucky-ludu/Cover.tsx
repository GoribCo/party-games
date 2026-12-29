const COINS = ['#f43f6a', '#ffbf1f', '#f43f6a'];

export function Cover() {
  return (
    <svg viewBox="0 0 400 240" className="block h-full w-full" aria-hidden="true">
      <g transform="translate(200 82) rotate(-10)">
        <rect x="-52" y="-52" width="104" height="104" rx="22" fill="#fff" />
        {[-28, 0, 28].flatMap((y) => [-24, 24].map((x) => <circle key={`${x},${y}`} cx={x} cy={y} r="10" fill="#17203a" />))}
      </g>
      {[1, 2, 3, 4, 5, 6].map((n, i) => (
        <g key={n} transform={`translate(${75 + i * 50} 190)`}>
          <rect x="-21" y="-21" width="42" height="42" rx="9" fill="#0e4231" stroke="#80d3a8" strokeOpacity=".5" strokeWidth="2.5" />
          {i % 2 ? (
            <text y="8" textAnchor="middle" fontSize="23" fontWeight="700" fill="#d8f3e3">
              {n}
            </text>
          ) : (
            <g>
              <circle r="15" fill={COINS[i / 2]} />
              <circle r="9.5" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="2" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
