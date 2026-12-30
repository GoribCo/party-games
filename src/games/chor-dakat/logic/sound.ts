// Small synthesised sounds, so there are no audio files to download.
type SoundName = 'paper' | 'right' | 'wrong' | 'win';

let ctx: AudioContext | null = null;

function tone(ac: AudioContext, at: number, freq: number, length: number) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.25, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(at);
  osc.stop(at + length);
}

function rustle(ac: AudioContext, at: number, length: number) {
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * length), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();
  src.buffer = buffer;
  filter.type = 'highpass';
  filter.frequency.value = 2400;
  gain.gain.value = 0.2;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start(at);
}

export function playSound(name: SoundName) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const ac = ctx;
    const at = ac.currentTime;
    if (name === 'paper') for (const d of [0, 0.09, 0.2]) rustle(ac, at + d, 0.09);
    if (name === 'right') [523, 784].forEach((f, i) => tone(ac, at + i * 0.12, f, 0.3));
    if (name === 'wrong') [330, 220].forEach((f, i) => tone(ac, at + i * 0.18, f, 0.35));
    if (name === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(ac, at + i * 0.13, f, 0.35));
  } catch {
    // no audio on this device
  }
}
