import { useState } from 'react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { Confetti } from '@/games/shared/results/Confetti';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { playSound, vibrate } from '@/games/shared/sound';
import type { Point } from '@/games/shared/logic/strokes';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { join, miss, newGame, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { DrawBoard } from './DrawBoard';

/** How long a line that touched something stays. */
const FAILED_MS = 1300;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config, names.length, first), byWinners);
  const [failed, setFailed] = useState<Point[] | null>(null);
  const { run } = useDelay();
  const { last, winners, turn, scores, out } = game;
  const over = winners.length > 0;
  const knockout = config.rule === 'last';

  const show = (next: Game, sound: 'good' | 'bad' | 'flick') => {
    playSound(next.winners.length > 0 ? 'win' : sound);
    setGame(next);
  };
  const touched = (points: Point[]) => {
    vibrate([40, 60, 40]);
    setFailed(points);
    run(() => setFailed(null), FAILED_MS);
    show(miss(game, 'touched'), 'bad');
  };

  const all = game.lines.length === config.pairs;
  const news = !last
    ? s.start
    : over && all
      ? s.allJoined
      : over && !knockout
        ? s.nobody
        : fill(
            last.did === 'joined'
              ? s.joined
              : last.did === 'touched'
                ? knockout
                  ? s.touchedOut
                  : s.touched
                : knockout
                  ? s.gaveUp
                  : s.skipped,
            { name: names[last.player] }
          );

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={over ? (winners.length === 1 ? winners[0] : null) : turn}
          value={(p) => (out[p] ? '✕' : num(scores[p]))}
          valueLabel={(p) => (out[p] ? s.out : count(s.pairsN, scores[p]))}
        />
        <Message
          title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
          warn={!over && last?.did === 'touched'}
        >
          {news}
        </Message>
        <div className={`${BOARD_AREA} grid place-items-center`} style={{ containerType: 'size' }}>
          <DrawBoard
            game={game}
            failed={failed}
            open={!over}
            onJoin={(from, points) => show(join(game, from, points), 'good')}
            onTouch={touched}
          />
        </div>
        <div className="grid min-h-14 w-full place-items-center">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : (
            <button
              onClick={() => show(miss(game, 'skipped'), 'flick')}
              className="rounded-full border border-ink/25 px-6 py-2.5 font-bold transition active:scale-95"
            >
              {knockout ? s.giveUp : s.skip}
            </button>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
