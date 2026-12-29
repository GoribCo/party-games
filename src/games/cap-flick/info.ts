import type { GameInfo } from '../types';
import { Cover } from './Cover';

export const capFlick = {
  slug: 'cap-flick',
  name: 'Cap Flick',
  about: 'Flick your bottle cap at the big circle. Stop inside it to score.',
  players: { min: 2, max: 6 },
  playersLabel: '2 to 6 players',
  rules: [
    'Press on your cap, drag back and let go.',
    'If the whole cap stops inside the big circle, you fill one of your score circles.',
    'The first player to fill all their circles wins. Choose 6 to 12 circles.',
  ],
  colour: '#1f3f7a',
  Cover,
} as const satisfies GameInfo;
