import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Lang } from '@/i18n/strings';
import { useGameTexts } from '@/games/shared/texts';
import { wordNow, type Ladder } from '../logic/engine';
import { choicesAt, netOf, optionsAt } from '../logic/net';
import { TEXTS } from '../texts';

/** So many words fit in the line above; earlier ones are left out. */
const SEEN = 4;

interface LadderBoardProps {
  lang: Lang;
  ladder: Ladder;
  /** The place of a letter that is worth changing. */
  hint: number | null;
  /** Absent while nobody can take a step. */
  onStep?: (word: number) => void;
}

/** The way so far, the word now with large letters, and the letters that fit at the chosen place. */
export function LadderBoard({ lang, ladder, hint, onStep }: LadderBoardProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const [place, setPlace] = useState<number | null>(null);
  const net = netOf(lang);
  const now = wordNow(ladder);
  const goal = net.letters[ladder.goal];
  const before = ladder.way.slice(0, -1);
  const options = place === null ? [] : choicesAt(net, now, place, ladder.goal, lang);

  return (
    <div className="board-table ladder" lang={lang}>
      <p className="ladder-way">
        {onStep ? (
          <>
            {before.length > SEEN && <span aria-hidden="true">…</span>}
            {before.slice(-SEEN).map((word, i) => (
              <span key={i}>{net.words[word]}</span>
            ))}
            {before.length === 0 && <span className="opacity-0">–</span>}
          </>
        ) : (
          ladder.way.map((word, i) => <span key={i}>{net.words[word]}</span>)
        )}
      </p>
      <div className="ladder-words">
        <div className="ladder-word">
          {net.letters[now].map((letter, i) => (
            <button
              key={i}
              disabled={!onStep || optionsAt(net, now, i, lang).length === 0}
              aria-pressed={place === i}
              aria-label={fill(s.change, { letter })}
              onClick={() => setPlace(place === i ? null : i)}
              className={`ladder-letter ${letter === goal[i] ? 'ladder-right' : ''} ${place === i ? 'ladder-chosen' : ''} ${hint === i && place === null ? 'ladder-hint' : ''}`}
            >
              {letter}
            </button>
          ))}
        </div>
        <ArrowRight className="ladder-arrow" aria-hidden="true" />
        <div className="ladder-word ladder-goal" role="img" aria-label={fill(s.goTo, { word: net.words[ladder.goal] })}>
          {goal.map((letter, i) => (
            <span key={i} className="ladder-letter">
              {letter}
            </span>
          ))}
        </div>
      </div>
      <div className="ladder-options">
        {options.map(({ letter, word }) => (
          <button
            key={word}
            onClick={() => onStep?.(word)}
            aria-label={net.words[word]}
            className={`ladder-option ${letter === goal[place!] ? 'ladder-right' : ''}`}
          >
            {letter}
          </button>
        ))}
        {place === null && onStep && <p className="col-span-full text-center font-semibold text-dim">{s.tapLetter}</p>}
      </div>
    </div>
  );
}
