import type { GameInfo } from '../types';

export const plusOrMinus = {
  slug: 'plus-or-minus',
  name: 'Plus or Minus',
  bangla: 'যোগ না বিয়োগ',
  players: { min: 2, max: 6 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Add two cards or take one away, and cross out all your numbers.',
      rules: [
        'Everybody has the numbers from 1 to 6, or from 1 to 9.',
        'On your turn, draw two cards. Add them, or take the smaller one away from the larger one.',
        'Cross out the number you get. With 4 and 2 that is 6 or 2: you choose.',
        'If neither of the two numbers is left on your board, the turn passes on.',
        'Who crosses out every number first wins. The round is always finished, so several players can win together.',
      ],
    },
    bn: {
      about: 'দুটো কার্ড যোগ করুন বা বিয়োগ, আর নিজের সব সংখ্যা কাটুন।',
      rules: [
        'সবার কাছে ১ থেকে ৬, অথবা ১ থেকে ৯ পর্যন্ত সংখ্যা আছে।',
        'নিজের পালায় দুটো কার্ড তুলুন। যোগ করুন, অথবা বড়টা থেকে ছোটটা বিয়োগ করুন।',
        'যে সংখ্যা পেলেন, সেটা কাটুন। ৪ আর ২ থেকে হয় ৬ বা ২: কোনটা, আপনি ঠিক করবেন।',
        'দুটো সংখ্যার কোনোটাই বোর্ডে না থাকলে পালা চলে যায়।',
        'যে আগে সব সংখ্যা কাটে, সে জেতে। রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Más o menos',
      about: 'Suma o resta dos cartas y tacha todos tus números.',
      rules: [
        'Cada persona tiene los números del 1 al 6, o del 1 al 9.',
        'En tu turno, roba dos cartas. Súmalas, o resta la menor de la mayor.',
        'Tacha el número que te sale. Con 4 y 2 es 6 o 2: tú eliges.',
        'Si ninguno de los dos números queda en tu tablero, pasa el turno.',
        'Gana quien tacha antes todos los números. La ronda siempre se termina, así que pueden ganar varios juntos.',
      ],
    },
    pt: {
      name: 'Mais ou menos',
      about: 'Some ou subtraia duas cartas e risque todos os seus números.',
      rules: [
        'Cada pessoa tem os números de 1 a 6, ou de 1 a 9.',
        'Na sua vez, compre duas cartas. Some as duas, ou tire a menor da maior.',
        'Risque o número que deu. Com 4 e 2 é 6 ou 2: você escolhe.',
        'Se nenhum dos dois números sobrou no seu tabuleiro, a vez passa.',
        'Vence quem riscar todos os números primeiro. A rodada sempre termina, então vários podem vencer juntos.',
      ],
    },
    hi: {
      name: 'जोड़ या घटाव',
      about: 'दो कार्ड जोड़ें या घटाएँ, और अपने सारे अंक काटें।',
      rules: [
        'हर किसी के पास 1 से 6, या 1 से 9 तक के अंक हैं।',
        'अपनी बारी में दो कार्ड निकालें। उन्हें जोड़ें, या बड़े में से छोटा घटाएँ।',
        'जो अंक मिले, उसे काटें। 4 और 2 से 6 या 2 बनता है: आप चुनें।',
        'दोनों में से कोई अंक आपके बोर्ड पर न बचा हो, तो बारी आगे जाती है।',
        'जो सबसे पहले सारे अंक काटे, वह जीतता है। राउंड हमेशा पूरा होता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
