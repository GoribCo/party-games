const W = 1080;
const H = 1350;

/** Everything written on the card, already in the player's language. */
export interface CardTexts {
  name: string;
  /** The name in Bangla, where the name above is not. */
  bangla?: string;
  edition: string;
  score: string;
  scoreLabel: string;
  line: string;
  title: string;
  message: string;
  /** Goes along with the picture. */
  share: string;
}

/** Draws the share card to a canvas and returns it as a PNG. */
export function renderCard(s: CardTexts): Promise<Blob> {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;

  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#a9cbe0');
  bg.addColorStop(1, '#eef4fa');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  g.textAlign = 'center';
  /** One centred line, in smaller letters where it would not fit the card. */
  const write = (text: string, y: number, weight: number, size: number, color = '#17203a') => {
    const font = (px: number) => `${weight} ${px}px system-ui, sans-serif`;
    g.fillStyle = color;
    g.font = font(size);
    g.font = font(Math.min(size, (size * (W - 100)) / g.measureText(text).width));
    g.fillText(text, W / 2, y);
  };

  write(s.name, 230, 700, 140);
  if (s.bangla) write(s.bangla, 330, 700, 80, '#1f55b5');
  write(`🛺 ${s.edition}`, 410, 600, 44);
  write('🩴', 620, 400, 200);
  write(s.score, 860, 700, 260);
  write(s.scoreLabel, 920, 600, 48);
  write(s.line, 1020, 700, 56);
  write(s.title, 1160, 800, 96, '#1f55b5');
  write(s.message, 1230, 600, 46);

  return new Promise((resolve, reject) =>
    c.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png')
  );
}

/** Shares the card via the Web Share API; falls back to a PNG download + copied text. */
export async function shareResult(s: CardTexts): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const blob = await renderCard(s);
  const file = new File([blob], 'jutai-score.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: s.share, title: s.name });
      return 'shared';
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return 'cancelled';
      // any other failure: fall through to download
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  a.click();
  URL.revokeObjectURL(url);
  try {
    await navigator.clipboard.writeText(s.share);
  } catch {
    // clipboard may be blocked; the download still worked
  }
  return 'downloaded';
}
