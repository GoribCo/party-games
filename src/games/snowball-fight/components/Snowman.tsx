/** A snowman, standing or knocked down to a heap of snow. The big one wears a hat. */
export function Snowman({ big, up }: { big: boolean; up: boolean }) {
  if (!up)
    return (
      <svg viewBox="0 0 40 48" className="snow-heap" aria-hidden="true">
        <path
          d="M4 44c1-7 6-10 11-9 2-5 10-5 12 0 5-1 9 3 9 9z"
          fill="#fff"
          stroke="#17203a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="m12 32 3 4M28 31l-2 5" stroke="#7a4a21" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 48" aria-hidden="true">
      <g transform={big ? undefined : 'translate(4 9.6) scale(.8)'} stroke="#17203a" strokeWidth={big ? 1.5 : 2}>
        <path d="m9 27-7-5M31 27l7-5" stroke="#7a4a21" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="35" r="11.5" fill="#fff" />
        <circle cx="20" cy="18" r="8.5" fill="#fff" />
        {big && (
          <path d="M10 10.5h20M13.5 10V2.5h13V10" fill="var(--player)" strokeLinejoin="round" strokeLinecap="round" />
        )}
        <path d="M12.5 25c5 3 10 3 15 0l-1 3.5c-4 2-9 2-13 0z" fill="var(--player)" strokeWidth="1" />
        <circle cx="17" cy="16.5" r="1.1" fill="#17203a" stroke="none" />
        <circle cx="23" cy="16.5" r="1.1" fill="#17203a" stroke="none" />
        <path d="m20 19 6 1.5-6 1z" fill="#e8762d" stroke="none" />
      </g>
    </svg>
  );
}
