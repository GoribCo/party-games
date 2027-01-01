import { useState } from 'react';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultScreen } from '@/games/shared/results/ResultScreen';
import { playSound } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { newPieces, winnersOf, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { SortRun } from './SortRun';
import '../left-or-right.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  // the same row for everybody
  const [pieces] = useState(() => newPieces(config.rule, config.size));
  const [results, setResults] = useState<{ player: number; time: number; mistakes: number }[]>([]);
  const [running, setRunning] = useState(false);
  const player = (first + results.length) % names.length;
  const over = results.length === names.length;
  const seconds = (time: number) => fill(s.seconds, { n: num(time / 10) });

  if (over) {
    const best = winnersOf(results.map((r) => r.time)).map((i) => results[i].player);
    const rows = results
      .toSorted((a, b) => a.time - b.time)
      .map((r) => ({
        player: r.player,
        won: best.includes(r.player),
        text: `${seconds(r.time)} · ${count(s.mistakes, r.mistakes)}`,
      }));
    return (
      <GameFrame over onQuit={onQuit}>
        <ResultScreen
          title={names.length === 1 ? s.finished : winTitle(best.map((p) => names[p]))}
          note={names.length === 1 ? fill(s.yourTime, { n: num(results[0].time / 10) }) : s.fastest}
          rows={rows}
          names={names}
          onAgain={onAgain}
          onHome={onHome}
        />
      </GameFrame>
    );
  }
  return (
    <GameFrame over={false} onQuit={onQuit}>
      {running ? (
        <SortRun
          key={player}
          name={names[player]}
          pieces={pieces}
          onDone={(time, mistakes) => {
            playSound(results.length + 1 === names.length ? 'win' : 'good');
            setResults([...results, { player, time, mistakes }]);
            setRunning(false);
          }}
        />
      ) : (
        <div className="h-(--screen)">
          <PassPhone name={names[player]} color={PLAYER_COLORS[player]} onReady={() => setRunning(true)}>
            {config.rule === 'switch' ? s.readySwitch : s.ready}
          </PassPhone>
        </div>
      )}
    </GameFrame>
  );
}
