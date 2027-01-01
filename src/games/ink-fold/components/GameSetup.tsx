import { useState } from 'react';
import { PersonStanding } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { useNames } from '@/games/shared/players/names';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerNames, SetupScreen, SetupSection, ValuePicker } from '@/games/shared/setup/SetupScreen';
import { useGameTexts } from '@/games/shared/texts';
import { MEN, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup({ initial, onCancel, onStart }: SetupProps<GameConfig>) {
  const { s, num, playerName } = useGameTexts(TEXTS);
  const [names, setNames] = useNames(initial.names);
  const [men, setMen] = useState(initial.men);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ men, names: names.slice(0, 2).map((n) => n.trim()) })}>
      <PlayerNames
        count={2}
        min={2}
        max={2}
        onCount={() => {}}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
      />
      <SetupSection icon={<PersonStanding className="h-4 w-4" />} title={s.men}>
        <ValuePicker label={s.men} value={men} options={MEN} show={num} onChange={setMen} />
      </SetupSection>
    </SetupScreen>
  );
}
