import { ListOrdered, SquareStack } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { CARD_CHOICES, MAX_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={1}
      max={MAX_PLAYERS}
      alone={s.alone}
      choices={[
        { key: 'rule', icon: <ListOrdered className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        { key: 'cards', icon: <SquareStack className="h-4 w-4" />, title: s.cards, values: CARD_CHOICES },
      ]}
    />
  );
}
