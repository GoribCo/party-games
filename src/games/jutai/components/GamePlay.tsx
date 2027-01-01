import { useCallback, useState } from 'react';
import { BarBack } from '@/games/shared/flow/BarBack';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import { ranking, type GameConfig, type Stats } from '../logic/engine';
import { loadBest, saveScore } from '../logic/storage';
import { TEXTS } from '../texts';
import { GameScreen } from './GameScreen';
import { Ranking } from './Ranking';
import { ResultScreen } from './ResultScreen';
import '../jutai.css';

/** Everyone plays the same round, one after the other, while the rest look on. */
export function GamePlay({ config, names, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill } = useGameTexts(TEXTS);
  const alone = names.length === 1;
  const [view, setView] = useState<'pass' | 'round' | 'results'>(alone ? 'round' : 'pass');
  const [results, setResults] = useKept(
    (): Stats[] => [],
    (all) => (all.length === names.length ? ranking(all).flatMap((r) => (r.place === 1 ? [r.player] : [])) : null)
  );
  const [isNew, setIsNew] = useState(false);
  const turn = results.length;

  const finish = useCallback(
    (stats: Stats) => {
      if (saveScore(config, stats.score)) setIsNew(true);
      setResults([...results, stats]);
      const over = results.length + 1 === config.names.length;
      if (over) playSound('win');
      setView(over ? 'results' : 'pass');
    },
    [config, results, setResults]
  );

  const leader = ranking(results)[0];
  return (
    <div className="jutai bg-paper text-ink">
      {view === 'pass' && (
        <div className="h-(--screen)">
          <BarBack playing onBack={onQuit} />
          <PassPhone key={turn} name={names[turn]} color={PLAYER_COLORS[turn]} onReady={() => setView('round')}>
            {leader && `${fill(s.leads, { name: names[leader.player], n: leader.stats.score })} `}
            {fill(s.ready, { n: config.seconds })}
          </PassPhone>
        </div>
      )}
      {view === 'round' && (
        <GameScreen
          key={turn}
          name={alone ? undefined : names[turn]}
          config={config}
          best={loadBest(config)}
          onFinish={finish}
          onQuit={onQuit}
        />
      )}
      {view === 'results' && <BarBack playing onBack={onHome} />}
      {view === 'results' &&
        (alone ? (
          <ResultScreen stats={results[0]} best={loadBest(config)} isNew={isNew} onAgain={onAgain} onHome={onHome} />
        ) : (
          <>
            <Confetti />
            <Ranking
              results={ranking(results)}
              names={names}
              trick={config.rule === 'trick'}
              onAgain={onAgain}
              onHome={onHome}
            />
          </>
        ))}
    </div>
  );
}
