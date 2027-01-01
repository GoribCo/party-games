import { useState } from 'react';
import { Dices, Layers2 } from 'lucide-react';
import { BOARD_SCREEN_NARROW, Message } from '@/games/shared/board/BoardParts';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { byWinner, useKept } from '@/games/shared/flow/useKept';
import { isOff, newGame, nextRow, pairsOf, push, RULES, type GameConfig, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import '../push.css';
import { Rows } from './Rows';

const ROLL_MS = 800;
const CARD_MS = 350;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [game, setGame] = useKept(() => newGame(config.rule, first as Player), byWinner);
  /** The number that is on its way, while the die rolls or the card turns. */
  const [coming, setComing] = useState<number | null>(null);
  const { run } = useDelay();
  const { s, fill, num } = useGameTexts(TEXTS);
  const { last, winner } = game;
  const { goal } = RULES[game.rule];
  const over = winner !== null;
  const dice = game.rule === 'dice';

  const roll = () => {
    const row = nextRow(game);
    setComing(row);
    playSound(dice ? 'roll' : 'paper');
    run(
      () => {
        const next = push(game, row);
        playSound(next.winner !== null ? 'win' : next.last?.moved ? 'bump' : 'bad');
        if (next.last?.moved) vibrate(25);
        setGame(next);
        setComing(null);
      },
      dice ? ROLL_MS : CARD_MS
    );
  };

  const news = over
    ? fill(s.wonBy, { n: goal })
    : last === null
      ? fill(dice ? s.startDice : s.startCards, { n: goal })
      : fill(!last.moved ? s.gone : isOff(game, last.row) ? s.off : s.pushed, {
          n: last.row + 1,
          name: names[last.player],
        });

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN_NARROW}>
        <PlayerList
          names={names}
          active={over ? winner : game.turn}
          value={(p) => `${num(pairsOf(game, p as Player))}/${num(goal)}`}
          valueLabel={(p) => fill(s.pairsN, { n: pairsOf(game, p as Player), total: goal })}
        />
        <Message
          title={over ? fill(s.wins, { name: names[winner] }) : fill(s.turn, { name: names[game.turn] })}
          warn={!over && last?.moved === false}
        >
          {news}
        </Message>
        <Rows game={game} names={names} />
        {over ? (
          <div className="grid min-h-20 w-full max-w-md place-items-center justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          <div className="flex min-h-20 w-full max-w-md items-center gap-4 justify-self-center">
            {dice ? (
              <DiceRollAnimation rolling={coming !== null} value={(last ? last.row + 1 : 1) as DiceFace} size={64} />
            ) : (
              <NumberCard value={coming === null && last ? last.row + 1 : null} />
            )}
            <button
              disabled={coming !== null}
              onClick={roll}
              className="flex min-w-0 flex-1 flex-col items-center rounded-2xl px-4 py-2.5 text-lg leading-tight font-extrabold text-white transition active:scale-95 disabled:opacity-60"
              style={{ background: PLAYER_COLORS[game.turn] }}
            >
              <span className="flex items-center gap-2">
                {dice ? (
                  <Dices className="h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}{' '}
                {dice ? s.roll : s.draw}
              </span>
              <span className="text-sm font-bold">{fill(s.left, { n: game.pushes })}</span>
            </button>
          </div>
        )}
      </div>
    </GameFrame>
  );
}
