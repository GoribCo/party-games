import type { GameInfo } from '../types';

export const spiderWeb = {
  slug: 'spider-web',
  name: 'Spider Web',
  bangla: 'মাকড়সার জাল',
  players: { min: 2, max: 3 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Spin the web together, ring by ring. Whoever closes a ring catches the fly!',
      rules: [
        'The web has eight threads and five rings, with one fly in every ring. The spider has already begun the outer ring.',
        'Roll, and draw that many pieces of the web, from the outside to the middle.',
        'With two dice you choose one of the two numbers.',
        'Whoever draws the last piece of a ring catches its fly.',
        'When the web is finished, most flies wins.',
      ],
    },
    bn: {
      about: 'সবাই মিলে জাল বুনুন, পাকের পর পাক। যে পাক শেষ করে, মাছি তার!',
      rules: [
        'জালে আটটা সুতা আর পাঁচটা পাক, প্রতি পাকে একটা মাছি। বাইরের পাকটা মাকড়সা আগেই শুরু করেছে।',
        'ছক্কা চালুন, আর বাইরে থেকে মাঝের দিকে ততগুলো টুকরো আঁকুন।',
        'দুটো ছক্কা হলে দুটোর একটা সংখ্যা বেছে নিন।',
        'পাকের শেষ টুকরো যে আঁকে, সে ওই পাকের মাছি ধরে।',
        'জাল শেষ হলে, যার মাছি বেশি সে জেতে।',
      ],
    },
    es: {
      name: 'Telaraña',
      about: 'Tejed juntos la telaraña, anillo a anillo. ¡Quien cierra un anillo atrapa la mosca!',
      rules: [
        'La telaraña tiene ocho hilos y cinco anillos, con una mosca en cada uno. La araña ya ha empezado el anillo de fuera.',
        'Tira y dibuja esa cantidad de trozos, de fuera hacia el centro.',
        'Con dos dados eliges uno de los dos números.',
        'Quien dibuja el último trozo de un anillo atrapa su mosca.',
        'Cuando la telaraña está terminada, gana quien tenga más moscas.',
      ],
    },
    pt: {
      name: 'Teia de aranha',
      about: 'Teçam a teia juntos, anel por anel. Quem fecha um anel pega a mosca!',
      rules: [
        'A teia tem oito fios e cinco anéis, com uma mosca em cada um. A aranha já começou o anel de fora.',
        'Jogue e desenhe essa quantidade de pedaços, de fora para o centro.',
        'Com dois dados você escolhe um dos dois números.',
        'Quem desenha o último pedaço de um anel pega a mosca dele.',
        'Quando a teia está pronta, ganha quem tem mais moscas.',
      ],
    },
    hi: {
      name: 'मकड़ी का जाला',
      about: 'मिलकर जाला बुनें, घेरे के बाद घेरा। जो घेरा पूरा करे, मक्खी उसकी!',
      rules: [
        'जाले में आठ धागे और पाँच घेरे हैं, हर घेरे में एक मक्खी। बाहर का घेरा मकड़ी पहले ही शुरू कर चुकी है।',
        'पासा फेंकें और बाहर से बीच की ओर उतने टुकड़े बनाएँ।',
        'दो पासे हों तो दोनों में से एक अंक चुनें।',
        'घेरे का आख़िरी टुकड़ा बनाने वाला उसकी मक्खी पकड़ता है।',
        'जाला पूरा होने पर ज़्यादा मक्खियों वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
