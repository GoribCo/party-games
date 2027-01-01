import { Dices, Layers } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { CARD_CHOICES, MAX_PLAYERS, MIN_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={MIN_PLAYERS}
      max={MAX_PLAYERS}
      choices={[
        { key: 'rule', icon: <Dices className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        { key: 'cards', icon: <Layers className="h-4 w-4" />, title: s.cards, values: CARD_CHOICES },
      ]}
    />
  );
}
