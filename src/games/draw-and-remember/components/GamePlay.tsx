import { useState } from 'react';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultScreen } from '@/games/shared/results/ResultScreen';
import { playSound } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { wordAt } from '@/games/shared/logic/words';
import { highest, useKept } from '@/games/shared/flow/useKept';
import { artistOf, draw, judge, newGame, toName, wordToDraw, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { DrawTurn } from './DrawTurn';
import { NameTurn } from './NameTurn';

export function GamePlay({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, lang, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config, names.length, first),
    (g) => (g.phase === 'over' ? highest(g.scores) : null)
  );
  // the player whose turn it is has the phone
  const [here, setHere] = useState(false);
  const { phase, turn, step, scores, rule } = game;
  const all = config.words;
  const progress = `${num(step + 1)}/${num(all)}`;

  const show = (next: Game) => {
    if (next.phase === 'over') playSound('win');
    if (next.played !== game.played || next.phase !== phase) setHere(false);
    setGame(next);
  };

  if (phase === 'over') {
    const most = Math.max(...scores);
    const order = scores.map((_, p) => p).sort((a, b) => scores[b] - scores[a]);
    return (
      <GameFrame onQuit={onQuit}>
        <ResultScreen
          title={
            names.length === 1 ? s.finished : winTitle(order.filter((p) => scores[p] === most).map((p) => names[p]))
          }
          note={rule === 'own' ? fill(s.outOf, { n: all }) : s.bothPoints}
          names={names}
          rows={order.map((player) => ({
            player,
            won: scores[player] === most,
            text: count(s.pointsN, scores[player]),
          }))}
          onAgain={onAgain}
          onHome={onHome}
        />
      </GameFrame>
    );
  }
  if (!here)
    return (
      <GameFrame onQuit={onQuit}>
        <div className="h-(--screen)">
          <PassPhone
            key={`${phase}${turn}`}
            name={names[turn]}
            color={PLAYER_COLORS[turn]}
            onReady={() => setHere(true)}
          >
            {phase === 'draw'
              ? `${fill(s.howDraw, { n: all, seconds: config.seconds })} ${rule === 'pass' ? s.secret : ''}`
              : rule === 'own'
                ? s.howOwn
                : fill(s.howGuess, { name: names[artistOf(game)] })}
          </PassPhone>
        </div>
      </GameFrame>
    );
  if (phase === 'draw')
    return (
      <GameFrame onQuit={onQuit}>
        <DrawTurn
          key={step}
          word={wordAt(wordToDraw(game), lang)}
          progress={progress}
          seconds={config.seconds}
          onDone={(drawing) => {
            playSound('paper');
            show(draw(game, drawing));
          }}
        />
      </GameFrame>
    );
  const { word, drawing } = toName(game);
  return (
    <GameFrame onQuit={onQuit}>
      <NameTurn
        key={step}
        names={names}
        scores={scores}
        turn={turn}
        artist={artistOf(game)}
        word={wordAt(word, lang)}
        drawing={drawing}
        progress={progress}
        onJudge={(right) => {
          playSound(right ? 'good' : 'bad');
          show(judge(game, right));
        }}
      />
    </GameFrame>
  );
}
