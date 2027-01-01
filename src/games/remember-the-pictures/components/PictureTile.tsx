import {
  Apple,
  Bell,
  Car,
  Fish,
  Heart,
  House,
  Key,
  Leaf,
  Moon,
  Star,
  Sun,
  Umbrella,
  type LucideIcon,
} from 'lucide-react';
import type { Picture } from '../logic/engine';

/** In the order of their names in the texts. Every picture has its own shape, so the colour is only a help. */
const PICTURES: [LucideIcon, string][] = [
  [Star, '#2f62c9'],
  [Heart, '#c4532f'],
  [Leaf, '#23806a'],
  [Moon, '#8a6a08'],
  [Sun, '#b4540a'],
  [Umbrella, '#6d4bb8'],
  [Fish, '#0f7490'],
  [Key, '#54607a'],
  [Bell, '#8a6a08'],
  [Apple, '#b3323f'],
  [House, '#2f62c9'],
  [Car, '#23806a'],
];

/** A picture on a white tile, the blue back of a tile, or an empty place. */
export function PictureTile({ picture, back = false }: { picture: Picture | null; back?: boolean }) {
  if (back || picture === null)
    return <span className={back ? 'picture-tile picture-back' : 'picture-tile picture-empty'} />;
  const [Icon, color] = PICTURES[picture];
  return (
    <span className="picture-tile" style={{ color }}>
      <Icon strokeWidth={1.75} fill="currentColor" fillOpacity={0.22} aria-hidden="true" />
    </span>
  );
}
