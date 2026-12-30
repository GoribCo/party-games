import { Footprints, Shield, Swords, Umbrella, type LucideIcon } from 'lucide-react';
import type { Player, Role } from '../logic/engine';

/** The inks are for the white paper, which stays white in the dark theme too. */
export const ROLE_LOOK: Record<Role, { name: string; bangla: string; meaning: string; ink: string; icon: LucideIcon }> = {
  babu: { name: 'Babu', bangla: 'বাবু', meaning: 'the gentleman', ink: '#8a5a00', icon: Umbrella },
  police: { name: 'Police', bangla: 'পুলিশ', meaning: 'finds the thief', ink: '#1f55b5', icon: Shield },
  dakat: { name: 'Dakat', bangla: 'ডাকাত', meaning: 'the robber', ink: '#b3261e', icon: Swords },
  chor: { name: 'Chor', bangla: 'চোর', meaning: 'the thief', ink: '#24324f', icon: Footprints },
};

const PLAYER_COLORS = ['#7a4fd0', '#c2541b', '#157d54', '#b8336a'];
const TILT = ['-1.6deg', '1.2deg', '1.5deg', '-1.1deg'];

export function PlayerBadge({ player, name, className = 'h-7 w-7 text-sm' }: { player: Player; name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-extrabold text-white no-select ${className}`}
      style={{ background: PLAYER_COLORS[player] }}
    >
      {/^(Player|Computer) \d$/.test(name) ? player + 1 : [...name][0]?.toUpperCase()}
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
  const look = role && ROLE_LOOK[role];
  return (
    <span className={`chit ${look ? 'chit-open' : 'chit-folded'}`} style={{ '--tilt': TILT[tilt % TILT.length], color: look?.ink } as React.CSSProperties}>
      {look ? (
        <>
          <look.icon className="chit-icon" aria-hidden="true" />
          <span lang="bn" className="chit-word font-display font-bold">
            {look.bangla}
          </span>
          <span className="chit-name font-extrabold">{look.name}</span>
        </>
      ) : (
        <span className="chit-back font-display font-bold">{back}</span>
      )}
      {children}
    </span>
  );
}
