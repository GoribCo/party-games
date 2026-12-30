import { useState } from 'react';
import { Footprints, Timer } from 'lucide-react';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from '../../shared/SetupScreen';
import { useNames } from '../../shared/names';
import { useGameTexts } from '../../shared/texts';
import { MAX_PLAYERS, OOPS_POINTS, ROUND_SECONDS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

const DOTS = ['bg-[#1f5fd0]', 'bg-[#c4532f]', 'bg-[#157d62]', 'bg-[#7a4fd0]', 'bg-[#a8690a]', 'bg-[#b8336a]'];

export function GameSetup({ initial, onCancel, onStart }: { initial: GameConfig; onCancel: () => void; onStart: (config: GameConfig) => void }) {
  const { s, fill, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.playerNames.length);
  const [names, setNames] = useNames(initial.playerNames);
  const [rule, setRule] = useState(initial.rule);
  const [seconds, setSeconds] = useState(initial.seconds);
  const { classic, trick } = s.rulesOf;

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ playerNames: names.slice(0, count).map((n) => n.trim()), rule, seconds })}>
      <PlayerNames count={count} min={1} max={MAX_PLAYERS} onCount={setCount} names={names} onNames={setNames} unnamed={(i) => playerName('', i)} colorClass={(i) => DOTS[i]} />
      <SetupSection icon={<Footprints className="h-4 w-4" />} title={s.rules}>
        <RulePicker label={s.rules} value={rule} onChange={setRule} options={{ classic, trick: { ...trick, text: fill(trick.text, { n: OOPS_POINTS }) } }} />
      </SetupSection>
      <SetupSection icon={<Timer className="h-4 w-4" />} title={s.length}>
        <ValuePicker label={s.length} value={seconds} options={ROUND_SECONDS} show={(n) => fill(s.seconds, { n })} onChange={setSeconds} />
      </SetupSection>
    </SetupScreen>
  );
}
