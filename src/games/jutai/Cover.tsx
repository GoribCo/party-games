import { Head, Sandal } from './components/Character';

export function Cover() {
  return (
    <svg viewBox="0 0 400 240" className="block h-full w-full" aria-hidden="true">
      <path d="M-600 30H1000V210H-600Z" fill="#3f3f46" />
      <path d="M-600 120H1000" stroke="#fde68a" strokeWidth="7" strokeDasharray="44 36" />
      <g transform="translate(262 128) scale(2.5)">
        <ellipse cy="16" rx="30" ry="14" fill="#60a5fa" />
        <Head dir={-1} state="slapped" tuft />
      </g>
      <g transform="translate(140 112) rotate(62) scale(1.5)">
        <Sandal />
      </g>
    </svg>
  );
}
