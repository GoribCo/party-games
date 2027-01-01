import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  CARD_CHOICES,
  flip,
  isFaceUp,
  isOver,
  isSecret,
  newGame,
  turnBack,
  winners,
  type Game,
  type Rule,
} from './engine';

const game = (rule: Rule, players = 2): Game => ({
  ...newGame({ rule, cards: 6, names: Array(players).fill('') }),
  cards: [3, 1, 2, 6, 5, 4],
});

test('the right card stays and the player goes on', () => {
  const g = flip(flip(game('race'), 1), 2);
  expect(g).toMatchObject({ found: 2, turn: 0, scores: [2, 0], wrong: null });
  expect(isFaceUp(g, 1)).toBe(true);
  expect(flip(g, 1)).toBe(g);
});

test('a mistake shows the card, and then every card is turned back for the next player', () => {
  const wrong = flip(flip(game('race'), 1), 0);
  expect(wrong).toMatchObject({ found: 1, wrong: 0, mistakes: 1, turn: 0 });
  expect(isFaceUp(wrong, 0)).toBe(true);
  expect(flip(wrong, 2)).toBe(wrong);
  expect(turnBack(wrong)).toMatchObject({ found: 0, wrong: null, turn: 1, scores: [1, 0] });
});

test('with "keep", found cards stay and count for whoever found them', () => {
  let g = turnBack(flip(flip(game('keep'), 1), 0));
  expect(g).toMatchObject({ found: 1, turn: 1, scores: [1, 0] });
  for (const place of [2, 0, 5, 4, 3]) g = flip(g, place);
  expect(g.scores).toEqual([1, 5]);
  expect(winners(g)).toEqual([1]);
});

test('together everybody wins; a draw has several winners', () => {
  const done = { ...game('together', 3), found: 6 };
  expect(winners(done)).toEqual([0, 1, 2]);
  expect(winners({ ...game('keep', 3), found: 6, scores: [3, 0, 3] })).toEqual([0, 2]);
});

test('players look alone against each other, but not as a team or with one player', () => {
  expect([game('race'), game('keep'), game('together'), game('race', 1)].map(isSecret)).toEqual([
    true,
    true,
    false,
    false,
  ]);
});

// everybody remembers what they have seen: only their own turns when these are secret
test.each(['race', 'keep', 'together'] as Rule[])('a "%s" game ends when players remember the cards', (rule) => {
  for (let seed = 1; seed <= 200; seed++) {
    const next = seeded(seed);
    const cards = CARD_CHOICES[seed % CARD_CHOICES.length];
    let g = newGame({ rule, cards, names: Array(1 + (seed % 6)).fill('') }, 0, next);
    const memories = Array.from({ length: g.players }, () => new Set<number>());
    while (!isOver(g)) {
      const seen = memories[isSecret(g) ? g.turn : 0];
      const known = g.cards.findIndex((n, place) => n === g.found + 1 && seen.has(place));
      const hidden = g.cards.map((_, place) => place).filter((place) => !seen.has(place) && !isFaceUp(g, place));
      const place = known >= 0 ? known : hidden[Math.floor(next() * hidden.length)];
      seen.add(place);
      g = turnBack(flip(g, place));
      expect(g.mistakes).toBeLessThan(isSecret(g) ? cards * g.players : cards);
    }
    expect(winners(g).length).toBeGreaterThan(0);
  }
});
