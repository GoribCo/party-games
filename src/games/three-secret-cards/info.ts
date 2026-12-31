import type { GameInfo } from '../types';

export const threeSecretCards = {
  slug: 'three-secret-cards',
  name: 'Three Secret Cards',
  bangla: 'তিন গোপন কার্ড',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 8,
  trains: ['numbers', 'memory'],
  text: {
    en: {
      about: 'Nobody knows their own cards. Who ends up with the highest total?',
      rules: [
        'Everybody has three or four face-down cards, 1 to 10. Nobody looks at them, not even their owner.',
        'On your turn, draw a card in secret. Swap it with one of your cards, or throw it away.',
        'A card that is thrown away is shown to everybody. The cards that you put down stay face down, so remember them!',
        'There is one round more than you have cards. Then all cards are turned over, and the highest total wins.',
      ],
    },
    bn: {
      about: 'নিজের কার্ড কেউ জানে না। শেষে কার যোগফল সবচেয়ে বড়?',
      rules: [
        'সবার তিন বা চারটা উল্টানো কার্ড, ১ থেকে ১০। কেউ দেখে না, যার কার্ড সেও না।',
        'নিজের পালায় গোপনে একটা কার্ড তুলুন। নিজের কোনো কার্ডের সাথে বদলান, অথবা ফেলে দিন।',
        'যে কার্ড ফেলা হয়, সেটা সবাই দেখে। আপনি যা রাখেন তা উল্টোই থাকে, তাই মনে রাখুন!',
        'আপনার যতগুলো কার্ড, তার চেয়ে একটা রাউন্ড বেশি। তারপর সব কার্ড উল্টানো হয়, আর যার যোগফল বড়, সে জেতে।',
      ],
    },
    es: {
      name: 'Tres cartas secretas',
      about: 'Nadie conoce sus propias cartas. ¿Quién tendrá la suma más alta?',
      rules: [
        'Cada persona tiene tres o cuatro cartas boca abajo, del 1 al 10. Nadie las mira, ni siquiera su dueño.',
        'En tu turno, roba una carta en secreto. Cámbiala por una de las tuyas o descártala.',
        'La carta descartada la ven todos. Las que pones quedan boca abajo, ¡así que recuérdalas!',
        'Hay una ronda más que cartas. Después se da la vuelta a todas, y gana la suma más alta.',
      ],
    },
    pt: {
      name: 'Três cartas secretas',
      about: 'Ninguém conhece as próprias cartas. Quem terá a maior soma?',
      rules: [
        'Cada pessoa tem três ou quatro cartas viradas para baixo, de 1 a 10. Ninguém olha, nem o dono.',
        'Na sua vez, compre uma carta em segredo. Troque por uma das suas ou jogue fora.',
        'A carta jogada fora todos veem. As que você põe ficam viradas para baixo, então lembre!',
        'Há uma rodada a mais que o número de cartas. Depois todas são viradas, e a maior soma vence.',
      ],
    },
    hi: {
      name: 'तीन छिपे कार्ड',
      about: 'अपने कार्ड कोई नहीं जानता। आख़िर में किसका जोड़ सबसे बड़ा होगा?',
      rules: [
        'सबके पास तीन या चार उल्टे कार्ड हैं, 1 से 10। कोई उन्हें नहीं देखता, उनका मालिक भी नहीं।',
        'अपनी बारी में छिपाकर एक कार्ड निकालें। उसे अपने किसी कार्ड से बदलें या फेंक दें।',
        'फेंका हुआ कार्ड सब देखते हैं। जो आप रखते हैं वह उल्टा रहता है, इसलिए याद रखें!',
        'जितने कार्ड हैं, उससे एक राउंड ज़्यादा होता है। फिर सारे कार्ड पलटे जाते हैं, और सबसे बड़ा जोड़ जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
