import { useState } from 'react';
import { Images, Timer, WholeWord } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { useNames } from '@/games/shared/players/names';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '@/games/shared/setup/SetupScreen';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, SECONDS, WORDS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup({ initial, onCancel, onStart }: SetupProps<GameConfig>) {
  const { s, num, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [rule, setRule] = useState(initial.rule);
  const [words, setWords] = useState(initial.words);
  const [seconds, setSeconds] = useState(initial.seconds);

  return (
    <SetupScreen
      onBack={onCancel}
      onStart={() => onStart({ rule, words, seconds, names: names.slice(0, count).map((n) => n.trim()) })}
    >
      <PlayerNames
        count={count}
        min={1}
        max={MAX_PLAYERS}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
      />
      {count > 1 && (
        <SetupSection icon={<Images className="h-4 w-4" />} title={s.rules}>
          <RulePicker label={s.rules} value={rule} options={s.rulesOf} onChange={setRule} />
        </SetupSection>
      )}
      <SetupSection icon={<WholeWord className="h-4 w-4" />} title={s.words}>
        <ValuePicker label={s.words} value={words} options={WORDS} show={num} onChange={setWords} />
      </SetupSection>
      <SetupSection icon={<Timer className="h-4 w-4" />} title={s.seconds}>
        <ValuePicker label={s.seconds} value={seconds} options={SECONDS} show={num} onChange={setSeconds} />
      </SetupSection>
    </SetupScreen>
  );
}
