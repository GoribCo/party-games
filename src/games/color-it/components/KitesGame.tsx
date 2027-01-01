import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import type { GameConfig } from '../logic/config';
import { color, isOver, kitesOf, newKites, ownerOf, PARTS, rolled, winnersOf } from '../logic/kites';
import { TEXTS } from '../texts';

const TRIANGLES = ['M20 26V3L4 26z', 'M20 26V3L36 26z', 'M20 26V46L4 26z', 'M20 26V46L36 26z'];

export function KitesGame({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newKites(names.length, first),
    (g) => (isOver(g) ? winnersOf(g) : null)
  );
  const over = isOver(game);
  const winners = winnersOf(game);
  const { last } = game;

  const paint = (kite: number) => {
    const next = color(game, kite);
    playSound(isOver(next) ? 'win' : next.last!.full ? 'good' : 'tap');
    vibrate(next.last!.full ? 50 : 15);
    setGame(next);
  };
  const news = over
    ? s.allKites
    : game.left > 0
      ? count(s.partsLeft, game.left)
      : last
        ? last.full
          ? fill(s.gotKite, { name: names[last.player] })
          : s.nextRolls
        : s.startKites;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : game.turn}
      value={(p) => num(kitesOf(game, p))}
      valueLabel={(p) => count(s.kites, kitesOf(game, p))}
      title={
        !over
          ? fill(s.turn, { name: names[game.turn] })
          : winners.length === names.length
            ? s.itsDraw
            : winTitle(winners.map((p) => names[p]))
      }
      news={news}
      over={over}
      action={<RollButton disabled={game.left > 0} onRolled={([value]) => setGame(rolled(game, value))} />}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <ul className="kites">
            {game.kites.map((kite, k) => {
              const owner = ownerOf(kite);
              return (
                <li key={k}>
                  <button
                    disabled={game.left === 0 || owner !== null}
                    onClick={() => paint(k)}
                    className="kite"
                    aria-label={
                      owner === null
                        ? fill(s.kite, { n: k + 1, parts: kite.length, all: PARTS })
                        : fill(s.kiteOf, { n: k + 1, name: names[owner] })
                    }
                  >
                    <svg viewBox="0 0 48 56" className="h-full w-full" aria-hidden="true">
                      <path
                        d="M20 46c0 6 10 2 10 6s8 3 12 1"
                        fill="none"
                        stroke="var(--ink)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      {TRIANGLES.map((d, i) => (
                        <path
                          key={i}
                          d={d}
                          fill={kite[i] === undefined ? '#fff' : PLAYER_COLORS[kite[i]]}
                          stroke="#17203a"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      ))}
                      {owner !== null && (
                        <g className="kite-owner">
                          <circle cx="20" cy="26" r="9" fill={PLAYER_COLORS[owner]} stroke="#fff" strokeWidth="2" />
                          <text
                            x="20"
                            y="26"
                            dy="0.36em"
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="800"
                            fill="#fff"
                          >
                            {num(owner + 1)}
                          </text>
                        </g>
                      )}
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </BoardLayout>
  );
}
