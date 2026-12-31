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
        'Next number: on this road the die does not count fields. Move to the next field that shows your number. If it does not come any more, you go straight into the middle.',
        'The key: two players start at two ends. Every field has one to four parts, and the die says how many parts you color. Whoever reaches the key first wins.',
      ],
    },
    bn: {
      about: 'ছক্কা চালুন আর পেঁচানো পথ ধরে মাঝখানে ছুটুন।',
      rules: [
        'সবাই পথের বাইরের মাথা থেকে শুরু করে। পালা করে ছক্কা চালুন আর তত ঘর এগোন।',
        'সবুজ + ঘর আপনাকে এগিয়ে দেয়। লাল − ঘর পিছিয়ে দেয়।',
        'পেঁচ আঁকা কালো ঘর আপনাকে একেবারে শুরুতে পাঠায়!',
        'যে আগে মাঝখানে পৌঁছায়, সে জেতে। দরকারের চেয়ে বেশি পড়লেও চলবে। রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
        'পরের সংখ্যা: এই পথে ঘর গুনতে হয় না। ছক্কায় যে সংখ্যা পড়ে, সেই সংখ্যা লেখা পরের ঘরে যান। সামনে আর সেই সংখ্যা না থাকলে সোজা মাঝখানে।',
        'চাবি: দুজন দুই মাথা থেকে শুরু করে। প্রতিটা ঘরে এক থেকে চারটা টুকরো, আর ছক্কা বলে কয় টুকরো রং করবেন। চাবির কাছে যে আগে পৌঁছায়, সে জেতে।',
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
        'El siguiente número: en este camino no se cuentan casillas. Ve a la siguiente casilla que tenga tu número. Si ya no aparece, vas directo al centro.',
        'La llave: dos jugadores salen de dos extremos. Cada casilla tiene de una a cuatro partes, y el dado dice cuántas pintas. Gana quien llega antes a la llave.',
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
        'O próximo número: neste caminho não se contam casas. Vá até a próxima casa com o seu número. Se ele não aparecer mais, você vai direto ao centro.',
        'A chave: dois jogadores saem de duas pontas. Cada casa tem de uma a quatro partes, e o dado diz quantas você pinta. Vence quem chegar primeiro à chave.',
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
        'अगला अंक: इस रास्ते पर खाने नहीं गिने जाते। जो अंक आए, उसी अंक वाले अगले खाने तक जाएँ। आगे वह अंक न हो, तो सीधे बीच में।',
        'चाबी: दो खिलाड़ी दो सिरों से शुरू करते हैं। हर खाने में एक से चार हिस्से हैं, और पासा बताता है कि कितने हिस्से रंगने हैं। चाबी तक जो पहले पहुँचे, वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
