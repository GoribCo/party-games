/** A potato with steam, or the burst one. */
export function Potato({ state }: { state: 'ready' | 'running' | 'bang' }) {
  return (
    <svg viewBox="0 0 120 120" className={`potato potato-${state}`} aria-hidden="true">
      {state === 'bang' ? (
        <>
          <path
            d="M60 4 72 32 98 14 92 44 118 50 96 66 112 92 82 86 74 116 58 92 34 112 34 84 4 84 26 62 6 40 36 40 30 12 52 30Z"
            fill="#e9b949"
            stroke="#c4532f"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <g fill="#b98552" stroke="#6b4526" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M40 46c8-10 20-10 24-4l-8 14-14 6c-6-4-6-10-2-16Z" />
            <path d="M70 48c10 0 16 8 14 18l-14 2-6-12Z" />
            <path d="M44 72c4 8 14 12 24 8l4-10-14-8Z" />
          </g>
        </>
      ) : (
        <>
          <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" className="potato-steam">
            <path d="M40 36c-7-8 7-13 0-22" />
            <path d="M60 30c-7-8 7-13 0-22" />
            <path d="M80 36c-7-8 7-13 0-22" />
          </g>
          <path
            d="M22 78c-4-22 14-38 36-38 24 0 42 12 41 34-1 24-20 36-42 36-20 0-31-12-35-32Z"
            fill="#b98552"
            stroke="#6b4526"
            strokeWidth="3.5"
          />
          <path d="M34 62c6-8 14-12 24-12" stroke="#d9ab78" strokeWidth="5" strokeLinecap="round" fill="none" />
          <g fill="#6b4526">
            <ellipse cx="80" cy="62" rx="3" ry="2" />
            <ellipse cx="36" cy="88" rx="3" ry="2" />
            <ellipse cx="82" cy="92" rx="3.5" ry="2" />
          </g>
          <circle cx="50" cy="74" r="4" fill="#17203a" />
          <circle cx="70" cy="74" r="4" fill="#17203a" />
          <path
            d={state === 'running' ? 'M54 88a6 6 0 1 0 12 0a6 6 0 1 0-12 0' : 'M52 86c4 6 12 6 16 0'}
            fill={state === 'running' ? '#17203a' : 'none'}
            stroke="#17203a"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
