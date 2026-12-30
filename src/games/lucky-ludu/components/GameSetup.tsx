import { useState } from 'react';
import { Dices, Layers } from 'lucide-react';
import { Stepper } from '../../shared/SetupControls';
import { PlayerNames, RulePicker, SetupScreen, SetupSection } from '../../shared/SetupScreen';
import { useNames } from '../../shared/names';
import { useGameTexts } from '../../shared/texts';
import type { GameConfig } from '../logic/types';
import { usesCards } from '../logic/engine';
import { MAX_PLAYERS, MAX_FOLDS, MIN_PLAYERS, MIN_FOLDS, playerColor } from '../logic/constants';
import { TEXTS } from '../texts';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, fill, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.playerCount);
  const [foldCount, setFoldCount] = useState(initial.foldCount);
  const [rule, setRule] = useState(initial.rule);
  const [names, setNames] = useNames(initial.playerNames);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, foldCount, playerCount: count, playerNames: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames
        count={count}
        min={MIN_PLAYERS}
        max={MAX_PLAYERS}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        colorClass={(i) => playerColor(i).bg}
      />
      <SetupSection icon={<Dices className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      {!usesCards(rule) && <SetupSection
        icon={<Layers className="h-4 w-4" />}
        title={s.rows}
        side={<Stepper value={foldCount} min={MIN_FOLDS} max={MAX_FOLDS} onDec={() => setFoldCount((n) => n - 1)} onInc={() => setFoldCount((n) => n + 1)} />}
      >
        <p className="mt-2 text-sm font-semibold text-dim">{fill(s.rowsText, { n: foldCount * 6 })}</p>
      </SetupSection>}
    </SetupScreen>
  );
}
