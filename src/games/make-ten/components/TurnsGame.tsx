import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import type { GameConfig } from '../logic/config';
import { best, newTurns, pass, take } from '../logic/turns';
import { TEXTS } from '../texts';
import { Numbers } from './Numbers';

export function TurnsGame({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newTurns(names.length, first),
    (g) => (g.over ? best(g.scores) : null)
  );
  const { over, last, hint } = game;
  const winners = over ? best(game.scores) : [];

  const news = over
    ? s.lastRound
    : hint.length > 0
      ? s.hint
      : last
        ? `${names[last.player]}: ${last.numbers.map(num).join(' + ')} = ${num(10)}`
        : s.how;
  const round = fill(s.roundOf, { n: game.round, all: game.rounds });
  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : game.turn}
      value={(p) => num(game.scores[p])}
      valueLabel={(p) => count(s.pointsN, game.scores[p])}
      title={
        !over
          ? fill(s.turn, { name: names[game.turn] })
          : winners.length === names.length
            ? s.itsDraw
            : winTitle(winners.map((p) => names[p]))
      }
      news={over ? news : `${round} · ${news}`}
      over={over}
      action={
        <button
          onClick={() => {
            playSound('tap');
            setGame(pass(game));
          }}
          className="rounded-full border border-ink/25 px-6 py-3 font-extrabold"
        >
          {s.nothing}
        </button>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <Numbers
        key={`${game.turn} ${game.passes}`}
        board={game.board}
        color={PLAYER_COLORS[game.turn]}
        hint={hint}
        disabled={over}
        onTen={(squares) => {
          const next = take(game, squares);
          playSound(next.over ? 'win' : 'good');
          vibrate(30);
          setGame(next);
        }}
      />
    </BoardLayout>
  );
}
