import { useState } from 'react';
import { Hash } from 'lucide-react';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, SetupScreen, SetupSection, ValuePicker } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { DIGIT_CHOICES, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, fill, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [digits, setDigits] = useState(initial.digits);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ digits, names: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames
        count={count}
        min={1}
        max={2}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
        note={count === 1 ? s.alone : s.secret}
      />
      <SetupSection icon={<Hash className="h-4 w-4" />} title={s.length}>
        <ValuePicker label={s.length} value={digits} options={DIGIT_CHOICES} show={(n) => fill(s.digits, { n })} onChange={setDigits} />
        <p className="mt-2 text-sm font-semibold text-dim">{s.lengthText}</p>
      </SetupSection>
    </SetupScreen>
  );
}
