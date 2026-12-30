import { useCallback, useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { PassPhone } from '../shared/PassPhone';
import { GameActions, QuitButton } from '../shared/GameActions';
import { playSound } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { GameScreen } from './components/GameScreen';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { Ranking } from './components/Ranking';
import { ResultScreen } from './components/ResultScreen';
import { PLAYER_COLORS } from '../shared/playerColors';
import { defaultConfig, ranking, type GameConfig, type Stats } from './logic/engine';
import { loadBest, saveScore } from './logic/storage';
import { TEXTS } from './texts';
import './jutai.css';

type View = 'home' | 'setup' | 'pass' | 'round' | 'results';

/** Everyone plays the same round, one after the other, while the rest look on. */
export default function Jutai() {
  const { s, fill, playerName } = useGameTexts(TEXTS);
  const [view, setView] = useState<View>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [results, setResults] = useState<Stats[]>([]);
  const [isNew, setIsNew] = useState(false);

  const names = config.playerNames.map(playerName);
  const alone = names.length === 1;
  const turn = results.length;

  const start = (cfg: GameConfig) => {
    setConfig(cfg);
    setResults([]);
    setIsNew(false);
    setView(cfg.playerNames.length === 1 ? 'round' : 'pass');
  };
  const finish = useCallback(
    (stats: Stats) => {
      if (saveScore(config, stats.score)) setIsNew(true);
      setResults([...results, stats]);
      const over = results.length + 1 === config.playerNames.length;
      if (over) playSound('win');
      setView(over ? 'results' : 'pass');
    },
    [config, results]
  );
  const toSetup = () => setView('setup');

  const leader = ranking(results)[0];
  return (
    <div className="jutai bg-paper text-ink">
      {view === 'home' && <HomeScreen onNewGame={toSetup} />}
      {view === 'setup' && <GameSetup initial={config} onCancel={() => setView('home')} onStart={start} />}
      {view === 'pass' && (
        <div className="h-(--screen)">
          <GameActions unsaved>
            <QuitButton onClick={toSetup} />
          </GameActions>
          <PassPhone key={turn} name={names[turn]} color={PLAYER_COLORS[turn]} onReady={() => setView('round')}>
            {leader && `${fill(s.leads, { name: names[leader.player], n: leader.stats.score })} `}
            {fill(s.ready, { n: config.seconds })}
          </PassPhone>
        </div>
      )}
      {view === 'round' && <GameScreen key={turn} name={alone ? undefined : names[turn]} config={config} best={loadBest(config)} onFinish={finish} onQuit={toSetup} />}
      {view === 'results' &&
        (alone ? (
          <ResultScreen stats={results[0]} best={loadBest(config)} isNew={isNew} onAgain={() => start(config)} onHome={() => setView('home')} />
        ) : (
          <>
            <Confetti />
            <Ranking results={ranking(results)} names={names} trick={config.rule === 'trick'} onAgain={() => start(config)} onHome={() => setView('home')} />
          </>
        ))}
    </div>
  );
}
