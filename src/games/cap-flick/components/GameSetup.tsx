import { useState } from 'react';
import { Shapes, Target } from 'lucide-react';
import { Stepper } from '../../shared/SetupControls';
import { PlayerNames, RulePicker, SetupScreen, SetupSection } from '../../shared/SetupScreen';
import { useNames } from '../../shared/names';
import { useGameTexts } from '../../shared/texts';
import type { GameConfig } from '../logic/types';
import { MAX_PLAYERS, MAX_TARGET, MIN_PLAYERS, MIN_TARGET, playerColor } from '../logic/constants';
import { TEXTS } from '../texts';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.playerNames.length);
  const [targetScore, setTargetScore] = useState(initial.targetScore);
  const [rule, setRule] = useState(initial.rule);
  const [names, setNames] = useNames(initial.playerNames);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, targetScore, playerNames: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames
        count={count}
        min={MIN_PLAYERS}
        max={MAX_PLAYERS}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => s.colorNames[i]}
        colorClass={(i) => playerColor(i).bg}
      />
      <SetupSection icon={<Shapes className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      <SetupSection
        icon={<Target className="h-4 w-4" />}
        title={s.circles}
        side={<Stepper value={targetScore} min={MIN_TARGET} max={MAX_TARGET} onDec={() => setTargetScore((n) => n - 1)} onInc={() => setTargetScore((n) => n + 1)} />}
      >
        {rule !== 'bump' && <p className="mt-2 text-sm font-semibold text-dim">{fill(s.circlesText, { n: targetScore })}</p>}
      </SetupSection>
    </SetupScreen>
  );
}
