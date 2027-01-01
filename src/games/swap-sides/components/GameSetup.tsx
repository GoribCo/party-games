import { Waypoints } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { OPTION } from '@/games/shared/setup/SetupScreen';
import { BOARD_NAMES, BOARDS } from '../logic/boards';
import type { GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { BoardPicture } from './BoardPicture';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={1}
      max={2}
      alone={s.alone}
      choices={[
        {
          key: 'board',
          icon: <Waypoints className="h-4 w-4" />,
          title: s.board,
          custom: (board, change) => (
            <div role="radiogroup" aria-label={s.board} className="mt-3 grid grid-cols-2 gap-2">
              {BOARD_NAMES.map((name) => (
                <label key={name} className={`${OPTION} flex flex-col p-3`}>
                  <input
                    type="radio"
                    name="board"
                    checked={board === name}
                    onChange={() => change(name)}
                    className="sr-only"
                  />
                  <span className="grid h-19 place-items-center">
                    <BoardPicture board={BOARDS[name]} />
                  </span>
                  <span className="mt-2 block font-extrabold">{s.boards[name].title}</span>
                  <span className="block text-sm leading-snug font-semibold text-dim">{s.boards[name].text}</span>
                </label>
              ))}
            </div>
          ),
        },
      ]}
    />
  );
}
