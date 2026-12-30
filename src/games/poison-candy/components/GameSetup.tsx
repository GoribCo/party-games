import { useState } from 'react';
import { Candy, Skull } from 'lucide-react';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { CANDY_CHOICES, MAX_PLAYERS, MIN_PLAYERS, type GameConfig } from '../logic/engine';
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
  const [rule, setRule] = useState(initial.rule);
  const [candies, setCandies] = useState(initial.candies);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, candies, names: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames
        count={count}
        min={MIN_PLAYERS}
        max={MAX_PLAYERS}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
      />
      <SetupSection icon={<Skull className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      <SetupSection icon={<Candy className="h-4 w-4" />} title={s.candies}>
        <ValuePicker label={s.candies} value={candies} options={CANDY_CHOICES} show={num} onChange={setCandies} />
      </SetupSection>
    </SetupScreen>
  );
}
