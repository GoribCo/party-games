import { WORD_COUNT, wordAt } from '@/games/shared/logic/words';

/** Words of one kind, by their English names. They come from the list all word games share, so every language has them. */
const NAMES = {
  sky: ['sun', 'moon', 'star', 'cloud', 'rain', 'rainbow'],
  nature: ['mountain', 'river', 'island', 'tree', 'flower', 'leaf', 'cactus', 'mushroom'],
  food: ['egg', 'bread', 'cake', 'ice cream', 'candy', 'tea', 'milk'],
  fruit: ['apple', 'banana', 'mango', 'grapes', 'pineapple', 'watermelon', 'carrot', 'onion', 'chili'],
  farm: ['cat', 'dog', 'cow', 'goat', 'horse', 'rabbit', 'mouse', 'duck'],
  wild: ['elephant', 'tiger', 'lion', 'monkey', 'snake', 'crocodile', 'owl', 'peacock', 'penguin'],
  small: ['frog', 'turtle', 'butterfly', 'spider', 'snail', 'crab', 'bee', 'ant'],
  travel: ['car', 'bus', 'train', 'bicycle', 'rickshaw', 'truck', 'airplane', 'rocket', 'boat'],
  home: ['chair', 'table', 'bed', 'lamp', 'candle', 'clock', 'door', 'window', 'stairs'],
  kitchen: ['cup', 'plate', 'spoon', 'bottle', 'bucket', 'broom'],
  wear: ['umbrella', 'glasses', 'hat', 'shirt', 'shoe', 'sock', 'ring', 'crown', 'bag'],
  desk: ['phone', 'television', 'computer', 'camera', 'book', 'pencil', 'scissors', 'letter'],
  play: ['kite', 'ball', 'drum', 'guitar', 'flute', 'balloon', 'doll', 'robot'],
  body: ['eye', 'nose', 'ear', 'hand', 'foot', 'tooth', 'heart'],
} as const;

export type Kind = keyof typeof NAMES;
export const KINDS = Object.keys(NAMES) as Kind[];

const number = new Map(Array.from({ length: WORD_COUNT }, (_, i) => [wordAt(i, 'en'), i]));
/** The numbers of the words in the shared list. */
export const WORDS = Object.fromEntries(
  KINDS.map((kind) => [kind, NAMES[kind].map((name) => number.get(name)!)])
) as Record<Kind, number[]>;
