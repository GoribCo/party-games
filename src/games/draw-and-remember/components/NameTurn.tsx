import { useState } from 'react';
import { Check, Eye, X } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import type { Drawing } from '../logic/engine';
import { TEXTS } from '../texts';
import { Sketch } from './Sketch';

interface NameTurnProps {
  names: string[];
  scores: number[];
  turn: number;
  artist: number;
  word: string;
  drawing: Drawing;
  progress: string;
  onJudge: (right: boolean) => void;
}

/** A drawing comes back: the player says the word aloud, then everybody sees it and says whether that was right. */
export function NameTurn({ names, scores, turn, artist, word, drawing, progress, onJudge }: NameTurnProps) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const [open, setOpen] = useState(false);
  const button =
    'flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3.5 text-lg font-extrabold text-white transition active:scale-95 sideways:py-2 sideways:text-base';
  return (
    <div className={BOARD_SCREEN}>
      <PlayerList
        names={names}
        active={turn}
        value={(p) => num(scores[p])}
        valueLabel={(p) => count(s.pointsN, scores[p])}
      />
      <Message title={open ? word : fill(s.whatIsIt, { name: names[turn] })}>
        {open
          ? s.wasRight
          : `${progress} · ${artist === turn ? s.ownDrawing : fill(s.drawnBy, { name: names[artist] })}`}
      </Message>
      <div className={BOARD_AREA}>
        <Sketch drawing={drawing} label={s.drawing} />
      </div>
      {open ? (
        <div className="mx-auto flex w-full max-w-md gap-3">
          <button onClick={() => onJudge(false)} className={`${button} bg-[#b84425]`}>
            <X className="h-5 w-5" aria-hidden="true" /> {s.wrong}
          </button>
          <button onClick={() => onJudge(true)} className={`${button} bg-[#1d7460]`}>
            <Check className="h-5 w-5" aria-hidden="true" /> {s.right}
          </button>
        </div>
      ) : (
        <Button onClick={() => setOpen(true)} wide>
          <Eye className="h-5 w-5" aria-hidden="true" /> {s.showWord}
        </Button>
      )}
    </div>
  );
}
