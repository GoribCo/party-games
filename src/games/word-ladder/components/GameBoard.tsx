import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { climb, hintFor, ladderOf, newGame, stepsLeft, type GameConfig } from '../logic/engine';
import { netOf } from '../logic/net';
import { TEXTS } from '../texts';
import { LadderBoard } from './LadderBoard';
import '../word-ladder.css';

/** In a race the new word is seen for a moment before the next ladder comes. */
const SEE_MS = 900;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, lang, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config, names.length, lang, first), byWinners);
  const [hint, setHint] = useState<{ turn: number; place: number } | null>(null);
  const race = game.rule === 'race';
  const seen = useLag(game.turns, race ? SEE_MS : 0);
  const waiting = race && seen !== game.turns;
  const player = waiting ? (game.turn + game.players - 1) % game.players : game.turn;
  // at the end of a race, the ladder of whoever won
  const ladder = ladderOf(game, game.over ? game.winners[0] : player);
  const { words } = netOf(game.lang);
  const taken = (p: number) =>
    Math.floor((game.turns + game.players - 1 - ((p - first + game.players) % game.players)) / game.players);
  const reached = game.over && stepsLeft(game, ladder) === 0;

  const step = (word: number) => {
    const next = climb(game, word);
    if (next === game) return;
    playSound(next.over ? 'win' : 'tap');
    vibrate(20);
    setGame(next);
  };

  return (
    <BoardLayout
      names={names}
      active={game.over ? (race && game.winners.length === 1 ? game.winners[0] : null) : player}
      value={(p) => num(race ? stepsLeft(game, game.ladders[p]) : taken(p))}
      valueLabel={(p) => (race ? count(s.toGo, stepsLeft(game, game.ladders[p])) : count(s.stepsN, taken(p)))}
      title={
        game.over
          ? race
            ? winTitle(game.winners.map((p) => names[p]))
            : s.done
          : fill(s.turn, { name: names[player] })
      }
      news={
        game.over
          ? race && !reached
            ? s.closest
            : fill(s.result, { n: ladder.way.length - 1, best: game.steps })
          : race
            ? count(s.toGo, stepsLeft(game, ladder))
            : game.turns === 0
              ? s.how
              : fill(s.goTo, { word: words[ladder.goal] })
      }
      over={game.over}
      action={
        race ? (
          <p className="text-center font-bold text-dim">{s.how}</p>
        ) : (
          <Button onClick={() => setHint({ turn: game.turns, place: hintFor(game) })} tone="outline" size="small">
            <Lightbulb className="h-5 w-5" aria-hidden="true" /> {s.hint}
          </Button>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <LadderBoard
        key={`${player}-${ladder.way.length}`}
        lang={game.lang}
        ladder={ladder}
        hint={hint?.turn === game.turns ? hint.place : null}
        onStep={waiting || game.over ? undefined : step}
      />
    </BoardLayout>
  );
}
