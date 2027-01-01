import { useState } from 'react';
import { Search, Timer } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { useNames } from '@/games/shared/players/names';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '@/games/shared/setup/SetupScreen';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, SECONDS, type GameConfig } from '../logic/config';
import { TEXTS } from '../texts';

export function GameSetup({ initial, onCancel, onStart }: SetupProps<GameConfig>) {
  const { s, num, playerName } = useGameTexts(TEXTS);
  const [rule, setRule] = useState(initial.rule);
  const [people, setPeople] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [seconds, setSeconds] = useState(initial.seconds);
  const duel = rule !== 'clock';
  const count = duel ? 2 : people;

  return (
    <SetupScreen
      onBack={onCancel}
      onStart={() => onStart({ rule, seconds, names: names.slice(0, count).map((n) => n.trim()) })}
    >
      <SetupSection icon={<Search className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
      </SetupSection>
      <PlayerNames
        count={count}
        min={duel ? 2 : 1}
        max={duel ? 2 : MAX_PLAYERS}
        onCount={setPeople}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
      />
      {!duel && (
        <SetupSection icon={<Timer className="h-4 w-4" />} title={s.seconds}>
          <ValuePicker label={s.seconds} value={seconds} options={SECONDS} show={num} onChange={setSeconds} />
        </SetupSection>
      )}
    </SetupScreen>
  );
}
