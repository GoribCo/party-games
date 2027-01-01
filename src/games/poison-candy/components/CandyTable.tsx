import { Skull } from 'lucide-react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { isPoison, type Candy, type Game } from '../logic/engine';
import { TEXTS } from '../texts';
import { CandyPicture } from './CandyPicture';

interface CandyTableProps {
  game: Game;
  names: string[];
  /** The candy marked while a player chooses in secret. */
  marked?: Candy | null;
  /** Shows every poison, at the end of the game. */
  open?: boolean;
  /** Absent when nothing can be tapped. */
  onTap?: (candy: Candy) => void;
}

/** All candies, as large as the screen allows. */
export function CandyTable({ game, names, marked = null, open = false, onTap }: CandyTableProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  return (
    <div className="candy-table">
      <div className="candy-room">
        <ul className="candies" style={{ '--count': game.takenBy.length } as React.CSSProperties}>
          {game.takenBy.map((player, candy) => {
            const n = candy + 1;
            if (player !== null || open) {
              const poison = isPoison(game, candy);
              const label =
                player === null
                  ? fill(poison ? s.poisonN : s.candyN, { n })
                  : fill(poison ? s.poisonedN : s.takenN, { n, name: names[player] });
              return (
                <li
                  key={candy}
                  role="img"
                  aria-label={label}
                  className={`candy ${poison ? 'candy-poison' : player === null ? '' : 'candy-taken'}`}
                >
                  <CandyPicture index={candy} />
                  {poison && (
                    <span className="candy-skull">
                      <Skull className="h-[62%] w-[62%]" aria-hidden="true" />
                    </span>
                  )}
                  {player !== null && (
                    <span className="candy-owner" style={{ background: PLAYER_COLORS[player] }}>
                      {num(player + 1)}
                    </span>
                  )}
                </li>
              );
            }
            return (
              <li key={candy} className="candy">
                <button
                  className={`candy-button ${marked === candy ? 'candy-marked' : ''}`}
                  aria-label={fill(s.candyN, { n })}
                  aria-pressed={onTap && marked !== null ? marked === candy : undefined}
                  disabled={!onTap}
                  onClick={() => onTap?.(candy)}
                >
                  <CandyPicture index={candy} />
                </button>
                {marked === candy && (
                  <span className="candy-skull">
                    <Skull className="h-[62%] w-[62%]" aria-hidden="true" />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
