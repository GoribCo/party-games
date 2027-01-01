import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DiceChoice } from '@/games/shared/dice/DiceChoice';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { draw, fliesOf, newGame, PIECES, rolled, THREADS, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { Web } from './Web';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, names.length, first), byWinners);
  const { drawn, dice, last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 700);
  const toRing = count(s.toRing, THREADS - (drawn.length % THREADS));

  const show = (next: Game) => {
    setGame(next);
    if (next.dice) return;
    playSound(next.winners.length > 0 ? 'win' : next.last!.ring !== null ? 'good' : 'tap');
    vibrate(next.last!.ring !== null ? 50 : 20);
  };
  const news = over
    ? s.end
    : dice
      ? toRing
      : last
        ? last.ring !== null
          ? fill(s.caught, { name: names[last.player] })
          : `${fill(s.drew, { name: names[last.player], pieces: count(s.piecesN, last.pieces) })} ${toRing}`
        : s.rollFirst;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : shown}
      value={(p) => num(fliesOf(game, p))}
      valueLabel={(p) => count(s.flies, fliesOf(game, p))}
      title={over ? winTitle(winners.map((p) => names[p])) : dice ? s.chooseOne : fill(s.turn, { name: names[shown] })}
      news={news}
      over={over}
      action={
        dice ? (
          <DiceChoice dice={dice} label={(n) => count(s.piecesN, n)} onChoose={(value) => show(draw(game, value))} />
        ) : (
          <RollButton
            dice={config.rule === 'two' ? 2 : 1}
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
        <Web game={game} num={num} label={fill(s.web, { n: drawn.length, all: PIECES })} />
      </div>
    </BoardLayout>
  );
}
