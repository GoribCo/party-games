import { useState } from 'react';
import { Eye, Images, Repeat } from 'lucide-react';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, SetupScreen, SetupSection, ValuePicker } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { MAX_PLAYERS, ROUNDS, SECONDS, SIZES, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, num, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [size, setSize] = useState(initial.size);
  const [seconds, setSeconds] = useState(initial.seconds);
  const [rounds, setRounds] = useState(initial.rounds);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ size, seconds, rounds, names: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames
        count={count}
        min={1}
        max={MAX_PLAYERS}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
        note={count === 1 ? s.alone : undefined}
      />
      <SetupSection icon={<Images className="h-4 w-4" />} title={s.size}>
        <ValuePicker label={s.size} value={size} options={SIZES} show={num} onChange={setSize} />
      </SetupSection>
      <SetupSection icon={<Eye className="h-4 w-4" />} title={s.seconds}>
        <ValuePicker label={s.seconds} value={seconds} options={SECONDS} show={num} onChange={setSeconds} />
      </SetupSection>
      <SetupSection icon={<Repeat className="h-4 w-4" />} title={s.rounds}>
        <ValuePicker label={s.rounds} value={rounds} options={ROUNDS} show={num} onChange={setRounds} />
      </SetupSection>
    </SetupScreen>
  );
}
