import type { GameInfo } from '../types';

export const oddAndEven = {
  slug: 'odd-and-even',
  name: 'Odd and Even',
  bangla: 'জোড় বিজোড়',
  players: { min: 2, max: 2 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'One player is odd, the other is even. Every card colors a circle, but whose?',
      rules: [
        'Player 1 has the odd numbers 1, 3, 5, 7 and 9. Player 2 has the even numbers 2, 4, 6, 8 and 10.',
        'Take turns drawing a card. It always counts for the side it belongs to, no matter who drew it.',
        'An odd card colors a circle in the upper triangle, an even card one in the lower triangle.',
        'When your triangle is full, your next card takes the star in the middle, and you win.',
      ],
    },
    bn: {
      about: 'একজন বিজোড়, আরেকজন জোড়। প্রতিটা কার্ডে একটা গোল্লা রং হয়, কিন্তু কার?',
      rules: [
        'খেলোয়াড় ১ বিজোড়: ১, ৩, ৫, ৭, ৯। খেলোয়াড় ২ জোড়: ২, ৪, ৬, ৮, ১০।',
        'পালা করে একটা কার্ড তুলুন। যে-ই তুলুক, কার্ড যে দলের সংখ্যা, সেই দলই পায়।',
        'বিজোড় কার্ডে ওপরের ত্রিভুজে একটা গোল্লা রং হয়, জোড় কার্ডে নিচেরটায়।',
        'আপনার ত্রিভুজ ভরে গেলে পরের কার্ডে মাঝের তারা আপনার, আর আপনি জিতলেন।',
      ],
    },
    es: {
      name: 'Pares e impares',
      about: 'Una persona es impar, la otra es par. Cada carta pinta un círculo, pero ¿de quién?',
      rules: [
        'El jugador 1 tiene los impares: 1, 3, 5, 7 y 9. El jugador 2 tiene los pares: 2, 4, 6, 8 y 10.',
        'Sacad una carta por turnos. Siempre cuenta para el lado al que pertenece, la saque quien la saque.',
        'Una carta impar pinta un círculo del triángulo de arriba; una par, uno del de abajo.',
        'Cuando tu triángulo está lleno, tu siguiente carta se lleva la estrella del centro y ganas.',
      ],
    },
    pt: {
      name: 'Ímpar ou par',
      about: 'Uma pessoa é ímpar, a outra é par. Cada carta pinta um círculo, mas de quem?',
      rules: [
        'O jogador 1 tem os ímpares: 1, 3, 5, 7 e 9. O jogador 2 tem os pares: 2, 4, 6, 8 e 10.',
        'Tirem uma carta por vez. Ela sempre conta para o lado a que pertence, não importa quem tirou.',
        'Uma carta ímpar pinta um círculo do triângulo de cima; uma par, um do triângulo de baixo.',
        'Quando o seu triângulo está cheio, a sua próxima carta leva a estrela do meio e você ganha.',
      ],
    },
    hi: {
      name: 'सम और विषम',
      about: 'एक खिलाड़ी विषम, दूसरा सम। हर पत्ता एक गोला रंगता है, पर किसका?',
      rules: [
        'खिलाड़ी 1 के विषम अंक हैं: 1, 3, 5, 7, 9। खिलाड़ी 2 के सम अंक हैं: 2, 4, 6, 8, 10।',
        'बारी-बारी से एक पत्ता खींचें। खींचे कोई भी, पत्ता हमेशा उसी का होता है जिसका अंक है।',
        'विषम पत्ता ऊपर के त्रिभुज का एक गोला रंगता है, सम पत्ता नीचे के त्रिभुज का।',
        'आपका त्रिभुज भर जाए, तो आपका अगला पत्ता बीच का तारा ले जाता है और आप जीतते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
