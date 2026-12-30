import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import type { GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, playerName } = useGameTexts(TEXTS);
  const [names, setNames] = useNames(initial.names);
  const [rule, setRule] = useState(initial.rule);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, names: names.slice(0, 2).map((n) => n.trim()) })}>
      <PlayerNames count={2} min={2} max={2} onCount={() => {}} names={names} onNames={setNames} unnamed={(i) => playerName('', i)} color={(i) => PLAYER_COLORS[i]} note={s.sides} />
      <SetupSection icon={<MoveHorizontal className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
    </SetupScreen>
  );
}
