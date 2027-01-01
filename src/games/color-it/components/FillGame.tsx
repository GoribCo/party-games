import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { SuitMark, SUITS } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import type { GameConfig } from '../logic/config';
import {
  drawCard,
  newFill,
  partsOf,
  rollOne,
  rollPair,
  throwPair,
  usesCards,
  type Fill,
  type FillRule,
} from '../logic/fill';
import { TEXTS } from '../texts';
import { Box, Candies, Caterpillars, Circles, Lines, Present, Tree } from './Boards';

export function FillGame({ rule, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig> & { rule: FillRule }) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newFill(rule, names.length, first), byWinners);
  const over = game.winners.length > 0;
  const shown = useLag(game.turn, 900);
  const active = over && names.length > 2 ? game.winners[0] : shown;
  const waiting = shown !== game.turn;
  const all = partsOf(rule);
  const { last } = game;

  const show = (next: Fill) => {
    playSound(next.winners.length > 0 ? 'win' : next.last!.added > 0 ? 'good' : 'bad');
    vibrate(25);
    setGame(next);
  };
  const news = () => {
    if (over) return s.ends[rule];
    if (!last) return s.starts[rule];
    if (rule === 'caterpillars')
      return fill(s.difference, { a: last.shown[0], b: last.shown[1], n: last.shown[0] - last.shown[1] });
    if (rule === 'lines')
      return last.added === 0 && last.shown[0] > 0
        ? fill(s.tooHigh, { n: last.shown[0] })
        : fill(s.crossed, { name: names[last.player], n: last.added });
    if (rule === 'candies')
      return last.added === 0 ? s.noCandy : fill(s.takes, { name: names[last.player], n: last.added });
    if (rule === 'box' && last.inside!.includes(false))
      return last.inside!.includes(true)
        ? fill(s.oneOut, { n: last.shown[last.inside!.indexOf(false)], name: names[last.player], all: last.added })
        : s.bothOut;
    if (rule === 'present' && game.left === 2) return s.twice;
    return fill(s.colored, { name: names[last.player], n: last.added });
  };
  const sheet = (p: number) => {
    if (rule === 'lines') return <Lines filled={game.filled[p]} />;
    if (rule === 'trees') return <Tree filled={game.filled[p]} />;
    if (rule === 'circles') return <Circles filled={game.filled[p]} />;
    if (rule === 'candies') return <Candies taken={game.taken[p]} />;
    if (rule === 'box')
      return (
        <Box
          filled={game.filled[p]}
          thrown={last?.player === p && last.inside ? { dice: last.shown, inside: last.inside } : null}
          num={num}
        />
      );
    return <Caterpillars filled={game.filled[p]} />;
  };

  return (
    <BoardLayout
      names={names}
      active={over ? (game.winners.length === 1 ? game.winners[0] : null) : active}
      value={(p) => (rule === 'present' ? num(game.filled[p]) : `${num(game.filled[p])}/${num(all)}`)}
      valueLabel={(p) => fill(s.filled, { n: game.filled[p], all })}
      title={over ? winTitle(game.winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news()}
      over={over}
      action={
        usesCards(rule) ? (
          <DrawButton
            cards={[last ? last.shown[0] : null]}
            color={rule === 'candies' && last ? SUITS[last.color].color : undefined}
            mark={rule === 'candies' && last ? <SuitMark suit={last.color} /> : undefined}
            disabled={waiting}
            onDraw={() => show(drawCard(game))}
          />
        ) : (
          <RollButton
            dice={rule === 'caterpillars' || rule === 'box' ? 2 : 1}
            disabled={waiting}
            onRolled={([a, b]) =>
              show(
                rule === 'caterpillars'
                  ? rollPair(game, a, b)
                  : rule === 'box'
                    ? throwPair(game, a, b)
                    : rollOne(game, a)
              )
            }
          />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      {rule === 'present' ? (
        <div className="board-table">
          <Present filled={game.filled} />
        </div>
      ) : (
        <OwnBoards players={names.length} active={active}>
          {sheet}
        </OwnBoards>
      )}
    </BoardLayout>
  );
}
