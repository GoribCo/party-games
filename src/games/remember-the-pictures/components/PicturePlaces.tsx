import { useState } from 'react';
import { Check } from 'lucide-react';
import { Message } from '@/games/shared/board/BoardParts';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { isFull, PICTURES, type Game, type Picture } from '../logic/engine';
import { TEXTS } from '../texts';
import { PictureTile } from './PictureTile';

interface PicturePlacesProps {
  game: Game;
  name: string;
  onPut: (place: number, picture: Picture | null) => void;
  onDone: () => void;
}

/** One player puts the pictures back: tap a picture and it goes to the marked place, which moves on by itself. */
export function PicturePlaces({ game, name, onPut, onDone }: PicturePlacesProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const mine = game.answers[game.turn];
  const [chosen, setChosen] = useState(0);
  const marked = mine[chosen] === null ? chosen : mine.indexOf(null);
  const full = isFull(game);

  return (
    <div className="picture-screen picture-placing">
      <Message title={game.players === 1 ? s.putBack : fill(s.turn, { name })}>{full ? s.check : s.tap}</Message>
      <div className="picture-room">
        <ul className="picture-table" data-size={mine.length}>
          {mine.map((picture, place) => (
            <li key={place}>
              <button
                onClick={() => {
                  setChosen(place);
                  if (picture !== null) onPut(place, null);
                }}
                aria-pressed={place === marked}
                aria-label={fill(picture === null ? s.emptyPlace : s.takeAway, {
                  n: place + 1,
                  picture: picture === null ? '' : s.pictures[picture],
                })}
                className={place === marked ? 'picture-marked' : ''}
              >
                <PictureTile picture={picture} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ul className="picture-choices" aria-label={s.choose}>
        {Array.from({ length: PICTURES }, (_, picture) => (
          <li key={picture}>
            <button
              disabled={full || mine.includes(picture)}
              onClick={() => onPut(marked, picture)}
              aria-label={s.pictures[picture]}
            >
              <PictureTile picture={picture} />
            </button>
          </li>
        ))}
      </ul>
      <Button disabled={!full} onClick={onDone} wide>
        <Check className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.done}
      </Button>
    </div>
  );
}
