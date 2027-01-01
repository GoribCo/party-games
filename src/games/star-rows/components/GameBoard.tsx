import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DiceChoice } from '@/games/shared/dice/DiceChoice';
import { Dice } from '@/games/shared/dice/Dice';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import {
  color,
  LONGEST,
  newGame,
  openFaces,
  rolled,
  ROWS,
  starOf,
  starsOf,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../star-rows.css';

const STAR = 'M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7L12 17.7 5.7 21.1 7 14.1 1.8 9.2l7.1-.9z';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, names.length, first), byWinners);
  const { rows, lengths, dice, last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 700);
  const faces = openFaces(game);

  const show = (next: Game) => {
    setGame(next);
    if (next.dice) return;
    playSound(next.winners.length > 0 ? 'win' : next.last!.star ? 'good' : 'tap');
    vibrate(next.last!.star ? 50 : 20);
  };
  const roll = () => faces[Math.floor(Math.random() * faces.length)];
  const news = over
    ? s.end
    : dice
      ? s.chooseOne
      : last
        ? fill(last.star ? s.gotStar : s.colors1, { name: names[last.player], n: last.row + 1 })
        : s.rollFirst;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : shown}
      value={(p) => `★ ${num(starsOf(game, p))}`}
      valueLabel={(p) => count(s.stars, starsOf(game, p))}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[shown] })}
      news={news}
      over={over}
      action={
        dice ? (
          <DiceChoice dice={dice} label={(n) => fill(s.take, { n })} onChoose={(value) => show(color(game, value))} />
        ) : (
          <RollButton
            key={config.rule}
            dice={config.rule === 'two' ? 2 : 1}
            roll={roll}
            disabled={shown !== game.turn}
            onRolled={(values) => show(rolled(game, values))}
          />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <ol
            className="fit-grid"
            style={{ '--columns': LONGEST + 2, '--rows': ROWS, '--largest': '4.5rem' } as React.CSSProperties}
          >
            {rows.map((done, row) => {
              const star = starOf(game, row);
              return (
                <li key={row} className={`star-row ${dice?.includes((row + 1) as DiceFace) ? 'star-row-open' : ''}`}>
                  <span className="star-cell">
                    <Dice value={(row + 1) as DiceFace} rolling={false} size={28} />
                    <span className="sr-only">
                      {star === null
                        ? fill(s.row, { n: row + 1, done: done.length, all: lengths[row] })
                        : fill(s.rowOf, { n: row + 1, name: names[star] })}
                    </span>
                  </span>
                  {Array.from({ length: LONGEST }, (_, i) => (
                    <span key={i} className="star-cell" aria-hidden="true">
                      {i < lengths[row] && (
                        <i
                          className={`fit-number ${i < done.length ? 'star-on' : ''}`}
                          style={{ '--player': PLAYER_COLORS[done[i]] } as React.CSSProperties}
                        >
                          {i < done.length && num(done[i] + 1)}
                        </i>
                      )}
                    </span>
                  ))}
                  <span className="star-cell" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill={star === null ? '#fff' : PLAYER_COLORS[star]}
                      stroke={star === null ? '#a8690a' : '#fff'}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    >
                      <path d={STAR} />
                      {star !== null && (
                        <text
                          x="12"
                          y="12.5"
                          dy="0.35em"
                          textAnchor="middle"
                          fontSize="8"
                          fontWeight="800"
                          fill="#fff"
                          stroke="none"
                        >
                          {num(star + 1)}
                        </text>
                      )}
                    </svg>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </BoardLayout>
  );
}
