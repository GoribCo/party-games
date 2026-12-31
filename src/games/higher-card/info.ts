import type { GameInfo } from '../types';

export const higherCard = {
  slug: 'higher-card',
  name: 'Higher Card',
  bangla: 'বড় কার্ড',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Everybody turns a card. The highest takes them all!',
      rules: [
        'In every round, everybody turns a card from 1 to 10. One tap turns them all.',
        'The highest card takes all cards on the table.',
        'If the highest cards are equal, those players turn another card, and the winner takes everything.',
        'After the last round, most cards wins.',
      ],
    },
    bn: {
      about: 'সবাই একটা কার্ড উল্টায়। যার কার্ড বড়, সে সব নেয়!',
      rules: [
        'প্রতি রাউন্ডে সবাই ১ থেকে ১০-এর একটা কার্ড উল্টায়। একবার ছুঁলেই সবগুলো উল্টে যায়।',
        'সবচেয়ে বড় কার্ড টেবিলের সব কার্ড পায়।',
        'সবচেয়ে বড় কার্ড সমান হলে ওই খেলোয়াড়েরা আরেকটা করে উল্টায়, আর যে জেতে, সে সব পায়।',
        'শেষ রাউন্ডের পর যার কার্ড বেশি, সে জেতে।',
      ],
    },
    es: {
      name: 'La carta más alta',
      about: 'Cada persona da la vuelta a una carta. ¡La más alta se las lleva todas!',
      rules: [
        'En cada ronda, cada persona da la vuelta a una carta del 1 al 10. Con un toque se giran todas.',
        'La carta más alta se lleva todas las cartas de la mesa.',
        'Si las más altas son iguales, esas personas sacan otra carta, y quien gane se lo lleva todo.',
        'Después de la última ronda, gana quien tiene más cartas.',
      ],
    },
    pt: {
      name: 'Carta mais alta',
      about: 'Cada pessoa vira uma carta. A maior leva todas!',
      rules: [
        'Em cada rodada, cada pessoa vira uma carta de 1 a 10. Um toque vira todas.',
        'A carta mais alta leva todas as cartas da mesa.',
        'Se as mais altas são iguais, essas pessoas viram outra carta, e quem vencer leva tudo.',
        'Depois da última rodada, vence quem tiver mais cartas.',
      ],
    },
    hi: {
      name: 'बड़ा कार्ड',
      about: 'हर कोई एक कार्ड पलटता है। सबसे बड़ा सब ले जाता है!',
      rules: [
        'हर राउंड में सब 1 से 10 का एक कार्ड पलटते हैं। एक बार छूने से सब पलट जाते हैं।',
        'सबसे बड़ा कार्ड मेज़ के सारे कार्ड ले जाता है।',
        'सबसे बड़े कार्ड बराबर हों तो वे खिलाड़ी एक और कार्ड पलटते हैं, और जीतने वाला सब ले जाता है।',
        'आख़िरी राउंड के बाद जिसके पास ज़्यादा कार्ड हों, वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
