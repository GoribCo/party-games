import { useEffect, useState } from 'react';
import { Dices } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { Confetti } from '@/games/shared/results/Confetti';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { rollDice, type DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { BOARDS, newGame, roll, type GameConfig, type Move, type SpiralRoad } from '../logic/engine';
import { TEXTS } from '../texts';
import { KeyBoard } from './KeyBoard';
import { SpiralBoard } from './SpiralBoard';

const ROLL_MS = 700;
const STEP_MS = 190;
/** A moment on the field before the jump. */
const JUMP_MS = 550;

/** The fields a piece shows itself on, one after the other. */
const wayOf = ({ from, landed, to }: Move) => [
  ...Array.from({ length: landed - from }, (_, i) => from + 1 + i),
  ...(to === landed ? [] : [to]),
];

export function SpiralGame({
  road,
  names,
  first,
  onAgain,
  onHome,
  onQuit,
}: PlayProps<GameConfig> & { road: SpiralRoad }) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(road, names.length, first), byWinners);
  const [die, setDie] = useState<DiceFace>(6);
  const [rolling, setRolling] = useState(false);
  // how far the last move is drawn; null when the piece has arrived
  const [step, setStep] = useState<number | null>(null);
  const { run } = useDelay();
  const { last, places } = game;
  const { goal } = BOARDS[road];
  const moving = step !== null;
  const over = game.winners.length > 0 && !moving;
  const way = last ? wayOf(last) : [];
  const jumps = last !== null && last.to !== last.landed;

  useEffect(() => {
    if (step === null) return;
    const jumpNext = jumps && step === way.length - 2;
    const id = window.setTimeout(
      () => {
        if (step < way.length - 1) {
          const jumping = jumps && step === way.length - 2;
          playSound(jumping ? (last!.to > last!.landed ? 'good' : 'bad') : 'tap');
          if (jumping) vibrate(40);
          return setStep(step + 1);
        }
        if (game.winners.length > 0) playSound('win');
        setStep(null);
      },
      jumpNext ? JUMP_MS : STEP_MS
    );
    return () => window.clearTimeout(id);
    // `way` and `jumps` belong to the same game as `step`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const throwDie = () => {
    const value = rollDice();
    playSound('roll');
    setDie(value);
    setRolling(true);
    run(() => {
      setRolling(false);
      setGame(roll(game, value));
      setStep(0);
    }, ROLL_MS);
  };

  const active = moving ? last!.player : game.turn;
  const shown = moving ? places.with(last!.player, way[step]) : places;
  const name = last ? names[last.player] : '';
  // on these two the fields have no numbers of their own, so what is left says more
  const countDown = road === 'numbers' || road === 'key';
  const toGo = road === 'key' ? s.partsLeft : s.fieldsLeft;
  const news = !last
    ? s.starts[road]
    : moving || rolling
      ? s.runs
      : over
        ? s.reached
        : last.to === goal
          ? fill(s.lastRolls, { name })
          : countDown
            ? `${name}: ${count(toGo, goal - last.to)}`
            : !jumps
              ? fill(s.nowOn, { name, n: last.to })
              : last.to === 0
                ? fill(s.toStart, { name })
                : count(last.to > last.landed ? s.forward : s.back, Math.abs(last.to - last.landed), { name });

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={over ? (game.winners.length === 1 ? game.winners[0] : null) : active}
          value={(p) => (shown[p] === goal ? '★' : num(countDown ? goal - shown[p] : shown[p]))}
          valueLabel={(p) =>
            shown[p] === goal ? s.reached : countDown ? count(toGo, goal - shown[p]) : fill(s.field, { n: shown[p] })
          }
        />
        <Message title={over ? winTitle(game.winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}>
          {news}
        </Message>
        <div className={BOARD_AREA}>
          {road === 'key' ? (
            <KeyBoard done={shown} active={over ? null : active} />
          ) : (
            <SpiralBoard road={road} numbers={game.numbers} places={shown} active={over ? null : active} />
          )}
        </div>
        <div className="grid min-h-14 w-full place-items-center">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : (
            <div className="flex w-full max-w-md items-center gap-3">
              <DiceRollAnimation rolling={rolling} value={die} size={48} />
              <Button onClick={throwDie} disabled={rolling || moving} wide>
                <Dices className="h-5 w-5" aria-hidden="true" /> {s.roll}
              </Button>
            </div>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
