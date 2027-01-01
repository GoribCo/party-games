import { Footprints, Shield, Swords, Umbrella, type LucideIcon } from 'lucide-react';
import type { Player, Role } from '../logic/engine';
import { useTexts } from '../texts';

/** The inks are for the white paper, which stays white in the dark theme too. */
export const ROLE_LOOK: Record<Role, { ink: string; icon: LucideIcon }> = {
  babu: { ink: '#8a5a00', icon: Umbrella },
  police: { ink: '#1f55b5', icon: Shield },
  dakat: { ink: '#b3261e', icon: Swords },
  chor: { ink: '#24324f', icon: Footprints },
};

export const PLAYER_COLORS = ['#7a4fd0', '#c2541b', '#157d54', '#b8336a'];
const TILT = ['-1.6deg', '1.2deg', '1.5deg', '-1.1deg'];

export function PlayerBadge({
  player,
  name,
  className = 'h-7 w-7 text-sm',
}: {
  player: Player;
  name: string;
  className?: string;
}) {
  const { num, defaultName } = useTexts();
  const unnamed = name === defaultName(player, 'human') || name === defaultName(player, 'computer');
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-extrabold text-white no-select ${className}`}
      style={{ background: PLAYER_COLORS[player] }}
    >
      {unnamed ? num(player + 1) : [...name][0]?.toUpperCase()}
    </span>
  );
}

interface ChitProps {
  /** The role to show, or null while the chit is folded. */
  role: Role | null;
  tilt: number;
  /** Written on the back of a folded chit. */
  back?: React.ReactNode;
  children?: React.ReactNode;
}

/** A slip of paper, folded or open. It fills the space it gets. */
export function Chit({ role, tilt, back, children }: ChitProps) {
  const { s, original } = useTexts();
  const look = role && ROLE_LOOK[role];
  const word = role && s.roles[role];
  // Bangla and Hindi words are all short; the others get smaller letters when they are long
  const letters = word && /[a-z]/i.test(word) ? word.length : 4;
  return (
    <span
      className={`chit ${look ? 'chit-open' : 'chit-folded'}`}
      style={{ '--tilt': TILT[tilt % TILT.length], '--letters': letters, color: look?.ink } as React.CSSProperties}
    >
      {role && look ? (
        <>
          <look.icon className="chit-icon" aria-hidden="true" />
          <span className="chit-word font-display font-bold">{word}</span>
          {original(role) && <span className="chit-name font-bold">{original(role)}</span>}
        </>
      ) : (
        <span className="chit-back font-display font-bold">{back}</span>
      )}
      {children}
    </span>
  );
}
