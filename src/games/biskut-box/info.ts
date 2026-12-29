import type { GameInfo } from '../types';
import { Cover } from './Cover';

export const biskutBox = {
  slug: 'biskut-box',
  name: 'Biskut Box',
  bangla: 'বিস্কুট বক্স',
  about: 'Dots and boxes where a card says how many lines you draw. Close a box to win its cookie.',
  players: { min: 1, max: 4 },
  playersLabel: '2 to 4 players, or play the computer',
  rules: [
    'Flip a card, from 1 to 6, and draw exactly that many lines between dots.',
    'Close a box to win its cookie. One line can close two boxes.',
    'Your turn ends when the card is used up, even if you just closed a box.',
    'When every box is closed, the most cookies wins. Choose a small, medium or large board.',
  ],
  colour: '#8f2f1a',
  Cover,
} as const satisfies GameInfo;
