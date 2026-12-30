import type { Game } from './types';
import { scores } from './engine';

/** Final standings, most cookies first. Tied players share a place. */
export function ranking(game: Game): { player: number; cookies: number; place: number }[] {
  const totals = scores(game);
  return totals
    .map((cookies, player) => ({ player, cookies, place: 1 + totals.filter((t) => t > cookies).length }))
    .sort((a, b) => a.place - b.place);
}

/** Opens the phone's share sheet, or copies the text where there is none. */
export async function shareResult(title: string, text: string): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  const data = { title, text, url: location.href };
  if (navigator.share) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await navigator.clipboard.writeText(`${data.text}\n${data.url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}
