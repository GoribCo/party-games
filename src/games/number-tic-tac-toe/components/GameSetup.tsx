import { useState } from 'react';
import { Grid3x3, Layers2 } from 'lucide-react';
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
  const [board, setBoard] = useState(initial.board);
  const [choice, setChoice] = useState(initial.choice);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ board, choice, names: names.slice(0, 2).map((n) => n.trim()) })}>
      <PlayerNames count={2} min={2} max={2} onCount={() => {}} names={names} onNames={setNames} unnamed={(i) => playerName('', i)} color={(i) => PLAYER_COLORS[i]} />
      <SetupSection icon={<Grid3x3 className="h-4 w-4" />} title={s.board}>
        <RulePicker label={s.board} value={board} options={s.boards} onChange={setBoard} />
      </SetupSection>
      <SetupSection icon={<Layers2 className="h-4 w-4" />} title={s.cards}>
        <RulePicker label={s.cards} value={choice === 1 ? 'one' : 'two'} options={s.choices} onChange={(key) => setChoice(key === 'one' ? 1 : 2)} />
      </SetupSection>
    </SetupScreen>
  );
}
