import { Check, X } from 'lucide-react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { rightPlaces, type Game, type Picture } from '../logic/engine';
import { TEXTS } from '../texts';
import { PictureTile } from './PictureTile';

/** The right pictures first, then what everybody put down, with a tick or a cross on every picture. */
export function Answers({ game, names }: { game: Game; names: string[] }) {
  const { s, fill } = useGameTexts(TEXTS);
  const small = (pictures: (Picture | null)[], checked: boolean) => (
    <ul className="picture-table" data-size={pictures.length}>
      {pictures.map((picture, place) => {
        const right = picture === game.table[place];
        const label = picture === null ? '' : s.pictures[picture];
        return (
          <li
            key={place}
            className="relative"
            aria-label={checked ? fill(right ? s.right : s.wrong, { picture: label }) : label}
          >
            <PictureTile picture={picture} />
            {checked && (
              <span className={`picture-check ${right ? 'bg-[#23806a]' : 'bg-[#a8321d]'}`} aria-hidden="true">
                {right ? <Check strokeWidth={4} /> : <X strokeWidth={4} />}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="picture-room">
      <ul className="picture-answers" data-count={names.length + 1} data-size={game.table.length}>
        <li>
          <p className="picture-name">{s.answer}</p>
          {small(game.table, false)}
        </li>
        {names.map((name, p) => (
          <li key={p}>
            <p className="picture-name">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: PLAYER_COLORS[p] }}
                aria-hidden="true"
              />
              <span className="truncate">{name}</span>
              <span className="shrink-0 tabular-nums">
                {fill(s.outOf, { n: rightPlaces(game, p), all: game.table.length })}
              </span>
            </p>
            {small(game.answers[p], true)}
          </li>
        ))}
      </ul>
    </div>
  );
}
