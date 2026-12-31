import type { GameInfo } from '../types';

export const spiralRace = {
  slug: 'spiral-race',
  name: 'Spiral Race',
  bangla: 'পেঁচানো পথের দৌড়',
  players: { min: 2, max: 6 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 4,
  text: {
    en: {
      about: 'Roll the die and race along the spiral into the middle.',
      rules: [
        'Everybody starts on the outside of the spiral. Take turns to roll and move that many fields.',
        'A green field with + moves you on. A red field with − moves you back.',
        'The dark field with a spiral sends you all the way back to the start!',
        'Whoever reaches the middle first wins. More than you need is fine too. The round is always finished, so several players can win together.',
      ],
    },
    bn: {
      about: 'ছক্কা চালুন আর পেঁচানো পথ ধরে মাঝখানে ছুটুন।',
      rules: [
        'সবাই পথের বাইরের মাথা থেকে শুরু করে। পালা করে ছক্কা চালুন আর তত ঘর এগোন।',
        'সবুজ + ঘর আপনাকে এগিয়ে দেয়। লাল − ঘর পিছিয়ে দেয়।',
        'পেঁচ আঁকা কালো ঘর আপনাকে একেবারে শুরুতে পাঠায়!',
        'যে আগে মাঝখানে পৌঁছায়, সে জেতে। দরকারের চেয়ে বেশি পড়লেও চলবে। রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Carrera en espiral',
      about: 'Tira el dado y corre por la espiral hasta el centro.',
      rules: [
        'Todos salen desde fuera de la espiral. Por turnos, tira y avanza ese número de casillas.',
        'Una casilla verde con + te hace avanzar. Una roja con − te hace retroceder.',
        '¡La casilla oscura con una espiral te devuelve a la salida!',
        'Gana quien llega antes al centro. También vale si sale más de lo necesario. La ronda siempre se termina, así que pueden ganar varios juntos.',
      ],
    },
    pt: {
      name: 'Corrida em espiral',
      about: 'Jogue o dado e corra pela espiral até o centro.',
      rules: [
        'Todos começam do lado de fora da espiral. Cada um na sua vez, jogue e ande esse número de casas.',
        'Uma casa verde com + faz você avançar. Uma vermelha com − faz você voltar.',
        'A casa escura com uma espiral manda você de volta ao início!',
        'Vence quem chegar primeiro ao centro. Tirar mais do que precisa também vale. A rodada sempre termina, então vários podem vencer juntos.',
      ],
    },
    hi: {
      name: 'घुमावदार दौड़',
      about: 'पासा फेंकें और घुमावदार रास्ते से बीच तक दौड़ें।',
      rules: [
        'सब घुमावदार रास्ते के बाहरी सिरे से शुरू करते हैं। बारी-बारी पासा फेंकें और उतने खाने चलें।',
        '+ वाला हरा खाना आगे बढ़ाता है। − वाला लाल खाना पीछे भेजता है।',
        'घुमाव वाला गहरा खाना आपको सीधे शुरुआत पर भेज देता है!',
        'जो पहले बीच में पहुँचे, वह जीतता है। ज़रूरत से ज़्यादा आए तो भी चलेगा। राउंड हमेशा पूरा होता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
