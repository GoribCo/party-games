import { useState } from 'react';
import { ListOrdered, SquareStack } from 'lucide-react';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { CARD_CHOICES, MAX_PLAYERS, type GameConfig } from '../logic/engine';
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
  const [cards, setCards] = useState(initial.cards);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ rule, cards, names: names.slice(0, count).map((n) => n.trim()) })}>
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
      <SetupSection icon={<ListOrdered className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      <SetupSection icon={<SquareStack className="h-4 w-4" />} title={s.cards}>
        <ValuePicker label={s.cards} value={cards} options={CARD_CHOICES} show={num} onChange={setCards} />
      </SetupSection>
    </SetupScreen>
  );
}
