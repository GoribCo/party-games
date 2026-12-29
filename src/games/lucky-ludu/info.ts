import type { GameInfo } from '../types';
import { Cover } from './Cover';

export const luckyLudu = {
  slug: 'lucky-ludu',
  name: 'Lucky Ludu',
  about: 'Roll the dice and be the first to cover every number. Pure luck.',
  players: { min: 2, max: 6 },
  playersLabel: '2 to 6 players',
  rules: [
    'Roll the dice and cover that number on your board.',
    'If you covered one, roll again. If it was already covered, your turn ends.',
    'The first player to cover the whole board wins. Choose 1 to 6 sets of numbers.',
  ],
  colour: '#126345',
  Cover,
} as const satisfies GameInfo;
