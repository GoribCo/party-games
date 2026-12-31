/** The witch of our own design: a hat, a long nose and a friendly grin. */
export function WitchFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <path d="M13 30c-5 8-5 17-3 24h40c2-7 2-16-3-24z" fill="#5b3a8c" />
      <circle cx="30" cy="35" r="14" fill="#a9d08a" />
      <path d="M4 27c9-5 43-5 52 0-8 4-44 4-52 0z" fill="#17203a" />
      <path d="M16 25 34 2c0 4 2 6 6 7l-5 2 10 14c-9-2-20-2-29 0z" fill="#17203a" />
      <path d="M17.5 23c8-2 17-2 25 0l-2-3.5c-7-1.5-14-1.5-20 0z" fill="#e0a52b" />
      <circle cx="24" cy="33" r="2" fill="#17203a" />
      <circle cx="37" cy="33" r="2" fill="#17203a" />
      <path d="M30 33c5 2 7 5 6 8-3 0-6-1-7-3" fill="#8fbd6e" stroke="#17203a" strokeWidth="1" strokeLinejoin="round" />
      <path d="M21 42c5 4 12 4 17 1" fill="none" stroke="#17203a" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
