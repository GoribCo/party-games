import { useState } from 'react';
import { BoardLayout } from '../../shared/BoardLayout';
import { DrawButton } from '../../shared/DrawButton';
import type { PlayProps } from '../../shared/GameFlow';
import { OwnBoards } from '../../shared/OwnBoards';
import { RollButton } from '../../shared/RollButton';
import { playSound, vibrate } from '../../shared/sound';
import { useGameTexts } from '../../shared/texts';
import { useLag } from '../../shared/useLag';
import type { GameConfig } from '../logic/config';
import { drawCard, newFill, partsOf, rollPair, type Fill, type FillRule } from '../logic/fill';
import { TEXTS } from '../texts';
import { Caterpillars, Lines } from './Boards';

export function FillGame({ rule, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig> & { rule: FillRule }) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useState(() => newFill(rule, names.length, first));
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
  const news = over
    ? s.fullBoard
    : !last
      ? rule === 'lines'
        ? s.startLines
        : s.startCaterpillars
      : rule === 'lines'
        ? last.added === 0 && last.shown[0] > 0
          ? fill(s.tooHigh, { n: last.shown[0] })
          : fill(s.crossed, { name: names[last.player], n: last.added })
        : fill(s.difference, { a: last.shown[0], b: last.shown[1], n: last.shown[0] - last.shown[1] });

  return (
    <BoardLayout
      names={names}
      active={over ? (game.winners.length === 1 ? game.winners[0] : null) : active}
      value={(p) => `${num(game.filled[p])}/${num(all)}`}
      valueLabel={(p) => fill(s.filled, { n: game.filled[p], all })}
      title={over ? winTitle(game.winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news}
      over={over}
      action={
        rule === 'lines' ? (
          <DrawButton cards={[last ? last.shown[0] : null]} disabled={waiting} onDraw={() => show(drawCard(game))} />
        ) : (
          <RollButton dice={2} disabled={waiting} onRolled={([a, b]) => show(rollPair(game, a, b))} />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (rule === 'lines' ? <Lines filled={game.filled[p]} /> : <Caterpillars filled={game.filled[p]} />)}
      </OwnBoards>
    </BoardLayout>
  );
}
