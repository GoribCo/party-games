import { GameFrame } from './GameFrame';
import { PassPhone } from './PassPhone';
import { PLAYER_COLORS } from './playerColors';
import { playSound } from './sound';
import { useGameTexts } from './texts';

interface HandOverProps {
  name: string;
  player: number;
  /** What the player before did, for everybody to know. */
  news?: React.ReactNode;
  onReady: () => void;
  onQuit: () => void;
}

const NONE = { en: {}, bn: {}, es: {}, pt: {}, hi: {} };

/** Between two turns of a game with secret cards: the phone goes to the next player. */
export function HandOver({ name, player, news, onReady, onQuit }: HandOverProps) {
  const { s } = useGameTexts(NONE);
  return (
    <GameFrame over={false} onQuit={onQuit}>
      <div className="h-(--screen)">
        <PassPhone
          name={name}
          color={PLAYER_COLORS[player]}
          onReady={() => {
            playSound('tap');
            onReady();
          }}
        >
          {news && <span className="mb-1 block text-ink">{news}</span>}
          {s.secretHand}
        </PassPhone>
      </div>
    </GameFrame>
  );
}
