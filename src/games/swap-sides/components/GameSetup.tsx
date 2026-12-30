import { useState } from 'react';
import { Waypoints } from 'lucide-react';
import { useNames } from '../../shared/names';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { OPTION, PlayerNames, SetupScreen, SetupSection } from '../../shared/SetupScreen';
import { useGameTexts } from '../../shared/texts';
import { BOARD_NAMES, BOARDS } from '../logic/boards';
import type { GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { BoardPicture } from './BoardPicture';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { s, playerName } = useGameTexts(TEXTS);
  const [count, setCount] = useState(initial.names.length);
  const [names, setNames] = useNames(initial.names);
  const [board, setBoard] = useState(initial.board);

  return (
    <SetupScreen onBack={onCancel} onStart={() => onStart({ board, names: names.slice(0, count).map((n) => n.trim()) })}>
      <PlayerNames
        count={count}
        min={1}
        max={2}
        onCount={setCount}
        names={names}
        onNames={setNames}
        unnamed={(i) => playerName('', i)}
        color={(i) => PLAYER_COLORS[i]}
        note={count === 1 ? s.alone : undefined}
      />
      <SetupSection icon={<Waypoints className="h-4 w-4" />} title={s.board}>
        <div role="radiogroup" aria-label={s.board} className="mt-3 grid grid-cols-2 gap-2">
          {BOARD_NAMES.map((name) => (
            <label key={name} className={`${OPTION} flex flex-col p-3`}>
              <input type="radio" name="board" checked={board === name} onChange={() => setBoard(name)} className="sr-only" />
              <span className="grid h-19 place-items-center">
                <BoardPicture board={BOARDS[name]} />
              </span>
              <span className="mt-2 block font-extrabold">{s.boards[name].title}</span>
              <span className="block text-sm leading-snug font-semibold text-dim">{s.boards[name].text}</span>
            </label>
          ))}
        </div>
      </SetupSection>
    </SetupScreen>
  );
}
