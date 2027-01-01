/** How a button looks. Change it here, and it changes in every game. */
const TONES = {
  /** The one thing to do next. */
  solid: 'rounded-full bg-ink text-paper disabled:opacity-40',
  /** Something else that is possible. */
  outline: 'rounded-full border border-ink/25 disabled:opacity-40',
  /** In the color of a player: give it `color`. */
  player: 'rounded-2xl leading-tight text-white disabled:opacity-60',
  /** Beside a solid button, where an outline would be too light. */
  soft: 'rounded-2xl border border-ink/20 bg-ink/10 text-ink hover:bg-ink/20',
};

const SIZES = {
  large: 'px-6 py-4 text-lg font-extrabold',
  main: 'px-6 py-3.5 text-lg font-extrabold sideways:py-2',
  medium: 'px-6 py-3 font-extrabold sideways:py-2',
  small: 'px-5 py-2.5 font-bold',
};

interface ButtonProps extends React.ComponentProps<'button'> {
  tone?: keyof typeof TONES;
  size?: keyof typeof SIZES;
  /** As wide as the space under a board. */
  wide?: boolean;
  /** The background, for the tone `player`. */
  color?: string;
}

/** The button of every game. `className` is for its place on the screen, not for its look. */
export function Button({
  tone = 'solid',
  size = 'main',
  wide = false,
  color,
  className = '',
  style,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center gap-2 transition active:scale-95 ${TONES[tone]} ${SIZES[size]} ${wide ? 'w-full max-w-md justify-self-center' : ''} ${className}`}
      style={color ? { background: color, ...style } : style}
      {...rest}
    />
  );
}
