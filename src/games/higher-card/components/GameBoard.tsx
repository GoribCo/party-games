import { Layers2 } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { newGame, turnCards, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../higher-card.css';

export function GameBoard({ config, names, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rounds, names.length), byWinners);
  const { winners, taker, stake, playing } = game;
  const over = winners.length > 0;
  const tie = stake > 0;

  const turn = () => {
    const next = turnCards(game);
    playSound(next.winners.length > 0 ? 'win' : next.taker === null ? 'bad' : 'card');
    vibrate(next.taker === null ? 50 : 20);
    setGame(next);
  };
  const news = tie
    ? fill(s.tie, { names: playing.map((p) => names[p]).join(' & ') })
    : taker !== null
      ? fill(s.takes, { name: names[taker] })
      : s.begin;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : taker}
      value={(p) => num(game.won[p])}
      valueLabel={(p) => count(s.cards, game.won[p])}
      title={
        over
          ? winners.length === names.length
            ? s.itsDraw
            : winTitle(winners.map((p) => names[p]))
          : tie
            ? s.same
            : fill(s.roundOf, { n: Math.min(game.played + 1, game.rounds), all: game.rounds })
      }
      news={news}
      warn={tie}
      over={over}
      action={
        <Button onClick={turn} wide>
          <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {tie ? s.oneMore : s.turnCards}
        </Button>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <ul className="higher" data-players={names.length}>
            {names.map((name, p) => (
              <li
                key={p}
                className={`higher-seat ${taker === p ? 'higher-best' : ''} ${tie && !playing.includes(p) ? 'higher-out' : ''}`}
                style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
              >
                <NumberCard
                  key={`${game.played}-${stake}`}
                  value={game.cards[p]}
                  color={PLAYER_COLORS[p]}
                  className="higher-card"
                />
                <span className="w-full truncate text-center text-sm font-bold">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BoardLayout>
  );
}
