import { useState } from 'react';
import type { SetupProps } from '../flow/GameFlow';
import { useNames } from '../players/names';
import { PLAYER_COLORS } from '../players/playerColors';
import { useCommonTexts } from '../texts';
import { Stepper } from './SetupControls';
import { PlayerNames, RulePicker, SetupScreen, SetupSection, ValuePicker } from './SetupScreen';

type Ways = Record<string, { title: string; text: string }>;

/** One thing to choose before a game. */
export type SetupChoice<Config> = {
  [Key in Exclude<keyof Config, 'names'>]: {
    key: Key;
    icon: React.ReactNode;
    title: string;
    /** A line under the choice. */
    note?: string;
  } & (
    | { /** Ways to play, with a line of text each. */ ways: Ways }
    | { /** A few numbers side by side. */ values: readonly number[]; show?: (n: number) => string }
    | { /** A number to count up and down. */ from: number; to: number }
    | { /** Anything else. */ custom: (value: Config[Key], change: (next: Config[Key]) => void) => React.ReactNode }
  );
}[Exclude<keyof Config, 'names'>];

interface SimpleSetupProps<Config> extends SetupProps<Config> {
  /** How many can play; a way of its own may allow other numbers. */
  min: number | ((config: Config) => number);
  max: number | ((config: Config) => number);
  /** A function when the choices depend on what is chosen already. */
  choices?: SetupChoice<Config>[] | ((config: Config) => SetupChoice<Config>[]);
  /** A line under the names. */
  note?: string;
  /** The same, in its place for somebody who plays alone. */
  alone?: string;
  /** The color of each player as a class, for games with colors of their own. */
  colorClass?: (player: number) => string;
  /** What a player without a name is called, when it is not "Player 1". */
  unnamed?: (player: number) => string;
}

/** The setup of a game that asks for the players and a few choices. */
export function SimpleSetup<Config extends { names: string[] }>({
  initial,
  onCancel,
  onStart,
  min,
  max,
  choices = [],
  note,
  alone,
  colorClass,
  unnamed,
}: SimpleSetupProps<Config>) {
  const { playerName } = useCommonTexts();
  const [config, setConfig] = useState(initial);
  const [people, setPeople] = useState(initial.names.length);
  const [fewest, most] = [min, max].map((n) => (typeof n === 'number' ? n : n(config)));
  const count = Math.min(most, Math.max(fewest, people));
  const [names, setNames] = useNames(initial.names);
  return (
    <SetupScreen
      onBack={onCancel}
      onStart={() => onStart({ ...config, names: names.slice(0, count).map((n) => n.trim()) })}
    >
      <PlayerNames
        count={count}
        min={fewest}
        max={most}
        onCount={setPeople}
        names={names}
        onNames={setNames}
        unnamed={unnamed ?? ((i) => playerName('', i))}
        color={colorClass ? undefined : (i) => PLAYER_COLORS[i]}
        colorClass={colorClass}
        note={count === 1 ? (alone ?? note) : note}
      />
      {(typeof choices === 'function' ? choices(config) : choices).map((choice) => (
        <Choice
          key={String(choice.key)}
          choice={choice}
          value={config[choice.key]}
          onChange={(next) => setConfig({ ...config, [choice.key]: next })}
        />
      ))}
    </SetupScreen>
  );
}

interface ChoiceProps<Config> {
  choice: SetupChoice<Config>;
  value: Config[keyof Config];
  onChange: (next: unknown) => void;
}

function Choice<Config>({ choice, value, onChange }: ChoiceProps<Config>) {
  const { num } = useCommonTexts();
  const { icon, title, note } = choice;
  const n = value as number;
  return (
    <SetupSection
      icon={icon}
      title={title}
      side={
        'from' in choice ? (
          <Stepper
            value={n}
            min={choice.from}
            max={choice.to}
            onDec={() => onChange(n - 1)}
            onInc={() => onChange(n + 1)}
          />
        ) : undefined
      }
    >
      {'ways' in choice && (
        <RulePicker label={title} value={value as string} options={choice.ways} onChange={onChange} />
      )}
      {'values' in choice && (
        <ValuePicker label={title} value={n} options={choice.values} show={choice.show ?? num} onChange={onChange} />
      )}
      {'custom' in choice && choice.custom(value as never, onChange)}
      {note && <p className="mt-2 text-sm font-semibold text-dim">{note}</p>}
    </SetupSection>
  );
}
