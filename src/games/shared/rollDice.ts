export type DiceFace = 1 | 2 | 3 | 4 | 5 | 6;

export function rollDice(): DiceFace {
  return (Math.floor(Math.random() * 6) + 1) as DiceFace;
}
