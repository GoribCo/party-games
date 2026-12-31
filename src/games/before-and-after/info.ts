import type { GameInfo } from '../types';

export const beforeAndAfter = {
  slug: 'before-and-after',
  name: 'Before and After',
  bangla: 'আগে আর পরে',
  players: { min: 2, max: 4 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Which number comes before, which one after? Fill your board first.',
      rules: [
        'Everybody has a board with numbers in the middle and an empty place on each side.',
        'On your turn, draw a card. Put it on the left if it comes just before a number, or on the right if it comes just after.',
        'A 3 goes on the right of the 2, or on the left of the 4. You choose.',
        'If there is no place left for your card, it is gone.',
        'The first full board wins. The round is always finished, so several players can win together.',
      ],
    },
    bn: {
      about: 'কোন সংখ্যা আগে, কোনটা পরে? সবার আগে নিজের বোর্ড ভরুন।',
      rules: [
        'সবার একটা করে বোর্ড আছে: মাঝখানে সংখ্যা, দুই পাশে খালি জায়গা।',
        'নিজের পালায় একটা কার্ড তুলুন। কোনো সংখ্যার ঠিক আগে এলে বাঁয়ে বসান, ঠিক পরে এলে ডানে।',
        '৩ বসে ২-এর ডানে, অথবা ৪-এর বাঁয়ে। কোনটা, আপনি ঠিক করবেন।',
        'কার্ডের জায়গা না থাকলে সেটা বাদ।',
        'যার বোর্ড আগে ভরে, সে জেতে। রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Antes y después',
      about: '¿Qué número va antes y cuál después? Llena tu tablero el primero.',
      rules: [
        'Cada persona tiene un tablero con números en el centro y un sitio vacío a cada lado.',
        'En tu turno, roba una carta. Ponla a la izquierda si va justo antes de un número, o a la derecha si va justo después.',
        'Un 3 va a la derecha del 2 o a la izquierda del 4. Tú eliges.',
        'Si no queda sitio para tu carta, se pierde.',
        'Gana el primer tablero lleno. La ronda siempre se termina, así que pueden ganar varios juntos.',
      ],
    },
    pt: {
      name: 'Antes e depois',
      about: 'Que número vem antes e qual vem depois? Encha seu tabuleiro primeiro.',
      rules: [
        'Cada pessoa tem um tabuleiro com números no meio e um lugar vazio de cada lado.',
        'Na sua vez, compre uma carta. Ponha à esquerda se ela vem logo antes de um número, ou à direita se vem logo depois.',
        'Um 3 fica à direita do 2 ou à esquerda do 4. Você escolhe.',
        'Se não há mais lugar para a carta, ela sai do jogo.',
        'O primeiro tabuleiro cheio vence. A rodada sempre termina, então vários podem vencer juntos.',
      ],
    },
    hi: {
      name: 'पहले और बाद',
      about: 'कौन-सा अंक पहले आता है, कौन-सा बाद में? सबसे पहले अपना बोर्ड भरें।',
      rules: [
        'हर किसी का एक बोर्ड है: बीच में अंक, और दोनों तरफ़ ख़ाली जगह।',
        'अपनी बारी में एक कार्ड निकालें। वह किसी अंक के ठीक पहले आता हो तो बाएँ रखें, ठीक बाद आता हो तो दाएँ।',
        '3, 2 के दाएँ या 4 के बाएँ आता है। आप चुनें।',
        'कार्ड के लिए जगह न बची हो, तो वह गया।',
        'जिसका बोर्ड पहले भरे, वह जीतता है। राउंड हमेशा पूरा होता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
