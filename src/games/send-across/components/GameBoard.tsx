import { useState } from 'react';
import { Dices } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { Confetti } from '@/games/shared/results/Confetti';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { rollDice, type DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinner, useKept } from '@/games/shared/flow/useKept';
import {
  canMove,
  choose,
  diceCount,
  MOST_ROLLS,
  newGame,
  roll,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';

const ROLL_MS = 750;
/** The discs are on their way for this long. */
const MOVE_MS = 700;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config, first as Player), byWinner);
  const [dice, setDice] = useState<DiceFace[]>(() => Array(diceCount(config.rule)).fill(6));
  const [busy, setBusy] = useState<'roll' | 'move' | null>(null);
  const { run } = useDelay();
  const { last, turn, winner } = game;
  const over = winner !== null;

  const show = (next: Game) => {
    setGame(next);
    if (next.dice) return setBusy(null);
    const { moved } = next.last!;
    playSound(next.winner !== null ? 'win' : moved ? 'card' : 'bad');
    if (moved) vibrate(30);
    setBusy('move');
    run(() => setBusy(null), MOVE_MS);
  };
  const throwDice = () => {
    const thrown = dice.map(rollDice);
    playSound('roll');
    setDice(thrown);
    setBusy('roll');
    run(() => show(roll(game, thrown)), ROLL_MS);
  };

  const news = game.dice
    ? s.choose
    : !last
      ? s.start
      : over && last.moved !== 0 && game.sides[winner].length === 0
        ? s.empty
        : over
          ? s.fewer
          : last.moved
            ? count(s.moved, last.moved, { name: names[last.player] })
            : fill(s.tooMany, { name: names[last.player] });
  const left = Math.ceil((2 * MOST_ROLLS - game.rolls) / 2);

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={over ? winner : turn}
          value={(p) => num(game.sides[p].length)}
          valueLabel={(p) => count(s.discsN, game.sides[p].length)}
        />
        <Message title={over ? winTitle([names[winner]]) : fill(s.turn, { name: names[turn] })}>{news}</Message>
        <div className={`${BOARD_AREA} side-room`}>
          <div className="side-board">
            {[1, 0].map((p) => (
              <div
                key={p}
                className={`side-half ${!over && turn === p ? 'side-turn' : ''}`}
                style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
                role="img"
                aria-label={`${names[p]}: ${count(s.discsN, game.sides[p].length)}`}
              />
            ))}
            <div className="side-dice">
              {dice.map((value, i) =>
                game.dice ? (
                  <button
                    key={i}
                    disabled={!canMove(game, value)}
                    onClick={() => show(choose(game, value))}
                    aria-label={count(s.take, value)}
                    className="side-die disabled:opacity-35"
                  >
                    <DiceRollAnimation rolling={false} value={value} size={46} />
                  </button>
                ) : (
                  <span key={i}>
                    <DiceRollAnimation rolling={busy === 'roll'} value={value} size={46} />
                  </span>
                )
              )}
            </div>
            {game.sides.flatMap((side, p) =>
              side.map((disc, i) => (
                <span
                  key={disc}
                  aria-hidden="true"
                  className={`side-disc ${p === 0 ? 'side-near' : ''}`}
                  style={
                    {
                      '--col': i % 6,
                      '--row': Math.floor(i / 6),
                      '--player': PLAYER_COLORS[p],
                      transitionDelay: `${(i % 6) * 40}ms`,
                    } as React.CSSProperties
                  }
                />
              ))
            )}
          </div>
        </div>
        <div className="grid min-h-14 w-full place-items-center">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : (
            <Button onClick={throwDice} disabled={busy !== null || game.dice !== null} wide>
              <Dices className="h-5 w-5" aria-hidden="true" /> {s.roll}
              <span className="text-sm font-bold opacity-75">{count(s.rollsLeft, left)}</span>
            </Button>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
