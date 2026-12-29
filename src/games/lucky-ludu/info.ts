import type { GameInfo } from '../types';

export const luckyLudu = {
  slug: 'lucky-ludu',
  name: 'Lucky Ludu',
  bangla: 'লাকি লুডু',
  players: { min: 2, max: 6 },
  text: {
    en: {
      about: 'Roll the dice and be the first to cover every number. Pure luck.',
      rules: [
        'Roll the dice and cover that number on your board.',
        'If you covered one, roll again. If it was already covered, your turn ends.',
        'The first player to cover the whole board wins. Choose 1 to 6 sets of numbers.',
      ],
    },
    bn: {
      about: 'ছক্কা মারুন আর সবার আগে সব সংখ্যা ঢেকে ফেলুন। পুরোটাই ভাগ্য।',
      rules: [
        'ছক্কা মারুন আর বোর্ডে সেই সংখ্যাটা ঢেকে দিন।',
        'একটা ঢাকতে পারলে আবার মারুন। আগেই ঢাকা থাকলে আপনার পালা শেষ।',
        'যে আগে পুরো বোর্ড ঢাকবে, সে জিতবে। ১ থেকে ৬ সেট সংখ্যা বেছে নিন।',
      ],
    },
    es: {
      about: 'Tira el dado y cubre todos los números antes que nadie. Pura suerte.',
      rules: [
        'Tira el dado y cubre ese número en tu tablero.',
        'Si cubres uno, tira otra vez. Si ya estaba cubierto, termina tu turno.',
        'Gana quien cubre primero todo el tablero. Elige de 1 a 6 series de números.',
      ],
    },
    pt: {
      about: 'Jogue o dado e cubra todos os números antes dos outros. Pura sorte.',
      rules: [
        'Jogue o dado e cubra esse número no seu tabuleiro.',
        'Se você cobriu um, jogue de novo. Se ele já estava coberto, sua vez termina.',
        'Vence quem cobrir primeiro o tabuleiro inteiro. Escolha de 1 a 6 séries de números.',
      ],
    },
    hi: {
      about: 'पासा फेंकें और सबसे पहले सारे अंक ढकें। बस क़िस्मत का खेल।',
      rules: [
        'पासा फेंकें और अपने बोर्ड पर वह अंक ढक दें।',
        'अंक ढक गया, तो फिर फेंकें। पहले से ढका था, तो आपकी बारी ख़त्म।',
        'जो पहले पूरा बोर्ड ढक दे, वह जीतता है। अंकों के 1 से 6 सेट चुनें।',
      ],
    },
  },
} as const satisfies GameInfo;
