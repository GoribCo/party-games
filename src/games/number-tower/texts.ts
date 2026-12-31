import type { Lang } from '@/i18n/strings';

const en = {
  intro: 'Every floor adds a number or takes one away. Build your tower to the top, and see whose number is best!',
  facts: ['2–4 players', 'Plus and minus'],
  rulesOf: {
    up: { title: 'Up and down', text: 'Plus and minus take turns. The highest number at the top wins.' },
    down: { title: 'Down from 100', text: 'Always take away. The lowest number at the top wins.' },
  },
  dealTitle: 'Numbers from',
  deals: {
    dice: { title: 'Two dice', text: 'Their sum, 2 to 12.' },
    cards: { title: 'Cards', text: 'One card, 0 to 9.' },
  },
  start0: { up: 'The number of the first floor counts as plus.', down: 'Everybody starts at 100.' },
  done: { up: 'The highest number wins.', down: 'The lowest number wins.' },
  has: 'Has {n} now',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    intro: 'প্রতিটা তলায় একটা সংখ্যা যোগ হয় বা বিয়োগ হয়। মিনারটা চূড়া পর্যন্ত তুলুন, আর দেখুন কার সংখ্যা সেরা!',
    facts: ['২–৪ জন', 'যোগ আর বিয়োগ'],
    rulesOf: {
      up: { title: 'ওঠা-নামা', text: 'একবার যোগ, একবার বিয়োগ। চূড়ায় যার সংখ্যা বড়, সে জেতে।' },
      down: { title: '১০০ থেকে নিচে', text: 'সবসময় বিয়োগ। চূড়ায় যার সংখ্যা ছোট, সে জেতে।' },
    },
    dealTitle: 'সংখ্যা আসে',
    deals: {
      dice: { title: 'দুটো ছক্কা', text: 'দুটোর যোগফল, ২ থেকে ১২।' },
      cards: { title: 'কার্ড', text: 'একটা কার্ড, ০ থেকে ৯।' },
    },
    start0: { up: 'প্রথম তলার সংখ্যাটা যোগ হয়।', down: 'সবাই ১০০ থেকে শুরু করে।' },
    done: { up: 'সবচেয়ে বড় সংখ্যা জেতে।', down: 'সবচেয়ে ছোট সংখ্যা জেতে।' },
    has: 'এখন আছে {n}',
  },
  es: {
    intro: 'Cada piso suma o resta un número. Construye tu torre hasta arriba y mira quién tiene el mejor número.',
    facts: ['2–4 jugadores', 'Sumar y restar'],
    rulesOf: {
      up: { title: 'Subir y bajar', text: 'Una vez se suma y otra se resta. Gana el número más alto en la cima.' },
      down: { title: 'Desde 100 hacia abajo', text: 'Siempre se resta. Gana el número más bajo en la cima.' },
    },
    dealTitle: 'Los números salen de',
    deals: {
      dice: { title: 'Dos dados', text: 'La suma, de 2 a 12.' },
      cards: { title: 'Cartas', text: 'Una carta, del 0 al 9.' },
    },
    start0: { up: 'El número del primer piso se suma.', down: 'Todos empiezan en 100.' },
    done: { up: 'Gana el número más alto.', down: 'Gana el número más bajo.' },
    has: 'Ahora tiene {n}',
  },
  pt: {
    intro: 'Cada andar soma ou tira um número. Construa sua torre até o topo e veja quem tem o melhor número!',
    facts: ['2–4 jogadores', 'Mais e menos'],
    rulesOf: {
      up: { title: 'Sobe e desce', text: 'Uma vez soma, outra vez tira. O maior número no topo vence.' },
      down: { title: 'De 100 para baixo', text: 'Sempre tira. O menor número no topo vence.' },
    },
    dealTitle: 'Os números vêm de',
    deals: {
      dice: { title: 'Dois dados', text: 'A soma deles, de 2 a 12.' },
      cards: { title: 'Cartas', text: 'Uma carta, de 0 a 9.' },
    },
    start0: { up: 'O número do primeiro andar é somado.', down: 'Todos começam com 100.' },
    done: { up: 'O maior número vence.', down: 'O menor número vence.' },
    has: 'Agora tem {n}',
  },
  hi: {
    intro: 'हर मंज़िल पर एक अंक जुड़ता है या घटता है। अपनी मीनार ऊपर तक बनाएँ और देखें किसका अंक सबसे अच्छा है!',
    facts: ['2–4 खिलाड़ी', 'जोड़ और घटाव'],
    rulesOf: {
      up: { title: 'ऊपर-नीचे', text: 'एक बार जोड़, एक बार घटाव। चोटी पर सबसे बड़ा अंक जीतता है।' },
      down: { title: '100 से नीचे', text: 'हमेशा घटाना है। चोटी पर सबसे छोटा अंक जीतता है।' },
    },
    dealTitle: 'अंक कहाँ से आएँ',
    deals: {
      dice: { title: 'दो पासे', text: 'दोनों का जोड़, 2 से 12।' },
      cards: { title: 'कार्ड', text: 'एक कार्ड, 0 से 9।' },
    },
    start0: { up: 'पहली मंज़िल का अंक जुड़ता है।', down: 'सब 100 से शुरू करते हैं।' },
    done: { up: 'सबसे बड़ा अंक जीतता है।', down: 'सबसे छोटा अंक जीतता है।' },
    has: 'अभी {n} है',
  },
};
