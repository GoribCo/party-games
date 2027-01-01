import { useState } from 'react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { Confetti } from '@/games/shared/results/Confetti';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useSideways } from '@/games/shared/board/useSideways';
import { useGameTexts } from '@/games/shared/texts';
import { oneOrNobody, useKept } from '@/games/shared/flow/useKept';
import { dropInk, menLeft, newGame, winner, type GameConfig, type Place, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import { Half } from './Half';

/** The same as the animation in the styles. */
const FOLD_MS = 1500;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const sideways = useSideways();
  const [game, setGame] = useKept(
    () => newGame(config, first as Player),
    (g) => (g.over ? oneOrNobody(winner(g)) : null)
  );
  // the new drop, from when it lands until the sheet is open again
  const [wet, setWet] = useState<Place | null>(null);
  const { run } = useDelay();
  const { last, over, turn } = game;
  const won = winner(game);

  const drop = (place: Place) => {
    playSound('tap');
    setWet(place);
    run(() => {
      const next = dropInk(game, place);
      const hit = next.last!;
      playSound(next.over ? 'win' : hit.hits > 0 ? 'good' : 'bad');
      if (hit.hits + hit.own > 0) vibrate(40);
      setWet(null);
      setGame(next);
    }, FOLD_MS);
  };

  const news = wet
    ? s.folding
    : !last
      ? s.start
      : last.own > 0
        ? fill(s.ownHit, { name: names[last.player] })
        : last.hits > 0
          ? fill(s.hit, { name: names[last.player] })
          : fill(s.miss, { name: names[last.player] });

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={over ? won : turn}
          value={(p) => num(menLeft(game, p as Player))}
          valueLabel={(p) => count(s.menLeft, menLeft(game, p as Player))}
        />
        <Message
          title={over ? (won === null ? s.itsDraw : winTitle([names[won]])) : fill(s.turn, { name: names[turn] })}
          warn={!wet && !!last && last.own > 0}
        >
          {news}
        </Message>
        <div className={`${BOARD_AREA} ink-room`}>
          <div className="ink-sheet">
            {(sideways ? [0, 1] : [1, 0]).map((p) => (
              <Half
                key={p}
                game={game}
                player={p as Player}
                sideways={sideways}
                wet={turn === p ? wet : null}
                folding={turn === p && wet !== null}
                onDrop={!over && !wet && turn === p ? drop : null}
              />
            ))}
          </div>
        </div>
        <div className="grid min-h-14 w-full place-items-center">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : (
            <p className="text-center text-sm font-semibold text-dim">{s.tap}</p>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
