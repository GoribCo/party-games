import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import { answer, newGame, ROW, TABLE_NUMBERS, TASKS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { Arrow, Cloud, Dots, Figure, Paint } from './Pictures';
import '../color-code.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule, names.length, first),
    (g) => (g.done === TASKS ? [] : null)
  );
  const [praise, setPraise] = useState<boolean | null>(null);
  const { rule, key, task, given, wrong, done, turn } = game;
  const over = done === TASKS;

  const tap = (option: number) => {
    const next = answer(game, option);
    if (next === game) return;
    const right = next.wrong.length === 0;
    playSound(next.done === TASKS ? 'win' : right ? 'good' : 'bad');
    vibrate(right ? 20 : 50);
    setPraise(right);
    setGame(next);
  };
  const strokes = (figure: number) => s.strokes.filter((_, i) => figure & (1 << i)).join(', ');
  const nameOf = (option: number) =>
    rule === 'arrows' || rule === 'drops'
      ? s.colorNames[option]
      : rule === 'numbers'
        ? num(option)
        : rule === 'shapes'
          ? strokes(option)
          : `${s.colorNames[option % 4]} ${num(TABLE_NUMBERS[Math.floor(option / 4)])}`;
  const look = (option: number) => (wrong.includes(option) ? 'code-wrong' : '');

  const options = (
    <div className={`code-options ${rule === 'shapes' ? 'code-options-wide' : ''}`}>
      {task.options.map((option) => (
        <button
          key={option}
          disabled={over || wrong.includes(option)}
          onClick={() => tap(option)}
          aria-label={nameOf(option)}
          className={`code-option ${look(option)}`}
        >
          {rule === 'numbers' ? (
            <span className="font-display text-3xl font-bold">{num(option)}</span>
          ) : rule === 'shapes' ? (
            <Figure strokes={option} className="h-4/5 w-4/5" />
          ) : (
            <Paint color={option} className="h-full w-full" />
          )}
        </button>
      ))}
    </div>
  );

  return (
    <BoardLayout
      names={names}
      active={over ? null : turn}
      value={(p) => (names.length === 1 ? `${num(done)}/${num(TASKS)}` : p === turn && !over ? '●' : '')}
      valueLabel={() => fill(s.progress, { n: done, all: TASKS })}
      title={over ? s.wellDone : s.ask[rule]}
      news={
        over
          ? s.allDone
          : praise === false
            ? s.tryAgain
            : praise
              ? s.right
              : names.length > 1
                ? fill(s.turn, { name: names[turn] })
                : s.lookKey[rule]
      }
      over={over}
      action={
        <div
          className="flex gap-1.5"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={TASKS}
          aria-valuenow={done}
          aria-label={fill(s.progress, { n: done, all: TASKS })}
        >
          {Array.from({ length: TASKS }, (_, i) => (
            <span key={i} className={`code-step ${i < done ? 'code-step-done' : ''}`} />
          ))}
        </div>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div
        className={`board-table code-table code-${rule}`}
        style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}
      >
        {(rule === 'arrows' || rule === 'drops' || rule === 'numbers') && (
          <ul className="code-key" aria-label={s.key}>
            {key.map((value, i) => (
              <li
                key={i}
                aria-label={
                  rule === 'arrows'
                    ? `${s.directions[i]}: ${s.colorNames[value]}`
                    : rule === 'drops'
                      ? `${num(i + 1)}: ${s.colorNames[value]}`
                      : `${s.colorNames[i]}: ${num(value)}`
                }
              >
                {rule === 'arrows' ? (
                  <Arrow direction={i} color={value} className="h-9 w-9" />
                ) : (
                  <span className="flex items-center gap-1 font-display text-2xl font-bold">
                    {num(rule === 'drops' ? i + 1 : value)}{' '}
                    <Paint color={rule === 'drops' ? value : i} className="h-7 w-7" />
                  </span>
                )}
                {rule === 'arrows' && <Paint color={value} className="h-6 w-6" />}
              </li>
            ))}
          </ul>
        )}
        <div key={done} className="code-ask">
          {rule === 'arrows' && (
            <div role="img" aria-label={s.directions[task.ask[0]]} className="h-full">
              <Arrow direction={task.ask[0]} color={over ? task.right[0] : undefined} className="h-full w-full" />
            </div>
          )}
          {rule === 'drops' && (
            <div role="img" aria-label={fill(s.dropsN, { n: task.ask[0] })} className="h-full">
              <Cloud drops={task.ask[0]} className="h-full w-full" />
            </div>
          )}
          {rule === 'numbers' && (
            <ol className="code-row" style={{ '--count': ROW } as React.CSSProperties}>
              {task.ask.map((color, i) => (
                <li
                  key={i}
                  className={i === given.length ? 'code-now' : ''}
                  aria-label={`${s.colorNames[color]}: ${given[i] === undefined ? '?' : num(given[i])}`}
                >
                  <Paint color={color} className="w-full" />
                  <span className="code-box">
                    {given[i] === undefined ? (i === given.length ? '?' : '') : num(given[i])}
                  </span>
                </li>
              ))}
            </ol>
          )}
          {rule === 'table' && (
            <div role="img" aria-label={`${s.colorNames[task.ask[0]]} ${num(task.ask[1])}`} className="h-full">
              <Dots count={task.ask[1]} color={task.ask[0]} className="h-full w-full" />
            </div>
          )}
          {rule === 'shapes' && (
            <div
              className="code-sum"
              role="img"
              aria-label={`${strokes(task.ask[0])} ${task.ask[1] > 0 ? '+' : '−'} ${strokes(task.ask[2])}`}
            >
              <Figure strokes={task.ask[0]} />
              <span>{task.ask[1] > 0 ? '+' : '−'}</span>
              <Figure strokes={task.ask[2]} />
              <span>=</span>
              {over ? <Figure strokes={task.right[0]} /> : <span>?</span>}
            </div>
          )}
        </div>
        {rule === 'table' ? (
          <div className="code-grid">
            <span />
            {[0, 1, 2, 3].map((color) => (
              <span key={color} className="grid place-items-center">
                <Paint color={color} className="h-7 w-7" />
              </span>
            ))}
            {TABLE_NUMBERS.map((n, row) => (
              <div key={n} className="contents">
                <span className="grid place-items-center font-display text-2xl font-bold">{num(n)}</span>
                {[0, 1, 2, 3].map((color) => {
                  const option = row * 4 + color;
                  return (
                    <button
                      key={color}
                      disabled={over || wrong.includes(option)}
                      onClick={() => tap(option)}
                      aria-label={nameOf(option)}
                      className={`code-cell ${look(option)}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          options
        )}
      </div>
    </BoardLayout>
  );
}
