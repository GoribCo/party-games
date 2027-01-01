import { Heart } from 'lucide-react';
import type { GameSlug } from '@/games/catalogue';
import { toggleFavorite } from '@/games/myGames';
import { useText } from '@/i18n/settings';

/** The heart of a game: on its picture on phones, at the end of its line on wide screens. */
export function FavoriteButton({ slug, name, on }: { slug: GameSlug; name: string; on: boolean }) {
  const { t } = useText();
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={on}
      aria-label={`${t('favorites')}: ${name}`}
      title={t('favorites')}
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition active:scale-90 max-lg:absolute max-lg:top-1.5 max-lg:right-1.5 max-lg:bg-paper/90 lg:hover:bg-tint ${on ? 'text-accent' : 'text-dim'}`}
    >
      <Heart className={`h-5 w-5 ${on ? 'fill-current' : ''}`} aria-hidden="true" />
    </button>
  );
}
