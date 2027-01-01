import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { Confetti } from '@/games/shared/results/Confetti';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { byWinner, useKept } from '@/games/shared/flow/useKept';
import { gameNow } from '@/games/shared/clock';
import type { GameConfig } from '../logic/config';
import { fillSquare, FULL_DECK, newDuel, seek, SQUARES, turnCard, type Duel, type Player } from '../logic/duel';
import { TEXTS } from '../texts';
import { NumberMap, onPress } from './NumberMap';

/** After the roles swap, a finger that was still filling squares must not hit a number. */
const SWAP_MS = 600;
/** Cards cannot be turned faster than one can look at them. */
const CARD_MS = 220;

/** Both players at once, each on one half of the phone. The upper half is turned round for somebody sitting opposite. */
export function DuelGame({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  const [started, setStarted] = useState(false);
  const [game, setGame] = useKept(() => newDuel(first as Player, Math.random, config.rule === 'cards'), byWinner);
  const [turned, setTurned] = useState(true);
  const [wrong, setWrong] = useState<number | null>(null);
  const [swapping, setSwapping] = useState(false);
  const wrongDelay = useDelay();
  const swapDelay = useDelay();
  const over = game.winner !== null;
  const turnedAt = useRef(0);

  // both players tap at the same moment, so every tap starts from the newest state
  const now = useRef(game);
  const change = (next: Duel) => {
    if (next.winner !== null) playSound('win');
    now.current = next;
    setGame(next);
  };
  useEffect(() => {
    if (swapping) swapDelay.run(() => setSwapping(false), SWAP_MS);
  }, [swapping, swapDelay]);

  const onSquare = (square: number) => {
    const next = fillSquare(now.current, square);
    if (next === now.current) return;
    playSound('tap');
    change(next);
  };
  const onNumber = (n: number) => {
    if (swapping) return;
    const next = seek(now.current, n);
    if (next === now.current) return;
    if (next.seeker === now.current.seeker) {
      playSound('bad');
      vibrate([30, 60, 30]);
      setWrong(n);
      wrongDelay.run(() => setWrong(null), 400);
    } else {
      playSound('good');
      vibrate(30);
      setSwapping(true);
    }
    change(next);
  };
  const onCard = () => {
    if (swapping || gameNow() - turnedAt.current < CARD_MS) return;
    turnedAt.current = gameNow();
    const next = turnCard(now.current);
    if (next === now.current) return;
    if (next.seeker === now.current.seeker) playSound('paper');
    else {
      playSound('good');
      vibrate(30);
      setSwapping(true);
    }
    change(next);
  };
  const half = (player: Player) => (
    <Half
      player={player}
      game={game}
      name={names[player]}
      wrong={wrong}
      swapping={swapping}
      waiting={!started}
      onSquare={onSquare}
      onNumber={onNumber}
      onCard={onCard}
    />
  );

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className="hunt-duel">
        <div className={`hunt-half ${turned ? 'hunt-turned' : ''}`}>{half(1)}</div>
        <div className="hunt-middle">
          {over ? (
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          ) : started ? (
            <span className="h-px flex-1 bg-line" />
          ) : (
            <>
              <button
                onClick={() => setStarted(true)}
                className="flex-1 rounded-full bg-ink px-5 py-2.5 font-extrabold text-paper sideways:py-2"
              >
                {s.go}
              </button>
              <button
                onClick={() => setTurned(!turned)}
                aria-pressed={turned}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 sideways:hidden"
                aria-label={s.turnHalf}
                title={s.turnHalf}
              >
                <RotateCw className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <div className="hunt-half">{half(0)}</div>
      </div>
    </GameFrame>
  );
}

interface HalfProps {
  player: Player;
  game: Duel;
  name: string;
  wrong: number | null;
  swapping: boolean;
  /** Before the start only the task is shown, without the number. */
  waiting: boolean;
  onSquare: (square: number) => void;
  onNumber: (n: number) => void;
  onCard: () => void;
}

function Half({ player, game, name, wrong, swapping, waiting, onSquare, onNumber, onCard }: HalfProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const seeks = game.seeker === player;
  const mine = game.filled[player];
  const over = game.winner !== null;
  const cards = game.deck !== null;
  return (
    <section className="hunt-player" style={{ '--mine': PLAYER_COLORS[player] } as React.CSSProperties}>
      <header className="flex items-center gap-2">
        <span
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white"
          style={{ background: PLAYER_COLORS[player] }}
        >
          {num(player + 1)}
        </span>
        <p className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm font-bold text-dim">{name}</span>
          <span className="block truncate font-display text-lg font-bold">
            {over
              ? game.winner === player
                ? s.youWin
                : s.youLose
              : waiting
                ? seeks
                  ? cards
                    ? s.willTurn
                    : s.willSeek
                  : s.willFill
                : seeks
                  ? cards
                    ? s.turnUntil
                    : s.seek
                  : s.fill}
          </span>
        </p>
        {seeks && !waiting && !over && <span className="hunt-target">{num(game.target)}</span>}
        <span
          className="shrink-0 text-sm font-extrabold tabular-nums"
          aria-label={fill(s.squaresN, { n: mine.length, all: SQUARES })}
        >
          {num(mine.length)}/{num(SQUARES)}
        </span>
      </header>
      {waiting ? (
        <p className="grid min-h-0 flex-1 place-content-center rounded-2xl bg-table p-3 text-center font-semibold sideways:text-sm">
          {seeks ? (cards ? s.howTurn : s.howSeek) : cards ? s.howFillCards : s.howFill}
        </p>
      ) : seeks && !over ? (
        <div className={`hunt-table ${swapping ? 'opacity-60' : ''}`}>
          {cards ? (
            <button className="hunt-deck" aria-label={s.turnCard} {...onPress(onCard)}>
              <NumberCard value={null} className="hunt-card" />
              {/* after the swap the last card still belongs to the other player */}
              <NumberCard
                value={swapping || game.deck!.length === FULL_DECK ? null : game.card}
                color={PLAYER_COLORS[player]}
                className="hunt-card"
              />
            </button>
          ) : (
            <NumberMap map={game.map} found={game.found} wrong={wrong} onNumber={onNumber} />
          )}
        </div>
      ) : (
        <div className="hunt-table">
          <div className="hunt-squares">
            {Array.from({ length: SQUARES }, (_, square) => {
              const lit = !over && !seeks && square === game.lit;
              return (
                <button
                  key={square}
                  tabIndex={lit ? 0 : -1}
                  aria-label={fill(lit ? s.litSquare : mine.includes(square) ? s.filledSquare : s.square, {
                    n: square + 1,
                  })}
                  className={`hunt-square ${mine.includes(square) ? 'hunt-square-full' : ''} ${lit ? 'hunt-square-lit' : ''}`}
                  {...onPress(() => onSquare(square))}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
