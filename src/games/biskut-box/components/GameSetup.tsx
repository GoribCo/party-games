import { ArrowLeft, LayoutGrid, Play, Spade, Users } from 'lucide-react';
import { useState } from 'react';
import { NAME_LENGTH, useNames } from '@/games/shared/players/names';
import { SectionTitle, Stepper } from '@/games/shared/setup/SetupControls';
import { RulePicker, SetupSection } from '@/games/shared/setup/SetupScreen';
import type { BoardSize, BoardSizeName, GameConfig, Seat, SeatKind } from '../logic/types';
import { MAX_PLAYERS, MIN_PLAYERS, SIZES_OF } from '../logic/constants';
import { boxCentre, boxCount, extent } from '../logic/board';
import { useText } from '@/i18n/settings';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { TEXTS } from '../texts';
import { clamp } from '../logic/engine';
import { MarkBadge } from './Mark';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

const SIZE_NAMES: BoardSizeName[] = ['small', 'medium', 'large'];

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { t } = useText();
  const { s, fill, count, playerName } = useGameTexts(TEXTS);
  const [playerCount, setPlayerCount] = useState(initial.seats.length);
  const [size, setSize] = useState(initial.size);
  const [shape, setShape] = useState(initial.shape);
  const [way, setWay] = useState<'cards' | 'die' | 'lines'>(!initial.cards ? 'lines' : initial.die ? 'die' : 'cards');
  const [names, setNames] = useNames(initial.seats.map((seat) => (seat.kind === 'human' ? seat.name : '')));
  // `name` counts for computers only: the names of people are shared with the other games
  const [seats, setSeats] = useState<Seat[]>(() =>
    Array.from({ length: MAX_PLAYERS }, (_, i): Seat => {
      const seat = initial.seats[i];
      return seat && seat.kind !== 'human' ? seat : { name: '', kind: 'human' };
    })
  );

  const updateSeat = (i: number, change: Partial<Seat>) => {
    setSeats((prev) => prev.map((seat, j) => (j === i ? { ...seat, ...change } : seat)));
  };
  const nameOf = (seat: Seat, i: number) => (seat.kind === 'human' ? names[i] : seat.name);
  const rename = (i: number, name: string) => {
    if (seats[i].kind === 'human') setNames(names.map((n, j) => (j === i ? name : n)));
    else updateSeat(i, { name });
  };
  const adjustPlayers = (delta: number) => {
    setPlayerCount((prev) => clamp(prev + delta, MIN_PLAYERS, MAX_PLAYERS));
  };

  const start = () => {
    onStart({
      seats: seats.slice(0, playerCount).map((seat, i) => ({ ...seat, name: nameOf(seat, i).trim() })),
      size,
      shape,
      cards: way !== 'lines',
      die: way === 'die',
    });
  };

  return (
    <div className="min-h-(--screen) bg-paper px-4 pt-4 sm:pt-6">
      <div className="mx-auto flex max-w-lg flex-col gap-3 sm:gap-5">
        <header className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 rounded-xl bg-ink/10 px-3 py-2 text-sm font-bold text-ink transition hover:bg-ink/20 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" /> {s.back}
          </button>
          <h1 className="font-display text-2xl font-bold text-ink">{s.setup}</h1>
          <span className="w-16" />
        </header>

        {/* Players */}
        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Users className="h-4 w-4" />} title={t('people')}>
            <Stepper
              value={playerCount}
              min={MIN_PLAYERS}
              max={MAX_PLAYERS}
              onDec={() => adjustPlayers(-1)}
              onInc={() => adjustPlayers(1)}
            />
          </SectionTitle>

          <div className="mt-3 flex flex-col gap-2">
            {seats.slice(0, playerCount).map((seat, i) => (
              <div key={i} className="flex items-center gap-2">
                <MarkBadge player={i} />
                <input
                  type="text"
                  value={nameOf(seat, i)}
                  onChange={(e) => rename(i, e.target.value)}
                  maxLength={NAME_LENGTH}
                  aria-label={fill(s.nameOf, { n: i + 1 })}
                  placeholder={seat.kind === 'human' ? playerName('', i) : fill(s.bot, { n: i + 1 })}
                  className="w-full min-w-0 rounded-xl border border-ink/25 bg-paper px-3 py-2 text-base font-semibold text-ink placeholder:text-ink/70 outline-none transition focus:border-accent"
                />
                {i > 0 && (
                  <select
                    value={seat.kind}
                    onChange={(e) => updateSeat(i, { kind: e.target.value as SeatKind })}
                    aria-label={fill(s.whoPlays, { n: i + 1 })}
                    className="w-[7.75rem] shrink-0 rounded-xl border border-ink/15 bg-paper px-2 py-2 text-base font-semibold text-ink outline-none focus:border-accent"
                  >
                    <option value="human">{s.kinds.human}</option>
                    <option value="easy">{s.kinds.easy}</option>
                    <option value="normal">{s.kinds.normal}</option>
                  </select>
                )}
              </div>
            ))}
          </div>
        </section>

        <SetupSection icon={<Spade className="h-4 w-4" />} title={s.rules}>
          <RulePicker label={s.rules} value={way} options={s.waysOf} onChange={setWay} />
        </SetupSection>

        {/* Board: its shape and size */}
        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<LayoutGrid className="h-4 w-4" />} title={s.board} />
          <RulePicker label={s.shape} value={shape} options={s.shapesOf} onChange={setShape} />
          <div role="radiogroup" aria-label={s.size} className="mt-3 grid grid-cols-3 gap-2">
            {SIZE_NAMES.map((name) => (
              <label
                key={name}
                className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-line bg-tint p-3 text-ink transition has-[:checked]:border-accent has-[:checked]:bg-accent/15 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent"
              >
                <input
                  type="radio"
                  name="size"
                  value={name}
                  checked={size === name}
                  onChange={() => setSize(name)}
                  className="sr-only"
                />
                <SizePicture board={SIZES_OF[shape][name]} />
                <span className="text-sm font-extrabold">{s.sizes[name]}</span>
                <span className="text-xs font-semibold text-ink/70">
                  {count(s.cookies, boxCount(SIZES_OF[shape][name]))}
                </span>
              </label>
            ))}
          </div>
          {playerCount > 2 && size !== 'large' && (
            <p className="mt-3 text-xs font-semibold text-accent">{fill(s.largeTip, { n: playerCount })}</p>
          )}
        </section>

        {/* stays in reach however long the list of players is */}
        <div className="sticky bottom-0 bg-paper py-3 sm:pb-6">
          <Button onClick={start} size="large" className="w-full hover:scale-[1.02]">
            <Play className="h-5 w-5" />
            {s.start}
          </Button>
        </div>
      </div>
    </div>
  );
}

function SizePicture({ board }: { board: BoardSize }) {
  const [width, height] = extent(board);
  return (
    <svg viewBox="0 0 60 50" className="h-10" aria-hidden="true">
      {Array.from({ length: boxCount(board) }, (_, box) => {
        const [x, y] = boxCentre(board, box);
        return (
          <circle
            key={box}
            cx={30 + (x - width / 2) * 10}
            cy={25 + (y - height / 2) * 10}
            r={board.shape !== undefined && board.shape !== 'squares' ? 2.4 : 3.8}
            fill="#e0a458"
          />
        );
      })}
    </svg>
  );
}
