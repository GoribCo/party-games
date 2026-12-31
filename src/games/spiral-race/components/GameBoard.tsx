import { useEffect, useState } from 'react';
import { Dices } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, MAIN_BUTTON, Message } from '../../shared/BoardParts';
import { Confetti } from '../../shared/Confetti';
import { DiceRollAnimation } from '../../shared/DiceRollAnimation';
import { GameFrame } from '../../shared/GameFrame';
import type { PlayProps } from '../../shared/GameFlow';
import { PlayerList } from '../../shared/PlayerList';
import { ResultButtons } from '../../shared/ResultButtons';
import { rollDice, type DiceFace } from '../../shared/rollDice';
import { playSound, vibrate } from '../../shared/sound';
import { useDelay } from '../../shared/useDelay';
import { useGameTexts } from '../../shared/texts';
import { BOARDS, newGame, roll, type GameConfig, type Move } from '../logic/engine';
import { TEXTS } from '../texts';
import { KeyBoard } from './KeyBoard';
import { SpiralBoard } from './SpiralBoard';

const ROLL_MS = 700;
const STEP_MS = 190;
/** A moment on the field before the jump. */
const JUMP_MS = 550;

/** The fields a piece shows itself on, one after the other. */
const wayOf = ({ from, landed, to }: Move) => [...Array.from({ length: landed - from }, (_, i) => from + 1 + i), ...(to === landed ? [] : [to])];

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useState(() => newGame(config.road, names.length, first));
  const [die, setDie] = useState<DiceFace>(6);
  const [rolling, setRolling] = useState(false);
  // how far the last move is drawn; null when the piece has arrived
  const [step, setStep] = useState<number | null>(null);
  const { run } = useDelay();
  const { last, places } = game;
  const { goal } = BOARDS[config.road];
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
      jumpNext ? JUMP_MS : STEP_MS,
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
  const countDown = config.road === 'numbers' || config.road === 'key';
  const toGo = config.road === 'key' ? s.partsLeft : s.fieldsLeft;
  const news = !last
    ? s.starts[config.road]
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
    <GameFrame over={over} onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={over ? (game.winners.length === 1 ? game.winners[0] : null) : active}
          value={(p) => (shown[p] === goal ? '★' : num(countDown ? goal - shown[p] : shown[p]))}
          valueLabel={(p) => (shown[p] === goal ? s.reached : countDown ? count(toGo, goal - shown[p]) : fill(s.field, { n: shown[p] }))}
        />
        <Message title={over ? winTitle(game.winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}>{news}</Message>
        <div className={BOARD_AREA}>
          {config.road === 'key' ? <KeyBoard done={shown} active={over ? null : active} /> : <SpiralBoard road={config.road} numbers={game.numbers} places={shown} active={over ? null : active} />}
        </div>
        <div className="grid min-h-14 w-full place-items-center">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : (
            <div className="flex w-full max-w-md items-center gap-3">
              <DiceRollAnimation rolling={rolling} value={die} size={48} />
              <button onClick={throwDie} disabled={rolling || moving} className={MAIN_BUTTON}>
                <Dices className="h-5 w-5" aria-hidden="true" /> {s.roll}
              </button>
            </div>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
