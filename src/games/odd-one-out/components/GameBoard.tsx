import { useState } from 'react';
import { ArrowRight, EyeOff, MessageCircle, Pointer } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultScreen } from '@/games/shared/results/ResultScreen';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { wordAt } from '@/games/shared/logic/words';
import { Button } from '@/games/shared/ui/Button';
import { highest, useKept } from '@/games/shared/flow/useKept';
import {
  accuse,
  guessWord,
  looked,
  lookerOf,
  newGame,
  nextRound,
  oddWon,
  wordOf,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../odd-one-out.css';

export function GameBoard({ config, names, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, lang, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule, config.rounds, names.length),
    (g) => (g.phase === 'over' ? highest(g.scores) : null)
  );
  /** The person whose turn it is to look has the phone. */
  const [here, setHere] = useState(false);
  const [pointing, setPointing] = useState(false);
  const { phase, round, scores } = game;
  const { odd, first } = round;
  const kind = s.kinds[round.kind];
  const grid = `odd-grid ${names.length > 6 ? 'odd-many' : ''}`;

  const show = (next: Game) => {
    setHere(false);
    setPointing(false);
    playSound(next.phase === 'over' ? 'win' : next.phase === 'shown' ? (oddWon(next) ? 'bad' : 'good') : 'tap');
    if (next.phase === 'shown') vibrate(40);
    setGame(next);
  };

  if (phase === 'over') {
    const most = Math.max(...scores);
    const order = scores.map((_, p) => p).sort((a, b) => scores[b] - scores[a]);
    return (
      <GameFrame onQuit={onQuit}>
        <ResultScreen
          title={winTitle(order.filter((p) => scores[p] === most).map((p) => names[p]))}
          note={s.most}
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

  if (phase === 'look') {
    const looker = lookerOf(game);
    const word = wordOf(game, looker);
    return (
      <GameFrame onQuit={onQuit}>
        <div className="h-(--screen)">
          {here ? (
            <div className="odd-look" style={{ '--player': PLAYER_COLORS[looker] } as React.CSSProperties}>
              <Message title={names[looker]}>{word === null ? s.bluff : s.remember}</Message>
              <div className="odd-card">
                <small>{word === null ? s.kindLabel : s.yourWord}</small>
                <strong>{word === null ? kind : wordAt(word, lang)}</strong>
                <span>{word === null ? s.youAreOdd : fill(s.kind, { kind })}</span>
              </div>
              <Button onClick={() => show(looked(game))} wide>
                <EyeOff className="h-5 w-5" aria-hidden="true" /> {s.hide}
              </Button>
            </div>
          ) : (
            <PassPhone
              key={looker}
              name={names[looker]}
              color={PLAYER_COLORS[looker]}
              onReady={() => {
                playSound('paper');
                setHere(true);
              }}
            >
              {fill(s.roundOf, { n: game.played + 1, all: game.rounds })} · {s.lookAlone}
            </PassPhone>
          )}
        </div>
      </GameFrame>
    );
  }

  const found = game.accused === odd;
  const title =
    phase === 'talk'
      ? pointing
        ? s.who
        : fill(s.starts, { name: names[first] })
      : phase === 'guess'
        ? fill(s.found, { name: names[odd] })
        : fill(!found ? s.escaped : game.guess === round.word ? s.guessed : s.found, { name: names[odd] });
  const news =
    phase === 'talk'
      ? pointing
        ? s.mostFingers
        : s.hints
      : phase === 'guess'
        ? fill(s.chooseWord, { name: names[odd] })
        : !found
          ? s.escapedText
          : game.guess === round.word
            ? s.guessedText
            : s.othersWin;

  return (
    <BoardLayout
      names={names}
      active={phase === 'talk' ? (pointing ? null : first) : odd}
      value={(p) => num(scores[p])}
      valueLabel={(p) => count(s.pointsN, scores[p])}
      title={title}
      news={news}
      over={false}
      action={
        phase === 'talk' ? (
          <Button
            onClick={() => {
              playSound('tap');
              setPointing(!pointing);
            }}
            wide
          >
            {pointing ? (
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Pointer className="h-5 w-5" aria-hidden="true" />
            )}{' '}
            {pointing ? s.talkMore : s.point}
          </Button>
        ) : phase === 'shown' ? (
          <Button onClick={() => show(nextRound(game))} wide>
            {game.played === game.rounds ? s.seeResult : s.nextRound}{' '}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : null
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table odd-table">
        {phase === 'talk' && !pointing && (
          <>
            <p className="odd-kind">{fill(s.kind, { kind })}</p>
            {/* the order to speak in */}
            <ol className={grid}>
              {names.map((_, i) => {
                const p = (first + i) % names.length;
                return (
                  <li key={p} className="odd-person" style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}>
                    <b>{num(i + 1)}</b> <span>{names[p]}</span>
                  </li>
                );
              })}
            </ol>
          </>
        )}
        {phase === 'talk' && pointing && (
          <div className={grid}>
            {names.map((name, p) => (
              <button
                key={p}
                onClick={() => show(accuse(game, p))}
                className="odd-person odd-tap"
                aria-label={fill(s.accuse, { name })}
                style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
              >
                <b>?</b> <span>{name}</span>
              </button>
            ))}
          </div>
        )}
        {phase === 'guess' && (
          <div className="odd-grid">
            {round.choices.map((word) => (
              <button key={word} onClick={() => show(guessWord(game, word))} className="odd-word">
                {wordAt(word, lang)}
              </button>
            ))}
          </div>
        )}
        {phase === 'shown' && (
          <div className="odd-shown">
            <p className="odd-card">
              <small>{s.theWord}</small>
              <strong>{wordAt(round.word, lang)}</strong>
            </p>
            {game.rule === 'other' && (
              <p className="odd-card" style={{ '--player': PLAYER_COLORS[odd] } as React.CSSProperties}>
                <small>{fill(s.oddWord, { name: names[odd] })}</small>
                <strong>{wordAt(round.decoy, lang)}</strong>
              </p>
            )}
          </div>
        )}
      </div>
    </BoardLayout>
  );
}
