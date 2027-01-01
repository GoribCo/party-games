import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { RollButton } from '@/games/shared/dice/RollButton';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { oneOrNobody, useKept } from '@/games/shared/flow/useKept';
import {
  isOver,
  newGame,
  openLanes,
  rolled,
  starsOf,
  walk,
  winnerOf,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';
import { Lanes } from './Lanes';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.steps, first as Player),
    (g) => (isOver(g) ? oneOrNobody(winnerOf(g)) : null)
  );
  const over = isOver(game);
  const winner = winnerOf(game);
  const { last, choice } = game;

  const show = (next: Game) => {
    setGame(next);
    if (next.choice) return playSound('tap');
    playSound(isOver(next) ? 'win' : next.last!.star ? 'good' : 'tap');
    vibrate(next.last!.star ? 50 : 15);
  };
  const roll = () => {
    const open = openLanes(game);
    return (open[Math.floor(Math.random() * open.length)] + 1) as DiceFace;
  };
  const news = over
    ? `${num(starsOf(game, 0))} : ${num(starsOf(game, 1))}`
    : choice
      ? fill(s.choose, { a: choice[0] + 1, b: choice[1] + 1 })
      : last
        ? `${last.player === game.turn ? `${s.again} ` : ''}${fill(last.star ? s.tookStar : s.stepped, { name: names[last.player], n: last.lane + 1 })}`
        : s.start;

  return (
    <BoardLayout
      names={names}
      active={over ? winner : game.turn}
      value={(p) => num(starsOf(game, p as Player))}
      valueLabel={(p) => count(s.starsN, starsOf(game, p as Player))}
      title={!over ? fill(s.turn, { name: names[game.turn] }) : fill(s.wins, { name: names[winner!] })}
      news={news}
      over={over}
      action={
        <RollButton
          dice={config.rule === 'two' ? 2 : 1}
          disabled={choice !== null}
          roll={roll}
          onRolled={(values) =>
            show(
              rolled(
                game,
                values.map((v) => v - 1)
              )
            )
          }
        />
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <Lanes game={game} names={names} onLane={(lane) => show(walk(game, lane))} />
    </BoardLayout>
  );
}
