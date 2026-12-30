import { useState } from 'react';
import { Dices, IceCream } from 'lucide-react';
import { Stepper } from '../../shared/SetupControls';
import { PlayerNames, RulePicker, SetupScreen, SetupSection } from '../../shared/SetupScreen';
import { useNames } from '../../shared/names';
import { useGameTexts } from '../../shared/texts';
import type { GameConfig } from '../logic/types';
import { MAX_PLAYERS, MAX_STACK, MIN_PLAYERS, MIN_STACK, playerColor } from '../logic/constants';
import { TEXTS } from '../texts';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, fill, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.playerCount);
  const [stackSize, setStackSize] = useState(initial.stackSize);
  const [rule, setRule] = useState(initial.rule);
  const [names, setNames] = useNames(initial.playerNames);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, stackSize, playerCount: count, playerNames: names.slice(0, count).map((n) => n.trim()) })}>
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
      <SetupSection
        icon={<IceCream className="h-4 w-4" />}
        title={s.scoops}
        side={<Stepper value={stackSize} min={MIN_STACK} max={MAX_STACK} onDec={() => setStackSize((n) => n - 1)} onInc={() => setStackSize((n) => n + 1)} />}
      >
        <p className="mt-2 text-sm font-semibold text-dim">{fill(s.scoopsText, { n: stackSize })}</p>
      </SetupSection>
    </SetupScreen>
  );
}
