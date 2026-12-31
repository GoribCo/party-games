import type { GameInfo } from '../types';

export const butterflies = {
  slug: 'butterflies',
  name: 'Butterflies',
  bangla: 'প্রজাপতি',
  players: { min: 2, max: 4 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Roll two dice and catch the butterfly with the same numbers.',
      rules: [
        'Every butterfly has two different numbers on its wings.',
        'On your turn, roll both dice and tap the butterfly with these two numbers. It is yours.',
        'Two equal dice: catch any butterfly you like.',
        'If the butterfly is already caught, you get nothing. The order goes there and back, so the last player rolls twice in a row.',
        'When all are caught, most butterflies wins.',
      ],
    },
    bn: {
      about: 'দুটো ছক্কা চেলে একই সংখ্যার প্রজাপতি ধরুন।',
      rules: [
        'প্রতিটা প্রজাপতির ডানায় দুটো আলাদা সংখ্যা থাকে।',
        'নিজের পালায় দুটো ছক্কা চালুন, আর ওই দুই সংখ্যার প্রজাপতিটা ছুঁয়ে দিন। ওটা আপনার।',
        'দুটো ছক্কা সমান পড়লে যেকোনো প্রজাপতি ধরতে পারেন।',
        'প্রজাপতিটা আগেই ধরা হয়ে গেলে কিছু পাবেন না। পালা একবার সামনে যায়, একবার ফিরে আসে, তাই শেষের জন পরপর দুবার চালে।',
        'সব ধরা শেষ হলে যার প্রজাপতি বেশি, সে জেতে।',
      ],
    },
    es: {
      name: 'Mariposas',
      about: 'Tira dos dados y atrapa la mariposa con los mismos números.',
      rules: [
        'Cada mariposa lleva dos números distintos en las alas.',
        'En tu turno, tira los dos dados y toca la mariposa con esos números. Es tuya.',
        'Dos dados iguales: atrapa la mariposa que quieras.',
        'Si la mariposa ya está atrapada, no te llevas nada. El orden va y vuelve, así que la última persona tira dos veces seguidas.',
        'Cuando todas están atrapadas, gana quien tiene más.',
      ],
    },
    pt: {
      name: 'Borboletas',
      about: 'Jogue dois dados e pegue a borboleta com os mesmos números.',
      rules: [
        'Cada borboleta tem dois números diferentes nas asas.',
        'Na sua vez, jogue os dois dados e toque na borboleta com esses números. Ela é sua.',
        'Dois dados iguais: pegue a borboleta que quiser.',
        'Se a borboleta já foi pega, você não ganha nada. A ordem vai e volta, então a última pessoa joga duas vezes seguidas.',
        'Quando todas forem pegas, vence quem tiver mais.',
      ],
    },
    hi: {
      name: 'तितलियाँ',
      about: 'दो पासे फेंकें और उन्हीं अंकों वाली तितली पकड़ें।',
      rules: [
        'हर तितली के पंखों पर दो अलग अंक हैं।',
        'अपनी बारी में दोनों पासे फेंकें और उन दो अंकों वाली तितली छुएँ। वह आपकी हुई।',
        'दोनों पासे बराबर हों, तो अपनी पसंद की कोई भी तितली पकड़ें।',
        'तितली पहले ही पकड़ी जा चुकी हो, तो कुछ नहीं मिलता। बारी आगे जाकर वापस लौटती है, इसलिए आख़िरी खिलाड़ी लगातार दो बार फेंकता है।',
        'जब सब पकड़ी जाएँ, तो सबसे ज़्यादा तितलियों वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
