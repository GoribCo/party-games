import { useState } from 'react';
import type { SetupProps } from './GameFlow';
import { useNames } from './names';
import { PLAYER_COLORS } from './playerColors';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from './SetupScreen';
import { useGameTexts } from './texts';

const NONE = { en: {}, bn: {}, es: {}, pt: {}, hi: {} };

/** One thing to choose: ways to play with a line of text each, or a few numbers. */
export type SetupChoice<Config> = { key: Exclude<keyof Config, 'names'>; icon: React.ReactNode; title: string } & (
  | { ways: Record<string, { title: string; text: string }> }
  | { values: readonly number[] }
);

interface SimpleSetupProps<Config> extends SetupProps<Config> {
  /** How many can play; a way of its own may allow other numbers. */
  min: number | ((config: Config) => number);
  max: number | ((config: Config) => number);
  choices?: SetupChoice<Config>[];
  /** What to say to somebody who plays alone. */
  alone?: string;
}

/** The setup of a game that asks for the players and a few choices. */
export function SimpleSetup<Config extends { names: string[] }>({ initial, onCancel, onStart, min, max, choices = [], alone }: SimpleSetupProps<Config>) {
  const { playerName, num } = useGameTexts(NONE);
  const [config, setConfig] = useState(initial);
  const [people, setPeople] = useState(initial.names.length);
  const [fewest, most] = [min, max].map((n) => (typeof n === 'number' ? n : n(config)));
  const count = Math.min(most, Math.max(fewest, people));
  const [names, setNames] = useNames(initial.names);
  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ ...config, names: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames count={count} min={fewest} max={most} onCount={setPeople} names={names} onNames={setNames} unnamed={(i) => playerName('', i)} color={(i) => PLAYER_COLORS[i]} note={count === 1 ? alone : undefined} />
      {choices.map((choice) => {
        const value = config[choice.key];
        const change = (next: string | number) => setConfig({ ...config, [choice.key]: next });
        return (
          <SetupSection key={String(choice.key)} icon={choice.icon} title={choice.title}>
            {'ways' in choice ? (
              <RulePicker label={choice.title} value={value as string} options={choice.ways} onChange={change} />
            ) : (
              <ValuePicker label={choice.title} value={value as number} options={choice.values} show={num} onChange={change} />
            )}
          </SetupSection>
        );
      })}
    </SetupScreen>
  );
}
