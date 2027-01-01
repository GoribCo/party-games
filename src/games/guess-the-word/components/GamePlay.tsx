import { useState } from 'react';
import { ArrowRight, Dices, Lightbulb } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultScreen } from '@/games/shared/results/ResultScreen';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { highest, useKept } from '@/games/shared/flow/useKept';
import {
  canHint,
  choose,
  chooserOf,
  goodWords,
  guess,
  hint,
  newGame,
  next,
  TRIES,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { hasSigns, MAX_LETTERS, minLetters, readWord, sameKey } from '../logic/letters';
import { TEXTS } from '../texts';
import { Legend, Rows } from './Rows';
import { WordField } from './WordField';

export function GamePlay({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, lang, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config, lang, names.length, first),
    (g) => (g.phase === 'over' ? highest(g.scores) : null)
  );
  // whoever has to choose or to guess has the phone
  const [here, setHere] = useState(names.length === 1);
  const [text, setText] = useState('');
  const [wrong, setWrong] = useState(false);
  const { phase, turn, secret, rows, scores } = game;

  const type = (value: string) => {
    setText(value);
    setWrong(false);
  };
  const show = (after: Game) => {
    setGame(after);
    type('');
  };
  const refuse = () => {
    vibrate(40);
    setWrong(true);
  };

  if (phase === 'over') {
    const most = Math.max(...scores);
    const order = scores.map((_, p) => p).sort((a, b) => scores[b] - scores[a]);
    return (
      <GameFrame onQuit={onQuit}>
        <ResultScreen
          title={
            names.length === 1 ? s.finished : winTitle(order.filter((p) => scores[p] === most).map((p) => names[p]))
          }
          note={s.pointsNote}
          names={names}
          rows={order.map((player) => ({
            player,
            won: scores[player] === most,
            text: count(s.pointsN, scores[player]),
          }))}
          onAgain={onAgain}
          onHome={onHome}
        />
      </GameFrame>
    );
  }

  const holder = phase === 'choose' ? chooserOf(game) : turn;
  if (!here)
    return (
      <GameFrame onQuit={onQuit}>
        <div className="h-(--screen)">
          <PassPhone
            key={`${phase}${turn}`}
            name={names[holder]}
            color={PLAYER_COLORS[holder]}
            onReady={() => setHere(true)}
          >
            {phase === 'choose'
              ? fill(s.willChoose, { name: names[turn] })
              : game.rule === 'friends'
                ? fill(s.chosen, { name: names[chooserOf(game)] })
                : s.phoneChose}
          </PassPhone>
        </div>
      </GameFrame>
    );

  const limits = { min: minLetters(game.lang), max: MAX_LETTERS };
  if (phase === 'choose') {
    const submit = () => {
      if (!readWord(text, game.lang)) return refuse();
      playSound('card');
      setHere(false);
      show(choose(game, text));
    };
    const suggest = () => {
      const words = goodWords(game.lang).filter((word) => word !== text);
      playSound('roll');
      type(words[Math.floor(Math.random() * words.length)]);
    };
    return (
      <GameFrame onQuit={onQuit}>
        <div className="mx-auto grid min-h-(--screen) max-w-md content-start gap-5 px-4 pt-8 sideways:gap-3 sideways:pt-3">
          <Message title={fill(s.chooseFor, { name: names[turn] })} warn={wrong}>
            {fill(wrong ? s.badWord : s.onlyYou, limits)}
          </Message>
          <WordField label={s.yourWord} button={s.ok} lang={game.lang} value={text} onChange={type} onSubmit={submit} />
          <Button onClick={suggest} tone="outline" size="small" className="justify-self-center">
            <Dices className="h-5 w-5" aria-hidden="true" /> {s.idea}
          </Button>
        </div>
      </GameFrame>
    );
  }

  const shown = phase === 'shown';
  const submit = () => {
    const after = guess(game, text);
    if (after === game) return refuse();
    playSound(after.solved ? 'win' : after.phase === 'shown' ? 'bad' : 'flick');
    show(after);
  };
  const inWord = new Set(secret.map((l) => sameKey(l, game.lang)));
  // letters that are not in the word at all, to save people from trying them again
  const gone = [
    ...new Set(
      rows.flatMap((row) => row.letters.filter((_, i) => row.marks[i] === 'absent').map((l) => sameKey(l, game.lang)))
    ),
  ].filter((l) => !inWord.has(l));
  const word = secret.join('');
  return (
    <GameFrame onQuit={onQuit}>
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={turn}
          value={(p) => num(scores[p])}
          valueLabel={(p) => count(s.pointsN, scores[p])}
        />
        <div className="grid grid-cols-1 content-start gap-2">
          <Message title={shown ? word : fill(s.turn, { name: names[turn] })} warn={wrong}>
            {shown
              ? game.solved
                ? count(s.solved, TRIES + 1 - rows.length)
                : s.notSolved
              : wrong
                ? fill(s.needLetters, { n: secret.length })
                : fill(s.tryOf, { n: rows.length + 1, all: TRIES, letters: secret.length })}
          </Message>
          {!shown && (
            <WordField
              label={s.yourGuess}
              button={s.ok}
              lang={game.lang}
              value={text}
              onChange={type}
              onSubmit={submit}
            />
          )}
        </div>
        <div className={BOARD_AREA}>
          <Rows rows={rows} length={secret.length} />
        </div>
        <div className="grid min-h-20 content-end justify-items-center gap-2 sideways:min-h-0">
          {shown ? (
            <Button
              onClick={() => {
                const after = next(game);
                if (after.phase === 'over') playSound('win');
                setHere(false);
                show(after);
              }}
              wide
            >
              {game.played + 1 === names.length ? s.seeResult : s.nextPlayer}{' '}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          ) : (
            <>
              {gone.length > 0 && (
                <p className="max-w-full truncate text-sm font-bold text-dim">
                  {fill(s.goneLetters, { letters: gone.join(' ') })}
                </p>
              )}
              <Legend
                marks={hasSigns(game.lang) ? ['right', 'near', 'other', 'absent'] : ['right', 'other', 'absent']}
              />
              <button
                onClick={() => {
                  playSound('paper');
                  setGame(hint(game));
                }}
                disabled={!canHint(game)}
                className="flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2 font-bold transition active:scale-95 disabled:opacity-40 sideways:py-1.5 sideways:text-sm"
              >
                <Lightbulb className="h-5 w-5" aria-hidden="true" /> {s.hint}
              </button>
            </>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
