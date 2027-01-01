import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { endOf, newGame, rolled, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { Chain } from './Chain';
import '../domino-chain.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.dominoes, names.length, first), byWinners);
  const { last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 1000);
  const active = over && names.length > 2 ? winners[0] : shown;
  const waiting = shown !== game.turn;

  const roll = (a: number, b: number) => {
    const next = rolled(game, [a, b]);
    playSound(next.winners.length > 0 ? 'win' : next.last!.fits ? 'good' : 'bad');
    vibrate(25);
    setGame(next);
  };
  const need = fill(s.need, { n: endOf(game.chains[game.turn]) });
  const news = over
    ? s.full
    : !last
      ? need
      : waiting
        ? last.fits
          ? s.fits
          : s.noFit
        : game.tries === 1
          ? `${s.noFit} ${s.again}`
          : need;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : active}
      value={(p) => `${num(game.chains[p].length)}/${num(config.dominoes)}`}
      valueLabel={(p) => fill(s.has, { n: game.chains[p].length, all: config.dominoes })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news}
      over={over}
      action={<RollButton dice={2} disabled={waiting} onRolled={([a, b]) => roll(a, b)} />}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => <Chain chain={game.chains[p]} length={config.dominoes} />}
      </OwnBoards>
    </BoardLayout>
  );
}
