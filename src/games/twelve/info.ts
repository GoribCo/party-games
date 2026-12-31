import type { GameInfo } from '../types';

export const twelve = {
  slug: 'twelve',
  name: 'Twelve',
  bangla: 'বারো',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Two dice, twelve numbers: take both, or add them up.',
      rules: [
        'Everybody has the numbers 1 to 12.',
        'On your turn, roll two dice. Cross out both numbers you see, or cross out their sum. You choose.',
        'The numbers 7 to 12 can only be reached with a sum.',
        'If everything you could cross out is gone already, your turn is over.',
        'The game ends with a full board, or after 12 rounds. Most numbers crossed out wins.',
      ],
    },
    bn: {
      about: 'দুটো ছক্কা, বারোটা সংখ্যা: দুটোই নিন, অথবা যোগ করুন।',
      rules: [
        'সবার কাছে ১ থেকে ১২ পর্যন্ত সংখ্যা আছে।',
        'নিজের পালায় দুটো ছক্কা চালুন। যে দুটো সংখ্যা উঠল সেগুলো কাটুন, অথবা তাদের যোগফল কাটুন। আপনি ঠিক করবেন।',
        '৭ থেকে ১২ শুধু যোগফল দিয়েই পাওয়া যায়।',
        'যা কাটতে পারতেন সব আগেই কাটা থাকলে পালা শেষ।',
        'বোর্ড পুরো কাটা হলে, অথবা ১২ রাউন্ড পরে খেলা শেষ। যার বেশি সংখ্যা কাটা, সে জেতে।',
      ],
    },
    es: {
      name: 'Doce',
      about: 'Dos dados, doce números: táchalos o súmalos.',
      rules: [
        'Cada persona tiene los números del 1 al 12.',
        'En tu turno, tira dos dados. Tacha los dos números que salen o tacha su suma. Tú eliges.',
        'Los números del 7 al 12 solo se consiguen con una suma.',
        'Si ya está tachado todo lo que podrías tachar, tu turno termina.',
        'El juego termina con un tablero completo o después de 12 rondas. Gana quien ha tachado más números.',
      ],
    },
    pt: {
      name: 'Doze',
      about: 'Dois dados, doze números: risque os dois ou some.',
      rules: [
        'Cada pessoa tem os números de 1 a 12.',
        'Na sua vez, jogue dois dados. Risque os dois números que saíram ou risque a soma deles. Você escolhe.',
        'Os números de 7 a 12 só saem com uma soma.',
        'Se tudo o que você poderia riscar já está riscado, sua vez acaba.',
        'O jogo termina com um tabuleiro completo ou depois de 12 rodadas. Vence quem riscou mais números.',
      ],
    },
    hi: {
      name: 'बारह',
      about: 'दो पासे, बारह अंक: दोनों लें या जोड़ लें।',
      rules: [
        'हर किसी के पास 1 से 12 तक के अंक हैं।',
        'अपनी बारी में दो पासे फेंकें। जो दो अंक आएँ उन्हें काटें, या उनके जोड़ को काटें। आप चुनें।',
        '7 से 12 तक के अंक सिर्फ़ जोड़ से मिलते हैं।',
        'जो काट सकते थे वह सब पहले से कटा हो, तो बारी ख़त्म।',
        'पूरा बोर्ड कटने पर या 12 राउंड के बाद खेल ख़त्म होता है। जिसके ज़्यादा अंक कटे हों, वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
