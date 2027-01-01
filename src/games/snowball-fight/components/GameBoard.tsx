import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { canHit, costOf, hit, newGame, other, rolled, standing, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { Snowman } from './Snowman';
import '../snowball-fight.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.snowmen, first), byWinners);
  const { winners, turn, balls, last } = game;
  const over = winners.length > 0;

  const show = (next: Game, sound: 'good' | 'tap') => {
    playSound(next.winners.length > 0 ? 'win' : sound);
    vibrate(20);
    setGame(next);
  };
  const news = over
    ? s.allDown
    : balls > 0
      ? fill(s.aim, { name: names[other(turn)] })
      : last && last.player !== turn
        ? fill(s.threw, { name: names[last.player], n: last.rolled })
        : s.begin;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => num(standing(game.yards[p]))}
      valueLabel={(p) => count(s.left, standing(game.yards[p]))}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={news}
      over={over}
      action={
        balls > 0 ? (
          <p className="snow-balls" role="status" aria-label={count(s.ballsLeft, balls)}>
            {Array.from({ length: balls }, (_, i) => (
              <span key={i} />
            ))}
          </p>
        ) : (
          <RollButton key={turn} onRolled={([value]) => show(rolled(game, value), 'tap')} />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="grid h-full grid-cols-2 gap-2">
        {[0, 1].map((p) => {
          const target = balls > 0 && p === other(turn);
          return (
            <div
              key={p}
              className={`own-board ${target || (balls === 0 && !over && p === turn) ? 'own-board-active' : ''}`}
              style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
            >
              <div className="fit-room">
                <ul
                  className="fit-grid"
                  style={{ '--columns': 3, '--rows': config.snowmen / 3 } as React.CSSProperties}
                >
                  {game.yards[p].map((up, i) => {
                    const big = costOf(i) === 2;
                    return (
                      <li key={i}>
                        <button
                          disabled={!target || !canHit(game, i)}
                          onClick={() => show(hit(game, i), 'good')}
                          aria-label={up ? (big ? s.big : s.small) : s.down}
                          className="snowman"
                        >
                          <Snowman big={big} up={up} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </BoardLayout>
  );
}
