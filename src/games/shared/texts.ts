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
  more: 'Increase',
  less: 'Decrease',
  rules: 'Way to play',
  pass: 'Give the phone to {name}',
  iAm: 'I am {name}',
  wins: '{name} wins!',
  winTogether: '{name} win together!',
  itsDraw: 'A draw!',
  pointsN: { one: '{n} point', many: '{n} points' },
  roundOf: 'Round {n} of {all}',
  nextRound: 'Next round',
  seeResult: 'See the result',
  finished: 'Finished!',
  roll: 'Roll',
  drawCard: 'Draw a card',
  drawCards: 'Draw two cards',
  secretHand: 'Only you may look at your cards.',
  handsTitle: 'Cards in the hand',
  handsOf: {
    open: { title: 'Open', text: 'Everybody may see them.' },
    secret: { title: 'Secret', text: 'You hand over the phone after each turn.' },
  },
  suits: ['blue circle', 'green triangle', 'yellow square', 'red diamond'],
  goOn: 'Go on',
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
    more: 'বাড়ান',
    less: 'কমান',
    rules: 'কোন নিয়মে খেলবেন',
    pass: 'ফোনটা {name}-কে দিন',
    iAm: 'আমিই {name}',
    wins: '{name} জিতেছে!',
    winTogether: '{name} একসাথে জিতেছে!',
    itsDraw: 'ড্র!',
    pointsN: { one: '{n} পয়েন্ট', many: '{n} পয়েন্ট' },
    roundOf: 'রাউন্ড {n}, মোট {all}',
    nextRound: 'পরের রাউন্ড',
    seeResult: 'ফল দেখুন',
    finished: 'শেষ!',
    roll: 'চালুন',
    drawCard: 'একটা কার্ড তুলুন',
    drawCards: 'দুটো কার্ড তুলুন',
    secretHand: 'নিজের কার্ড শুধু আপনি দেখবেন।',
    handsTitle: 'হাতের কার্ড',
    handsOf: {
      open: { title: 'খোলা', text: 'সবাই দেখতে পারে।' },
      secret: { title: 'গোপন', text: 'প্রতি পালার পর ফোন হাতবদল হয়।' },
    },
    suits: ['নীল গোল', 'সবুজ ত্রিভুজ', 'হলুদ চারকোনা', 'লাল রুইতন'],
    goOn: 'এগিয়ে যান',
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
    more: 'Aumentar',
    less: 'Reducir',
    rules: 'Forma de jugar',
    pass: 'Pasa el teléfono a {name}',
    iAm: 'Soy {name}',
    wins: '¡Gana {name}!',
    winTogether: '¡{name} ganan juntos!',
    itsDraw: '¡Empate!',
    pointsN: { one: '{n} punto', many: '{n} puntos' },
    roundOf: 'Ronda {n} de {all}',
    nextRound: 'Siguiente ronda',
    seeResult: 'Ver el resultado',
    finished: '¡Terminado!',
    roll: 'Tirar',
    drawCard: 'Robar una carta',
    drawCards: 'Robar dos cartas',
    secretHand: 'Solo tú puedes mirar tus cartas.',
    handsTitle: 'Cartas en la mano',
    handsOf: {
      open: { title: 'A la vista', text: 'Todos pueden verlas.' },
      secret: { title: 'Secretas', text: 'El teléfono se pasa después de cada turno.' },
    },
    suits: ['círculo azul', 'triángulo verde', 'cuadrado amarillo', 'rombo rojo'],
    goOn: 'Seguir',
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
    more: 'Aumentar',
    less: 'Diminuir',
    rules: 'Modo de jogar',
    pass: 'Passe o telefone para {name}',
    iAm: 'Sou {name}',
    wins: '{name} venceu!',
    winTogether: '{name} venceram juntos!',
    itsDraw: 'Empate!',
    pointsN: { one: '{n} ponto', many: '{n} pontos' },
    roundOf: 'Rodada {n} de {all}',
    nextRound: 'Próxima rodada',
    seeResult: 'Ver o resultado',
    finished: 'Fim!',
    roll: 'Jogar',
    drawCard: 'Comprar uma carta',
    drawCards: 'Comprar duas cartas',
    secretHand: 'Só você pode olhar as suas cartas.',
    handsTitle: 'Cartas na mão',
    handsOf: {
      open: { title: 'Abertas', text: 'Todos podem ver.' },
      secret: { title: 'Secretas', text: 'O celular passa de mão depois de cada vez.' },
    },
    suits: ['círculo azul', 'triângulo verde', 'quadrado amarelo', 'losango vermelho'],
    goOn: 'Continuar',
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
    more: 'बढ़ाएँ',
    less: 'घटाएँ',
    rules: 'खेलने का तरीका',
    pass: 'फ़ोन {name} को दें',
    iAm: 'मैं {name} हूँ',
    wins: '{name} की जीत!',
    winTogether: '{name} साथ में जीते!',
    itsDraw: 'बराबरी!',
    pointsN: { one: '{n} अंक', many: '{n} अंक' },
    roundOf: 'राउंड {n}, कुल {all}',
    nextRound: 'अगला राउंड',
    seeResult: 'नतीजा देखें',
    finished: 'पूरा हुआ!',
    roll: 'फेंकें',
    drawCard: 'एक कार्ड निकालें',
    drawCards: 'दो कार्ड निकालें',
    secretHand: 'अपने कार्ड सिर्फ़ आप देखें।',
    handsTitle: 'हाथ के कार्ड',
    handsOf: {
      open: { title: 'खुले', text: 'सब देख सकते हैं।' },
      secret: { title: 'छिपे हुए', text: 'हर बारी के बाद फ़ोन अगले को दें।' },
    },
    suits: ['नीला गोला', 'हरा तिकोना', 'पीला चौकोर', 'लाल ईंट'],
    goOn: 'आगे बढ़ें',
  },
};

/** About how wide a name is, in ems. Bangla and Hindi are wider than the Latin letters of the font. */
export const nameWidth = (name: string, latin: number) =>
  [...name].reduce((w, c) => w + (c < '\u0900' ? latin : 0.6), 0);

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
    const count = (c: Count, n: number, vars: Record<string, string | number> = {}) =>
      fill(n === 1 ? c.one : c.many, { ...vars, n });
    /** Players who typed no name are "Player 1" and so on, in whatever language is chosen now. */
    const playerName = (name: string, i: number) => name || fill(s.player, { n: i + 1 });
    /** Who has won, one or several. */
    const winTitle = (names: string[]) => fill(names.length > 1 ? s.winTogether : s.wins, { name: names.join(' & ') });
    return { s, lang, num, fill, count, playerName, winTitle };
  }, [lang, num, texts]);
}

const NO_OWN_TEXTS: Record<Lang, object> = { en: {}, bn: {}, es: {}, pt: {}, hi: {} };

/** Only the texts all games share, for the parts in this folder. */
export const useCommonTexts = () => useGameTexts(NO_OWN_TEXTS);
