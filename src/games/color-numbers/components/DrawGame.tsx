import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { SuitMark, SUITS } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { byWinner, useKept } from '@/games/shared/flow/useKept';
import { draw, isOut, left, newDraws, ownerOf, RANGE, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

/** Two colors for each of two players: a card crosses out its number for whoever has the color. */
export function DrawGame({ rule, names, onAgain, onHome, onQuit }: PlayProps<GameConfig> & { rule: 'few' | 'many' }) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newDraws(rule), byWinner);
  const { winner } = game;
  const over = winner !== null;
  const card = game.drawn > 0 ? game.pile[game.drawn - 1] : null;
  const owner = card ? ownerOf(card.color) : null;
  const [from, to] = RANGE[rule];
  const values = Array.from({ length: to - from + 1 }, (_, i) => from + i);

  const next = () => {
    const after = draw(game);
    playSound(after.winner !== null ? 'win' : 'card');
    vibrate(20);
    setGame(after);
  };

  return (
    <BoardLayout
      names={names}
      active={over ? winner : owner}
      value={(p) => num(left(game, p))}
      valueLabel={(p) => count(s.toGo, left(game, p))}
      title={
        over
          ? winTitle([names[winner]])
          : card
            ? `${s.suits[card.color][0].toUpperCase()}${s.suits[card.color].slice(1)} ${num(card.value)}`
            : s.whose
      }
      news={card ? fill(s.crosses, { name: names[owner!], n: card.value }) : s.drawFirst}
      over={over}
      action={
        <DrawButton
          cards={[card?.value ?? null]}
          color={card ? SUITS[card.color].color : undefined}
          mark={card && <SuitMark suit={card.color} />}
          onDraw={next}
        />
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="grid h-full grid-cols-2 gap-2">
        {[0, 1].map((p) => (
          <div
            key={p}
            className={`own-board opacity-100 ${owner === p ? 'own-board-active' : ''}`}
            style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
          >
            <div className="fit-room">
              <div
                className="fit-grid cn-grid"
                style={{ '--columns': 2, '--rows': values.length + 0.7 } as React.CSSProperties}
              >
                {[p * 2, p * 2 + 1].map((color) => (
                  <ul
                    key={color}
                    className="cn-column"
                    style={{ '--color': SUITS[color].color } as React.CSSProperties}
                    aria-label={s.suits[color]}
                  >
                    <li className="cn-head" aria-hidden="true">
                      <SuitMark suit={color} />
                    </li>
                    {values.map((value) => (
                      <li key={value} className={`cn-cell ${isOut(game, color, value) ? 'cn-out' : ''}`}>
                        <span className="fit-number">{num(value)}</span>
                        {isOut(game, color, value) && <span className="sr-only">{s.isOut}</span>}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </BoardLayout>
  );
}
