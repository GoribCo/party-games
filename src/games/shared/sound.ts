import { soundIsOn, vibrationIsOn } from '@/i18n/settings';

// Small synthesised sounds, so there are no audio files to download. Browsers keep audio silent until the first tap.
export type Sound =
  | 'press' // any button
  | 'open' // a menu
  | 'tap'
  | 'roll'
  | 'good'
  | 'bad'
  | 'win' // any game
  | 'card'
  | 'line'
  | 'cookie' // Biskut Box
  | 'paper' // Chor Dakat
  | 'flick'
  | 'bump' // Cap Flick
  | 'tick'
  | 'bang' // Hot Potato
  | 'spit'
  | 'slap'; // Jutai

let ctx: AudioContext | null = null;

function tone(ac: AudioContext, at: number, freq: number, length: number, volume = 0.25, end = freq) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, at);
  osc.frequency.exponentialRampToValueAtTime(end, at + length);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(at);
  osc.stop(at + length);
}

function noise(ac: AudioContext, at: number, length: number, freq: number, volume: number) {
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * length), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();
  src.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start(at);
}

const PLAY: Record<Sound, (ac: AudioContext, at: number, level: number) => void> = {
  press: (ac, at) => tone(ac, at, 620, 0.045, 0.07, 480),
  open: (ac, at) => tone(ac, at, 380, 0.13, 0.08, 720),
  tap: (ac, at) => tone(ac, at, 440, 0.08, 0.15),
  roll: (ac, at) =>
    [0, 0.09, 0.2, 0.33, 0.5, 0.72, 0.95].forEach((d, i) => noise(ac, at + d, 0.04, 1500 + (i % 3) * 500, 0.8)),
  good: (ac, at) => [523, 784].forEach((f, i) => tone(ac, at + i * 0.12, f, 0.3)),
  bad: (ac, at) => [330, 220].forEach((f, i) => tone(ac, at + i * 0.18, f, 0.35)),
  win: (ac, at) => [523, 659, 784, 1047].forEach((f, i) => tone(ac, at + i * 0.13, f, 0.35)),
  card: (ac, at) => {
    noise(ac, at, 0.16, 2600, 0.25); // sliding off the deck
    noise(ac, at + 0.3, 0.05, 1200, 0.9); // landing face up
  },
  // `level` raises the pitch of each line in a turn, like counting aloud
  line: (ac, at, level) => {
    noise(ac, at, 0.1, 3200, 0.12);
    tone(ac, at, 330 * 2 ** ((level * 2) / 12), 0.14, 0.18);
  },
  cookie: (ac, at) => [0, 0.07, 0.13].forEach((d) => noise(ac, at + d, 0.06, 900 + d * 4000, 0.9)),
  paper: (ac, at) => [0, 0.09, 0.2].forEach((d) => noise(ac, at + d, 0.09, 4200, 0.35)),
  flick: (ac, at) => {
    noise(ac, at, 0.03, 3000, 0.9);
    noise(ac, at + 0.02, 0.45, 900, 0.18); // sliding over the board
  },
  bump: (ac, at) => tone(ac, at, 1900, 0.06, 0.18, 1300),
  tick: (ac, at, level) => tone(ac, at, 900 + level * 300, 0.04, 0.16),
  bang: (ac, at) => {
    noise(ac, at, 0.7, 320, 2);
    noise(ac, at, 0.25, 1400, 1);
    tone(ac, at, 160, 0.6, 0.5, 40);
  },
  spit: (ac, at) => noise(ac, at, 0.12, 2200, 0.5),
  slap: (ac, at) => {
    noise(ac, at, 0.07, 1400, 1.4);
    tone(ac, at, 190, 0.12, 0.4, 80);
  },
};

let lastSound = -Infinity;

export function playSound(name: Sound, level = 1) {
  if (!soundIsOn()) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    PLAY[name](ctx, ctx.currentTime, level);
    lastSound = performance.now(); // after the start, which can be slow the first time
  } catch {
    // no audio on this device
  }
}

/** The click of a button; silent when the tap has just made another sound. */
export function playTap() {
  if (performance.now() - lastSound > 300) playSound('press');
}

export function vibrate(pattern: number | number[]) {
  if (vibrationIsOn()) navigator.vibrate?.(pattern);
}
