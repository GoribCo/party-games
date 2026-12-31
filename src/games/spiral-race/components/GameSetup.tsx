import { useState } from 'react';
import { Route } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { MAX_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup({ initial, onCancel, onStart }: SetupProps<GameConfig>) {
  const { s, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [length, setLength] = useState(initial.length);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ length, names: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames count={count} min={2} max={MAX_PLAYERS} onCount={setCount} names={names} onNames={setNames} unnamed={(i) => playerName('', i)} color={(i) => PLAYER_COLORS[i]} />
      <SetupSection icon={<Route className="h-4 w-4" />} title={s.board}>
        <RulePicker label={s.board} value={length} options={s.boards} onChange={setLength} />
      </SetupSection>
    </SetupScreen>
  );
}
