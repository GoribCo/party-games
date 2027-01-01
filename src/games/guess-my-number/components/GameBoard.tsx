import { useState } from 'react';
import { Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import {
  chooseSecret,
  guess,
  hasFound,
  newGame,
  nextChooser,
  other,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../guess-my-number.css';
import { Guesses, Mark } from './Guesses';
import { NumberPad } from './NumberPad';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [game, setGame] = useKept(() => newGame(config, first as Player), byWinners);
  const over = game.winners.length > 0;
  const chooser = nextChooser(game);

  const hideSecret = (player: Player, number: string) => {
    playSound('paper');
    setGame(chooseSecret(game, player, number));
  };
  const tryNumber = (number: string) => {
    const next = guess(game, number);
    const last = next.guesses[game.turn].at(-1);
    playSound(next.winners.length > 0 ? 'win' : last && last.places + last.others > 0 ? 'good' : 'bad');
    vibrate(20);
    setGame(next);
  };

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      {/* one screen without scrolling; only a long list of guesses scrolls by itself */}
      <div className="mx-auto h-(--screen) max-w-3xl p-3 sm:p-4 sideways:max-w-none sideways:p-2">
        {chooser !== null ? (
          <Choosing
            key={chooser}
            digits={game.digits}
            name={names[chooser]}
            player={chooser}
            onDone={(number) => hideSecret(chooser, number)}
          />
        ) : (
          <Guessing game={game} names={names} onGuess={tryNumber} onAgain={onAgain} onHome={onHome} />
        )}
      </div>
    </GameFrame>
  );
}

/** One player, alone with the phone, chooses a secret number. */
function Choosing({
  digits,
  name,
  player,
  onDone,
}: {
  digits: number;
  name: string;
  player: Player;
  onDone: (number: string) => void;
}) {
  const { s, fill } = useGameTexts(TEXTS);
  const [here, setHere] = useState(false);
  if (!here) {
    return (
      <PassPhone name={name} color={PLAYER_COLORS[player]} onReady={() => setHere(true)}>
        {s.passText}
      </PassPhone>
    );
  }
  return (
    <div className="grid h-full content-center gap-6 sideways:gap-2">
      <Message title={fill(s.choose, { name })}>{fill(s.chooseText, { n: digits })}</Message>
      <NumberPad digits={digits} color={PLAYER_COLORS[player]} action={s.hide} onDone={onDone} />
    </div>
  );
}

interface GuessingProps {
  game: Game;
  names: string[];
  onGuess: (number: string) => void;
  onAgain: () => void;
  onHome: () => void;
}

/** Both watch, and guess in turn. */
function Guessing({ game, names, onGuess, onAgain, onHome }: GuessingProps) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const { winners, turn, guesses } = game;
  const over = winners.length > 0;
  const alone = names.length === 1;
  const lastTry = !over && !alone && hasFound(game, other(turn));
  const latest = guesses[alone ? 0 : other(turn)].at(-1);
  const show = (number: string | null) => [...(number ?? '')].map((d) => num(+d)).join('');
  const title = !over
    ? fill(s.turn, { name: names[turn] })
    : alone
      ? s.foundIt
      : winners.length === 2
        ? s.draw
        : fill(s.wins, { name: names[winners[0]] });
  const news = over
    ? alone
      ? `${fill(s.phoneHad, { number: show(game.targets[0]) })} ${count(s.tries, guesses[0].length)}`
      : names.map((name, p) => fill(s.had, { name, number: show(game.targets[1 - p]) })).join(' · ')
    : lastTry
      ? fill(s.lastTry, { name: names[other(turn)] })
      : latest
        ? `${show(latest.number)}: ${fill(s.result, { places: latest.places, others: latest.others })}`
        : fill(alone ? s.startAlone : s.start, { n: game.digits, name: names[other(turn)] ?? '' });

  return (
    <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-3 sideways:grid-cols-[minmax(0,1fr)_22rem] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-x-3 sideways:gap-y-1.5">
      <div className="sideways:col-start-2">
        <Message title={title} warn={lastTry}>
          {news}
        </Message>
      </div>
      <div
        className={`grid min-h-0 gap-2 sideways:col-start-1 sideways:row-span-3 sideways:row-start-1 ${alone ? '' : 'grid-cols-2'}`}
      >
        {names.map((name, p) => (
          <Guesses key={p} guesses={guesses[p]} color={PLAYER_COLORS[p]} title={name} />
        ))}
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 text-xs font-bold text-dim sideways:col-start-2 sideways:self-end">
        <span className="flex items-center gap-1.5">
          <Mark kind="place" /> {s.placeLegend}
        </span>
        <span className="flex items-center gap-1.5">
          <Mark kind="other" /> {s.otherLegend}
        </span>
      </p>
      <div className="sideways:col-start-2">
        {over ? (
          <ResultButtons onAgain={onAgain} onHome={onHome} />
        ) : (
          <NumberPad
            key={guesses.flat().length}
            digits={game.digits}
            color={PLAYER_COLORS[turn]}
            action={s.guess}
            onDone={onGuess}
          />
        )}
      </div>
    </div>
  );
}
