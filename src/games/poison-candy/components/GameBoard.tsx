import { useState } from 'react';
import { ArrowRight, EyeOff, Skull } from 'lucide-react';
import { MAIN_BUTTON, Message } from '../../shared/BoardParts';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { PassPhone } from '../../shared/PassPhone';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { useGameTexts } from '../../shared/texts';
import { isOver, isPoison, nextChooser, playersLeft, type Candy, type Game, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import { CandyTable } from './CandyTable';

interface GameBoardProps {
  game: Game;
  names: string[];
  onChoose: (candy: Candy) => void;
  onTake: (candy: Candy) => void;
  onResults: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, names, onChoose, onTake, onResults, onQuit }: GameBoardProps) {
  const { s } = useGameTexts(TEXTS);
  const chooser = nextChooser(game);
  const quit = () => {
    if (window.confirm(s.quitAsk)) onQuit();
  };
  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved>
        <QuitButton onClick={quit} />
      </GameActions>
      {/* one screen without scrolling */}
      <div className="mx-auto h-(--screen) max-w-3xl p-3 sm:p-4 sideways:p-2">
        {chooser !== null ? (
          <Choosing key={chooser} game={game} names={names} player={chooser} onChoose={onChoose} />
        ) : (
          <Taking game={game} names={names} onTake={onTake} onResults={onResults} />
        )}
      </div>
    </div>
  );
}

/** One player, alone with the phone, poisons a candy. */
function Choosing({ game, names, player, onChoose }: { game: Game; names: string[]; player: Player; onChoose: (candy: Candy) => void }) {
  const { s, fill } = useGameTexts(TEXTS);
  const [here, setHere] = useState(false);
  const [candy, setCandy] = useState<Candy | null>(null);
  const name = names[player];
  if (!here) {
    return (
      <PassPhone name={name} color={PLAYER_COLORS[player]} onReady={() => setHere(true)}>
        {fill(s.passText, { name })}
      </PassPhone>
    );
  }
  return (
    <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3 sideways:gap-2">
      <Message title={fill(s.choose, { name })}>{s.chooseText}</Message>
      <CandyTable game={game} names={names} marked={candy} onTap={setCandy} />
      <button disabled={candy === null} onClick={() => candy !== null && onChoose(candy)} className={MAIN_BUTTON}>
        <EyeOff className="h-5 w-5" aria-hidden="true" /> {s.hide}
      </button>
    </div>
  );
}

/** Everyone watches while the players take candies in turn. */
function Taking({ game, names, onTake, onResults }: { game: Game; names: string[]; onTake: (candy: Candy) => void; onResults: () => void }) {
  const { s, fill } = useGameTexts(TEXTS);
  const { last } = game;
  const over = isOver(game);
  const poisoned = last !== null && isPoison(game, last);
  const lastName = last === null ? '' : names[game.takenBy[last]!];
  const news = poisoned ? fill(s.isOut, { name: lastName }) : last !== null ? fill(s.safe, { name: lastName }) : game.rule === 'hidden' ? s.startHidden : s.startSecret;

  return (
    <div className="grid h-full grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 sideways:gap-2">
      <Players game={game} names={names} />
      <Message title={over ? news : fill(s.turn, { name: names[game.turn] })} warn={poisoned && !over}>
        {over ? s.allPoisons : news}
      </Message>
      <CandyTable game={game} names={names} open={over} onTap={over ? undefined : onTake} />
      {over ? (
        <button onClick={onResults} className={MAIN_BUTTON}>
          {s.seeWinner} <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : (
        <p className="text-center text-sm font-semibold text-dim">{s.tapOne}</p>
      )}
    </div>
  );
}

function Players({ game, names }: { game: Game; names: string[] }) {
  const { s, num } = useGameTexts(TEXTS);
  const left = playersLeft(game);
  const over = isOver(game);
  return (
    <ul className={`grid gap-1.5 ${names.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} ${names.length === 4 ? 'sm:grid-cols-4' : ''} sm:auto-cols-fr sideways:grid-flow-col sideways:grid-cols-none`}>
      {names.map((name, p) => {
        const out = !left.includes(p);
        const active = !over && p === game.turn;
        return (
          <li
            key={p}
            aria-current={active || undefined}
            className={`flex min-w-0 items-center gap-1.5 rounded-xl border px-2 py-1.5 sideways:py-1 ${active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
          >
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-extrabold text-white ${out ? 'opacity-60' : ''}`} style={{ background: PLAYER_COLORS[p] }}>
              {out ? <Skull className="h-3.5 w-3.5" aria-label={s.out} /> : num(p + 1)}
            </span>
            <span className={`truncate text-sm font-bold ${out ? 'text-dim line-through' : ''}`}>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
