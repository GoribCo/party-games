import { useState } from 'react';
import { CircleDot, Dices } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { DISCS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup({ initial, onCancel, onStart }: SetupProps<GameConfig>) {
  const { s, num, playerName } = useGameTexts(TEXTS);
  const [names, setNames] = useNames(initial.names);
  const [rule, setRule] = useState(initial.rule);
  const [discs, setDiscs] = useState(initial.discs);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, discs, names: names.slice(0, 2).map((n) => n.trim()) })}>
      <PlayerNames count={2} min={2} max={2} onCount={() => {}} names={names} onNames={setNames} unnamed={(i) => playerName('', i)} color={(i) => PLAYER_COLORS[i]} />
      <SetupSection icon={<Dices className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      <SetupSection icon={<CircleDot className="h-4 w-4" />} title={s.discs}>
        <ValuePicker label={s.discs} value={discs} options={DISCS} show={num} onChange={setDiscs} />
      </SetupSection>
    </SetupScreen>
  );
}
