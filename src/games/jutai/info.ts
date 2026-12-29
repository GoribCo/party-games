import type { GameInfo } from '../types';
import { Cover } from './Cover';

export const jutai = {
  slug: 'jutai',
  name: 'Jutai',
  bangla: 'জুতাই',
  about: 'Someone spat out of the auto. Give them a slap with your sandal before they get away.',
  players: { min: 1, max: 1 },
  playersLabel: '1 player',
  rules: [
    'Watch the driver and the passenger in front.',
    'When someone spits, tap them, tap the shoe button or press Space.',
    'Be quick: you get less and less time to react as the 60 seconds go on.',
  ],
  colour: '#f59e0b',
  Cover,
} as const satisfies GameInfo;
