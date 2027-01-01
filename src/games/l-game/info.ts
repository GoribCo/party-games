import type { GameInfo } from '../types';

export const lGame = {
  slug: 'l-game',
  name: 'L-Game',
  bangla: 'এল-খেলা',
  players: { min: 2, max: 2 },
  kinds: ['brain'],
  level: 'hard',
  age: 8,
  text: {
    en: {
      about: 'Two big Ls on a tiny board. Move yours so that the other one is stuck!',
      rules: [
        'Each player has one L of four squares. Two round stones belong to nobody.',
        'On your turn, put your L in a new place. You may turn it and flip it over, but it has to fit on free squares.',
        'After that you may move one of the two stones to any free square, or leave them.',
        'Whoever cannot move their L any more loses.',
        'After 40 turns without a winner, the player with more places to go wins.',
      ],
    },
    bn: {
      about: 'ছোট্ট একটা বোর্ডে দুটো বড় এল। নিজেরটা এমন করে রাখুন, যেন অন্যজন আটকে যায়!',
      rules: [
        'প্রত্যেকের একটা করে এল আছে, চার ঘরের। গোল দুটো পাথর কারও নয়।',
        'নিজের পালায় এলটা নতুন জায়গায় রাখুন। ঘোরানো যায়, উল্টানোও যায়, কিন্তু খালি ঘরে আঁটতে হবে।',
        'তারপর চাইলে একটা পাথর যেকোনো খালি ঘরে সরাতে পারেন, না সরালেও চলে।',
        'যে নিজের এল আর সরাতে পারে না, সে হারে।',
        '৪০ পালাতেও কেউ না জিতলে, যার যাওয়ার জায়গা বেশি সে জেতে।',
      ],
    },
    es: {
      name: 'El juego de la L',
      about: 'Dos eles grandes en un tablero diminuto. ¡Mueve la tuya y deja a la otra sin sitio!',
      rules: [
        'Cada jugador tiene una L de cuatro casillas. Las dos piedras redondas no son de nadie.',
        'En tu turno, pon tu L en otro sitio. Puedes girarla y darle la vuelta, pero tiene que caber en casillas libres.',
        'Después puedes llevar una de las dos piedras a cualquier casilla libre, o dejarlas como están.',
        'Pierde quien ya no puede mover su L.',
        'Si tras 40 turnos no hay ganador, gana quien tenga más sitios adonde ir.',
      ],
    },
    pt: {
      name: 'Jogo do L',
      about: 'Dois eles grandes num tabuleiro minúsculo. Mova o seu e deixe o outro sem saída!',
      rules: [
        'Cada jogador tem um L de quatro casas. As duas pedras redondas não são de ninguém.',
        'Na sua vez, ponha o seu L em outro lugar. Pode girar e virar, mas ele tem que caber em casas livres.',
        'Depois você pode levar uma das duas pedras para qualquer casa livre, ou deixá-las onde estão.',
        'Perde quem não consegue mais mover o seu L.',
        'Se depois de 40 jogadas ninguém venceu, ganha quem tem mais lugares para ir.',
      ],
    },
    hi: {
      name: 'एल का खेल',
      about: 'छोटे से बोर्ड पर दो बड़े एल। अपना ऐसे रखें कि दूसरा फँस जाए!',
      rules: [
        'हर खिलाड़ी के पास चार खानों का एक एल है। दो गोल पत्थर किसी के नहीं हैं।',
        'अपनी बारी में अपना एल नई जगह रखें। उसे घुमा और पलट सकते हैं, पर वह ख़ाली खानों में आना चाहिए।',
        'इसके बाद चाहें तो एक पत्थर किसी भी ख़ाली खाने में ले जाएँ, या रहने दें।',
        'जो अपना एल और नहीं चला सकता, वह हार जाता है।',
        '40 बारियों के बाद भी कोई न जीते, तो जिसके पास जाने की ज़्यादा जगहें हैं वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
