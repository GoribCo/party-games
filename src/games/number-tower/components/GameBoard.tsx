import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { build, drawCard, FLOORS, newGame, signOf, topOf, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../number-tower.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, names.length, first), byWinners);
  const { last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 900);
  const active = over && names.length > 2 ? winners[0] : shown;
  const waiting = shown !== game.turn;
  /** Below zero with a real minus sign. */
  const signed = (n: number) => (n < 0 ? `−${num(-n)}` : num(n));

  const play = (value: number) => {
    const next = build(game, value);
    playSound(next.winners.length > 0 ? 'win' : 'good');
    vibrate(25);
    setGame(next);
  };
  const news = over
    ? s.done[config.rule]
    : last
      ? `${names[last.player]}: ${signed(last.from)} ${last.sign > 0 ? '+' : '−'} ${num(last.value)} = ${signed(last.to)}`
      : s.start0[config.rule];

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : active}
      value={(p) => signed(topOf(game, p))}
      valueLabel={(p) => fill(s.has, { n: signed(topOf(game, p)) })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news}
      over={over}
      action={
        config.deal === 'dice' ? (
          <RollButton dice={2} disabled={waiting} onRolled={([a, b]) => play(a + b)} />
        ) : (
          <DrawButton cards={[last?.value ?? null]} disabled={waiting} onDraw={() => play(drawCard())} />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (
          <div className="fit-room">
            <ol className="fit-grid tower" style={{ '--columns': 3, '--rows': FLOORS + 0.8 } as React.CSSProperties}>
              {Array.from({ length: FLOORS }, (_, i) => {
                const floor = game.towers[p][i];
                return (
                  <li key={i} className="tower-row" style={{ order: FLOORS - i }}>
                    <span className="fit-number tower-sign">{signOf(config.rule, i) > 0 ? '+' : '−'}</span>
                    <span className={`fit-number tower-floor ${floor === undefined ? '' : 'tower-built'}`}>
                      {floor === undefined ? '' : signed(floor)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </OwnBoards>
    </BoardLayout>
  );
}
