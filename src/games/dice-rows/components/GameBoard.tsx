import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { RollButton } from '@/games/shared/dice/RollButton';
import { rollDice, type DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import {
  isOver,
  mark,
  newGame,
  openColumns,
  pointsOf,
  rolled,
  winnersOf,
  type Game,
  type GameConfig,
  type Sign,
} from '../logic/engine';
import { TEXTS } from '../texts';
import { Grid, SignShape } from './Grid';

const SIGNS: Sign[] = ['round', 'square'];

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule, names.length, first),
    (g) => (isOver(g) ? winnersOf(g) : null)
  );
  const over = isOver(game);
  const winners = winnersOf(game);
  const { last } = game;
  const choosing = game.column !== null;
  const signs = choosing && config.rule === 'pattern';
  const pointsText = config.rule === 'most' ? s.marksN : s.pointsN;

  const show = (next: Game) => {
    setGame(next);
    if (next.column !== null) return playSound('tap');
    playSound(isOver(next) ? 'win' : next.last!.points > 0 ? 'good' : next.last!.square === null ? 'bad' : 'tap');
    vibrate(next.last!.points > 0 ? 50 : 20);
  };
  /** A full column does not count: the die rolls on until it shows one with room. */
  const rollOpen = () => {
    const open = openColumns(game);
    let value: DiceFace;
    do value = rollDice();
    while (!open.includes(value - 1));
    return value;
  };

  const news = over
    ? config.rule === 'boards'
      ? game.lines.length > 0
        ? s.threeInRow
        : s.noRow
      : s.finished
    : game.column !== null
      ? fill(signs ? s.choose : s.chooseSquare, { n: game.column + 1 })
      : last
        ? last.points > 0
          ? count(s.scored, last.points, { name: names[last.player] })
          : fill(last.square === null ? s.columnFull : s.placed, { name: names[last.player], n: last.column + 1 })
        : s.start;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : game.turn}
      value={(p) => num(pointsOf(game, p))}
      valueLabel={(p) => count(pointsText, pointsOf(game, p))}
      title={
        !over
          ? fill(s.turn, { name: names[game.turn] })
          : winners.length === names.length
            ? s.itsDraw
            : winTitle(winners.map((p) => names[p]))
      }
      news={news}
      over={over}
      action={
        <>
          {/* the die stays, so that it still shows its number while the player chooses */}
          <div className={signs ? 'hidden' : 'contents'}>
            <RollButton disabled={choosing} roll={rollOpen} onRolled={([value]) => show(rolled(game, value - 1))} />
          </div>
          {signs && (
            <div className="grid w-full max-w-md grid-cols-2 gap-3">
              {SIGNS.map((sign) => (
                <button
                  key={sign}
                  onClick={() => show(mark(game, sign))}
                  aria-label={s.signs[sign]}
                  className="grid h-16 place-items-center rounded-2xl border-2 border-line bg-tint transition active:scale-95 sideways:h-12"
                >
                  <svg viewBox="-5 -5 10 10" className="h-12 sideways:h-9" aria-hidden="true">
                    <SignShape sign={sign} player={game.turn} />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <Grid game={game} onPick={(square) => show(mark(game, 'round', square))} />
    </BoardLayout>
  );
}
