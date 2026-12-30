import { useMemo } from 'react';
import type { Lang } from '@/i18n/strings';
import { useText } from '@/i18n/settings';

const en = {
  back: 'Back',
  setup: 'Game Setup',
  start: 'Start Game',
  newGame: 'New Game',
  playAgain: 'Play Again',
  onePhone: 'One phone',
  offline: 'Works offline',
  player: 'Player {n}',
  nameOf: 'Name of player {n}',
  colors: 'Player colors',
  turn: "{name}'s turn",
  rolling: 'Rolling…',
  haveWinner: 'We have a winner!',
  winner: 'Winner',
  ranking: 'Final ranking',
  total: 'Total',
  quitAsk: 'Quit this game?',
  sound: 'Sound',
  more: 'Increase',
  less: 'Decrease',
};

/** Words that several games use. */
export const COMMON: Record<Lang, typeof en> = {
  en,
  bn: {
    back: 'ফিরে যান',
    setup: 'খেলা সাজান',
    start: 'খেলা শুরু',
    newGame: 'নতুন খেলা',
    playAgain: 'আবার খেলুন',
    onePhone: 'এক ফোনেই',
    offline: 'ইন্টারনেট ছাড়াও চলে',
    player: 'খেলোয়াড় {n}',
    nameOf: 'খেলোয়াড় {n}-এর নাম',
    colors: 'খেলোয়াড়দের রং',
    turn: '{name}-এর পালা',
    rolling: 'ছক্কা ঘুরছে…',
    haveWinner: 'জয়ী পাওয়া গেছে!',
    winner: 'জয়ী',
    ranking: 'কে কোথায়',
    total: 'মোট',
    quitAsk: 'এই খেলা ছেড়ে দেবেন?',
    sound: 'শব্দ',
    more: 'বাড়ান',
    less: 'কমান',
  },
  es: {
    back: 'Atrás',
    setup: 'Preparar partida',
    start: 'Empezar',
    newGame: 'Nueva partida',
    playAgain: 'Jugar otra vez',
    onePhone: 'Un teléfono',
    offline: 'Funciona sin internet',
    player: 'Jugador {n}',
    nameOf: 'Nombre del jugador {n}',
    colors: 'Colores de los jugadores',
    turn: 'Turno de {name}',
    rolling: 'Rodando…',
    haveWinner: '¡Ya hay ganador!',
    winner: 'Gana',
    ranking: 'Clasificación final',
    total: 'Total',
    quitAsk: '¿Dejar esta partida?',
    sound: 'Sonido',
    more: 'Aumentar',
    less: 'Reducir',
  },
  pt: {
    back: 'Voltar',
    setup: 'Preparar jogo',
    start: 'Começar',
    newGame: 'Novo jogo',
    playAgain: 'Jogar de novo',
    onePhone: 'Um telefone',
    offline: 'Funciona sem internet',
    player: 'Jogador {n}',
    nameOf: 'Nome do jogador {n}',
    colors: 'Cores dos jogadores',
    turn: 'Vez de {name}',
    rolling: 'Rolando…',
    haveWinner: 'Temos um vencedor!',
    winner: 'Venceu',
    ranking: 'Classificação final',
    total: 'Total',
    quitAsk: 'Sair deste jogo?',
    sound: 'Som',
    more: 'Aumentar',
    less: 'Diminuir',
  },
  hi: {
    back: 'वापस',
    setup: 'खेल की तैयारी',
    start: 'खेल शुरू करें',
    newGame: 'नया खेल',
    playAgain: 'फिर से खेलें',
    onePhone: 'एक फ़ोन',
    offline: 'बिना इंटरनेट भी',
    player: 'खिलाड़ी {n}',
    nameOf: 'खिलाड़ी {n} का नाम',
    colors: 'खिलाड़ियों के रंग',
    turn: 'बारी: {name}',
    rolling: 'पासा घूम रहा है…',
    haveWinner: 'विजेता मिल गया!',
    winner: 'विजेता',
    ranking: 'अंतिम स्थान',
    total: 'कुल',
    quitAsk: 'यह खेल छोड़ें?',
    sound: 'आवाज़',
    more: 'बढ़ाएँ',
    less: 'घटाएँ',
  },
};

/** About how wide a name is, in ems. Bangla and Hindi are wider than the Latin letters of the font. */
export const nameWidth = (name: string, latin: number) => [...name].reduce((w, c) => w + (c < '\u0900' ? latin : 0.6), 0);

/** One thing and several things, such as "{n} cookie" and "{n} cookies". */
export interface Count {
  one: string;
  many: string;
}

/** A game's own texts together with the shared ones, in the site's language. Pass a constant made outside the component. */
export function useGameTexts<T extends object>(texts: Record<Lang, T>) {
  const { lang, num } = useText();
  return useMemo(() => {
    const s: typeof en & T = { ...COMMON[lang], ...texts[lang] };
    /** Puts values in the {places} of a text, with numbers in the language's own digits. */
    const fill = (text: string, vars: Record<string, string | number>) =>
      text.replace(/\{(\w+)\}/g, (_, key: string) => (typeof vars[key] === 'number' ? num(vars[key]) : vars[key]));
    const count = (c: Count, n: number) => fill(n === 1 ? c.one : c.many, { n });
    /** Players who typed no name are "Player 1" and so on, in whatever language is chosen now. */
    const playerName = (name: string, i: number) => name || fill(s.player, { n: i + 1 });
    return { s, lang, num, fill, count, playerName };
  }, [lang, num, texts]);
}
