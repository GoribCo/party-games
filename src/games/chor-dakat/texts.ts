import { useMemo } from 'react';
import type { Lang } from '@/i18n/strings';
import { useText } from '../../i18n/settings';
import type { Player, Role, Seat, Target } from './logic/engine';

/** One sentence for each person the Police can be looking for, so every language gets its articles right. */
type ByTarget = Record<Target, string>;

interface Texts {
  roles: Record<Role, string>;
  intro: string;
  facts: string[];
  newGame: string;
  continueGame: string;
  back: string;
  setup: string;
  rounds: string;
  start: string;
  player: string;
  computer: string;
  nameOf: string;
  take: string;
  takes: string;
  takeAlone: string;
  takeSecret: string;
  computerFair: string;
  round: ByTarget;
  youAre: Record<Role, string>;
  safe: string;
  youLookFor: ByTarget;
  hunted: string;
  notYou: ByTarget;
  hide: string;
  find: ByTarget;
  showAll: string;
  thinking: string;
  scoring: ByTarget;
  found: ByTarget;
  nothing: string;
  escaped: ByTarget;
  itWas: string;
  caught: string;
  notMe: string;
  nextRound: string;
  seeWinner: string;
  wins: string;
  winTogether: string;
  points: string;
  playAgain: string;
  quit: string;
  lookFor: string;
  lookForOptions: Record<'turns' | 'chor', { title: string; text: string }>;
  takeChit: string;
  takenBy: string;
  accuse: string;
  total: string;
}

export const TEXTS: Record<Lang, Texts> = {
  en: {
    roles: { babu: 'Boss', police: 'Police', dakat: 'Robber', chor: 'Thief' },
    intro:
      'Take a folded paper and keep it secret. The Boss and the Police show theirs. Can the Police find the Thief?',
    facts: ['1–4 people', 'Computer fills empty seats', 'One phone', 'Works offline'],
    newGame: 'New Game',
    continueGame: 'Continue',
    back: 'Back',
    setup: 'Game Setup',
    rounds: 'Rounds',
    start: 'Start Game',
    player: 'Player {n}',
    computer: 'Computer {n}',
    nameOf: 'Name of player {n}',
    take: '{name}, take a paper',
    takes: '{name} takes a paper',
    takeAlone: 'Tap one to open it.',
    takeSecret: 'Only {name} may look at the phone now.',
    computerFair: 'The computer cannot see the others either.',
    round: {
      chor: 'Round {n} of {total}: the Police look for the Thief',
      dakat: 'Round {n} of {total}: the Police look for the Robber',
    },
    youAre: {
      babu: '{name}, you are the Boss',
      police: '{name}, you are the Police',
      dakat: '{name}, you are the Robber',
      chor: '{name}, you are the Thief',
    },
    safe: 'You are safe. You will show your paper.',
    youLookFor: { chor: 'You will look for the Thief.', dakat: 'You will look for the Robber.' },
    hunted: 'The Police look for you. Keep a straight face!',
    notYou: {
      chor: 'The Police look for the Thief, not for you.',
      dakat: 'The Police look for the Robber, not for you.',
    },
    hide: 'Hide my paper',
    find: { chor: '{name}, find the Thief!', dakat: '{name}, find the Robber!' },
    showAll: 'Show everyone the phone, then tap the one you suspect.',
    thinking: '{name} is thinking…',
    scoring: {
      chor: 'Right: Police 80, Thief 0. Wrong: Police 0.',
      dakat: 'Right: Police 80, Robber 0. Wrong: Police 0.',
    },
    found: { chor: '{name} found the Thief!', dakat: '{name} found the Robber!' },
    nothing: '{name} gets nothing this round.',
    escaped: { chor: 'Wrong! The Thief got away', dakat: 'Wrong! The Robber got away' },
    itWas: 'It was {name}. The Police get nothing.',
    caught: 'Caught!',
    notMe: 'Not me!',
    nextRound: 'Next round',
    seeWinner: 'See the winner',
    wins: '{name} wins!',
    winTogether: '{name} win together!',
    points: '{n} points',
    playAgain: 'Play Again',
    quit: 'Quit this game?',
    lookFor: 'Whom the Police look for',
    lookForOptions: {
      turns: { title: 'Taking turns', text: 'The Thief in one round, the Robber in the next.' },
      chor: { title: 'Always the Thief', text: 'The Robber is never hunted, but can be blamed by mistake.' },
    },
    takeChit: 'Take paper {n}',
    takenBy: 'Paper {n}, taken by {name}',
    accuse: 'Accuse {name}',
    total: 'Total',
  },
  bn: {
    roles: { babu: 'বাবু', police: 'পুলিশ', dakat: 'ডাকাত', chor: 'চোর' },
    intro: 'একটা চিরকুট তুলে লুকিয়ে রাখুন। বাবু আর পুলিশ নিজেদেরটা দেখাবে। পুলিশ কি চোর ধরতে পারবে?',
    facts: ['১–৪ জন', 'খালি জায়গায় কম্পিউটার', 'এক ফোনেই', 'ইন্টারনেট ছাড়াও চলে'],
    newGame: 'নতুন খেলা',
    continueGame: 'আগেরটা চালান',
    back: 'ফিরে যান',
    setup: 'খেলা সাজান',
    rounds: 'রাউন্ড',
    start: 'খেলা শুরু',
    player: 'খেলোয়াড় {n}',
    computer: 'কম্পিউটার {n}',
    nameOf: 'খেলোয়াড় {n}-এর নাম',
    take: '{name}, একটা চিরকুট তুলুন',
    takes: '{name} চিরকুট তুলছে',
    takeAlone: 'খুলতে একটায় চাপুন।',
    takeSecret: 'এখন শুধু {name} ফোন দেখবে।',
    computerFair: 'কম্পিউটারও অন্যদের চিরকুট দেখতে পায় না।',
    round: { chor: 'রাউন্ড {n}/{total}: পুলিশ চোর খুঁজছে', dakat: 'রাউন্ড {n}/{total}: পুলিশ ডাকাত খুঁজছে' },
    youAre: {
      babu: '{name}, আপনি বাবু',
      police: '{name}, আপনি পুলিশ',
      dakat: '{name}, আপনি ডাকাত',
      chor: '{name}, আপনি চোর',
    },
    safe: 'আপনার ভয় নেই। আপনি চিরকুট দেখাবেন।',
    youLookFor: { chor: 'আপনাকে চোর খুঁজতে হবে।', dakat: 'আপনাকে ডাকাত খুঁজতে হবে।' },
    hunted: 'পুলিশ আপনাকেই খুঁজছে। মুখ দেখে যেন বোঝা না যায়!',
    notYou: { chor: 'পুলিশ চোর খুঁজছে, আপনাকে নয়।', dakat: 'পুলিশ ডাকাত খুঁজছে, আপনাকে নয়।' },
    hide: 'চিরকুট লুকান',
    find: { chor: '{name}, চোর ধরুন!', dakat: '{name}, ডাকাত ধরুন!' },
    showAll: 'ফোনটা সবাইকে দেখান, তারপর যাকে সন্দেহ হয় তার চিরকুটে চাপুন।',
    thinking: '{name} ভাবছে…',
    scoring: { chor: 'ঠিক হলে পুলিশ ৮০, চোর ০। ভুল হলে পুলিশ ০।', dakat: 'ঠিক হলে পুলিশ ৮০, ডাকাত ০। ভুল হলে পুলিশ ০।' },
    found: { chor: '{name} চোর ধরেছে!', dakat: '{name} ডাকাত ধরেছে!' },
    nothing: 'এই রাউন্ডে {name} কিছুই পেল না।',
    escaped: { chor: 'ভুল! চোর পালিয়েছে', dakat: 'ভুল! ডাকাত পালিয়েছে' },
    itWas: 'আসলে ছিল {name}। পুলিশ কিছুই পেল না।',
    caught: 'ধরা!',
    notMe: 'আমি না!',
    nextRound: 'পরের রাউন্ড',
    seeWinner: 'কে জিতল দেখুন',
    wins: '{name} জিতেছে!',
    winTogether: '{name} একসঙ্গে জিতেছে!',
    points: '{n} পয়েন্ট',
    playAgain: 'আবার খেলুন',
    quit: 'এই খেলা ছেড়ে দেবেন?',
    lookFor: 'পুলিশ কাকে খুঁজবে',
    lookForOptions: {
      turns: { title: 'পালা করে', text: 'এক রাউন্ডে চোর, পরের রাউন্ডে ডাকাত।' },
      chor: { title: 'সব সময় চোর', text: 'ডাকাতকে কেউ খোঁজে না, তবে ভুল করে তাকেও ধরা হতে পারে।' },
    },
    takeChit: '{n} নম্বর চিরকুট তুলুন',
    takenBy: '{n} নম্বর চিরকুট {name} নিয়েছে',
    accuse: '{name}-কে ধরুন',
    total: 'মোট',
  },
  es: {
    roles: { babu: 'Señor', police: 'Policía', dakat: 'Bandido', chor: 'Ladrón' },
    intro:
      'Toma un papelito doblado y guárdalo en secreto. El Señor y la Policía enseñan el suyo. ¿Encontrará la Policía al Ladrón?',
    facts: ['1–4 personas', 'La máquina ocupa los sitios libres', 'Un teléfono', 'Funciona sin internet'],
    newGame: 'Nueva partida',
    continueGame: 'Continuar',
    back: 'Atrás',
    setup: 'Preparar partida',
    rounds: 'Rondas',
    start: 'Empezar',
    player: 'Jugador {n}',
    computer: 'Máquina {n}',
    nameOf: 'Nombre del jugador {n}',
    take: '{name}, toma un papelito',
    takes: '{name} toma un papelito',
    takeAlone: 'Toca uno para abrirlo.',
    takeSecret: 'Ahora solo {name} puede mirar el teléfono.',
    computerFair: 'La máquina tampoco puede ver los demás.',
    round: {
      chor: 'Ronda {n} de {total}: la Policía busca al Ladrón',
      dakat: 'Ronda {n} de {total}: la Policía busca al Bandido',
    },
    youAre: {
      babu: '{name}, eres el Señor',
      police: '{name}, eres la Policía',
      dakat: '{name}, eres el Bandido',
      chor: '{name}, eres el Ladrón',
    },
    safe: 'No corres peligro. Enseñarás tu papelito.',
    youLookFor: { chor: 'Tendrás que buscar al Ladrón.', dakat: 'Tendrás que buscar al Bandido.' },
    hunted: 'La Policía te busca. ¡Que no se te note!',
    notYou: { chor: 'La Policía busca al Ladrón, no a ti.', dakat: 'La Policía busca al Bandido, no a ti.' },
    hide: 'Esconder mi papelito',
    find: { chor: '{name}, ¡encuentra al Ladrón!', dakat: '{name}, ¡encuentra al Bandido!' },
    showAll: 'Enseña el teléfono a todos y toca a quien creas que es.',
    thinking: '{name} está pensando…',
    scoring: {
      chor: 'Si acierta: Policía 80, Ladrón 0. Si falla: Policía 0.',
      dakat: 'Si acierta: Policía 80, Bandido 0. Si falla: Policía 0.',
    },
    found: { chor: '¡{name} encontró al Ladrón!', dakat: '¡{name} encontró al Bandido!' },
    nothing: '{name} no gana nada en esta ronda.',
    escaped: { chor: '¡No! El Ladrón se escapó', dakat: '¡No! El Bandido se escapó' },
    itWas: 'Era {name}. La Policía no gana nada.',
    caught: '¡Te pillé!',
    notMe: '¡Yo no!',
    nextRound: 'Siguiente ronda',
    seeWinner: 'Ver quién gana',
    wins: '¡Gana {name}!',
    winTogether: '¡Empate! Ganan {name}',
    points: '{n} puntos',
    playAgain: 'Jugar otra vez',
    quit: '¿Dejar esta partida?',
    lookFor: 'A quién busca la Policía',
    lookForOptions: {
      turns: { title: 'Por turnos', text: 'En una ronda al Ladrón, en la siguiente al Bandido.' },
      chor: { title: 'Siempre al Ladrón', text: 'Al Bandido nadie lo busca, pero pueden culparlo por error.' },
    },
    takeChit: 'Tomar el papelito {n}',
    takenBy: 'Papelito {n}, de {name}',
    accuse: 'Acusar a {name}',
    total: 'Total',
  },
  pt: {
    roles: { babu: 'Senhor', police: 'Polícia', dakat: 'Bandido', chor: 'Ladrão' },
    intro:
      'Pegue um papel dobrado e guarde segredo. O Senhor e a Polícia mostram o seu. Será que a Polícia encontra o Ladrão?',
    facts: ['1–4 pessoas', 'O computador ocupa os lugares vazios', 'Um telefone', 'Funciona sem internet'],
    newGame: 'Novo jogo',
    continueGame: 'Continuar',
    back: 'Voltar',
    setup: 'Preparar jogo',
    rounds: 'Rodadas',
    start: 'Começar',
    player: 'Jogador {n}',
    computer: 'Robô {n}',
    nameOf: 'Nome do jogador {n}',
    take: '{name}, pegue um papel',
    takes: '{name} pega um papel',
    takeAlone: 'Toque em um para abrir.',
    takeSecret: 'Agora só {name} pode olhar o telefone.',
    computerFair: 'O computador também não vê os outros.',
    round: {
      chor: 'Rodada {n} de {total}: a Polícia procura o Ladrão',
      dakat: 'Rodada {n} de {total}: a Polícia procura o Bandido',
    },
    youAre: {
      babu: '{name}, você é o Senhor',
      police: '{name}, você é a Polícia',
      dakat: '{name}, você é o Bandido',
      chor: '{name}, você é o Ladrão',
    },
    safe: 'Você não corre perigo. Vai mostrar o seu papel.',
    youLookFor: { chor: 'Você vai procurar o Ladrão.', dakat: 'Você vai procurar o Bandido.' },
    hunted: 'A Polícia procura você. Não deixe ninguém perceber!',
    notYou: { chor: 'A Polícia procura o Ladrão, não você.', dakat: 'A Polícia procura o Bandido, não você.' },
    hide: 'Esconder meu papel',
    find: { chor: '{name}, encontre o Ladrão!', dakat: '{name}, encontre o Bandido!' },
    showAll: 'Mostre o telefone a todos e toque em quem você acha que é.',
    thinking: '{name} está pensando…',
    scoring: {
      chor: 'Se acertar: Polícia 80, Ladrão 0. Se errar: Polícia 0.',
      dakat: 'Se acertar: Polícia 80, Bandido 0. Se errar: Polícia 0.',
    },
    found: { chor: '{name} encontrou o Ladrão!', dakat: '{name} encontrou o Bandido!' },
    nothing: '{name} não ganha nada nesta rodada.',
    escaped: { chor: 'Errado! O Ladrão escapou', dakat: 'Errado! O Bandido escapou' },
    itWas: 'Era {name}. A Polícia não ganha nada.',
    caught: 'Peguei!',
    notMe: 'Eu não!',
    nextRound: 'Próxima rodada',
    seeWinner: 'Ver quem ganhou',
    wins: '{name} venceu!',
    winTogether: 'Empate! Venceram {name}',
    points: '{n} pontos',
    playAgain: 'Jogar de novo',
    quit: 'Sair deste jogo?',
    lookFor: 'Quem a Polícia procura',
    lookForOptions: {
      turns: { title: 'Um de cada vez', text: 'Em uma rodada o Ladrão, na seguinte o Bandido.' },
      chor: { title: 'Sempre o Ladrão', text: 'Ninguém procura o Bandido, mas ele pode ser acusado por engano.' },
    },
    takeChit: 'Pegar o papel {n}',
    takenBy: 'Papel {n}, de {name}',
    accuse: 'Acusar {name}',
    total: 'Total',
  },
  hi: {
    roles: { babu: 'बाबू', police: 'पुलिस', dakat: 'डाकू', chor: 'चोर' },
    intro: 'एक मुड़ी हुई पर्ची उठाएँ और छिपाकर रखें। बाबू और पुलिस अपनी पर्ची दिखाते हैं। क्या पुलिस चोर को पकड़ पाएगी?',
    facts: ['1–4 लोग', 'ख़ाली जगह पर कंप्यूटर', 'एक फ़ोन', 'बिना इंटरनेट भी'],
    newGame: 'नया खेल',
    continueGame: 'जारी रखें',
    back: 'वापस',
    setup: 'खेल की तैयारी',
    rounds: 'राउंड',
    start: 'खेल शुरू करें',
    player: 'खिलाड़ी {n}',
    computer: 'कंप्यूटर {n}',
    nameOf: 'खिलाड़ी {n} का नाम',
    take: '{name}, एक पर्ची उठाएँ',
    takes: '{name} की बारी: पर्ची उठाना',
    takeAlone: 'खोलने के लिए किसी एक को छुएँ।',
    takeSecret: 'अभी सिर्फ़ {name} फ़ोन देखे।',
    computerFair: 'कंप्यूटर भी दूसरों की पर्ची नहीं देख सकता।',
    round: { chor: 'राउंड {n}/{total}: पुलिस चोर को ढूँढ रही है', dakat: 'राउंड {n}/{total}: पुलिस डाकू को ढूँढ रही है' },
    youAre: {
      babu: '{name}, आप बाबू हैं',
      police: '{name}, आप पुलिस हैं',
      dakat: '{name}, आप डाकू हैं',
      chor: '{name}, आप चोर हैं',
    },
    safe: 'आपको कोई ख़तरा नहीं। आप अपनी पर्ची दिखाएँगे।',
    youLookFor: { chor: 'आपको चोर ढूँढना है।', dakat: 'आपको डाकू ढूँढना है।' },
    hunted: 'पुलिस आपको ही ढूँढ रही है। चेहरे से पता न चलने दें!',
    notYou: { chor: 'पुलिस चोर को ढूँढ रही है, आपको नहीं।', dakat: 'पुलिस डाकू को ढूँढ रही है, आपको नहीं।' },
    hide: 'पर्ची छिपाएँ',
    find: { chor: '{name}, चोर को पकड़ें!', dakat: '{name}, डाकू को पकड़ें!' },
    showAll: 'फ़ोन सबको दिखाएँ, फिर जिस पर शक हो उसकी पर्ची छुएँ।',
    thinking: '{name} सोच में है…',
    scoring: { chor: 'सही: पुलिस 80, चोर 0। ग़लत: पुलिस 0।', dakat: 'सही: पुलिस 80, डाकू 0। ग़लत: पुलिस 0।' },
    found: { chor: '{name} ने चोर पकड़ लिया!', dakat: '{name} ने डाकू पकड़ लिया!' },
    nothing: 'इस राउंड में {name} को कुछ नहीं मिला।',
    escaped: { chor: 'ग़लत! चोर भाग गया', dakat: 'ग़लत! डाकू भाग गया' },
    itWas: 'असल में {name}। पुलिस को कुछ नहीं मिला।',
    caught: 'पकड़ लिया!',
    notMe: 'मैं नहीं!',
    nextRound: 'अगला राउंड',
    seeWinner: 'विजेता देखें',
    wins: '{name} की जीत!',
    winTogether: '{name} की बराबर जीत!',
    points: '{n} अंक',
    playAgain: 'फिर से खेलें',
    quit: 'यह खेल छोड़ें?',
    lookFor: 'पुलिस किसे ढूँढे',
    lookForOptions: {
      turns: { title: 'बारी-बारी से', text: 'एक राउंड में चोर, अगले में डाकू।' },
      chor: { title: 'हमेशा चोर को', text: 'डाकू को कोई नहीं ढूँढता, पर ग़लती से वह भी पकड़ा जा सकता है।' },
    },
    takeChit: 'पर्ची {n} उठाएँ',
    takenBy: 'पर्ची {n}, {name} के पास',
    accuse: '{name} को पकड़ें',
    total: 'कुल',
  },
};

/** The original role names, shown small where the role itself is translated. */
const ORIGINAL: Record<Role, string | null> = { babu: 'Babu', police: null, dakat: 'Dakat', chor: 'Chor' };

/** The game's texts in the site's language. */
export function useTexts() {
  const { lang, num } = useText();
  return useMemo(() => {
    const s = TEXTS[lang];
    const fill = (text: string, vars: Record<string, string | number>) =>
      text.replace(/\{(\w+)\}/g, (_, key: string) => (typeof vars[key] === 'number' ? num(vars[key]) : vars[key]));
    const defaultName = (player: Player, kind: Seat['kind']) =>
      fill(kind === 'human' ? s.player : s.computer, { n: player + 1 });
    /** The role as it was first called, or null where that adds nothing. */
    const original = (role: Role) => (lang === 'bn' || lang === 'hi' ? null : ORIGINAL[role]);
    return { s, fill, num, defaultName, original };
  }, [lang, num]);
}
