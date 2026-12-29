import type { GameInfo } from '../types';
import { Cover } from './Cover';

export const diceRace = {
  slug: 'dice-race',
  name: 'Dice Race',
  about: 'Roll, add it up and stack ice cream scoops. The biggest total wins.',
  players: { min: 2, max: 6 },
  playersLabel: '2 to 6 players',
  rules: [
    'Take turns rolling the dice.',
    'Your roll is added to your running total, which goes in the next scoop on your cone.',
    'When every cone is full, the highest total wins. Choose 3 to 15 scoops.',
  ],
  colour: '#b3203a',
  Cover,
} as const satisfies GameInfo;
