import { useState } from 'react';
import { Hash, Trophy } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { useNames } from '@/games/shared/players/names';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '@/games/shared/setup/SetupScreen';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, PAIRS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup({ initial, onCancel, onStart }: SetupProps<GameConfig>) {
  const { s, num, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [rule, setRule] = useState(initial.rule);
  const [pairs, setPairs] = useState(initial.pairs);

  return (
    <SetupScreen
      onBack={onCancel}
      onStart={() => onStart({ rule, pairs, names: names.slice(0, count).map((n) => n.trim()) })}
    >
      <PlayerNames
        count={count}
        min={2}
        max={MAX_PLAYERS}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
      />
      <SetupSection icon={<Trophy className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      <SetupSection icon={<Hash className="h-4 w-4" />} title={s.pairs}>
        <ValuePicker label={s.pairs} value={pairs} options={PAIRS} show={num} onChange={setPairs} />
      </SetupSection>
    </SetupScreen>
  );
}
