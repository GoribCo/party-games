import type { GameInfo } from '../types';

export const roundJump = {
  slug: 'round-jump',
  name: 'Round Jump',
  bangla: 'গোল লাফ',
  players: { min: 1, max: 2 },
  kinds: ['brain'],
  level: 'middle',
  age: 8,
  computer: true,
  text: {
    en: {
      about: 'Move round the circle and jump over the middle to take pieces.',
      rules: [
        'Everybody has four pieces on the circle. Only the middle is free at the start.',
        'On your turn, move one piece to a free place next to it: along the circle, into the middle or out of it.',
        'If a piece of your rival is in the middle and the place straight across is free, you may jump over it and take it.',
        'Who cannot move any more loses.',
        'After 40 moves the game ends, and more pieces win. The same number is a draw.',
      ],
    },
    bn: {
      about: 'গোল পথে ঘুরুন, আর মাঝখান দিয়ে লাফ দিয়ে গুটি নিন।',
      rules: [
        'গোল পথে সবার চারটা করে গুটি। শুরুতে শুধু মাঝখানটা খালি।',
        'নিজের পালায় একটা গুটি পাশের খালি জায়গায় নিন: গোল পথ ধরে, মাঝখানে, বা মাঝখান থেকে বাইরে।',
        'মাঝখানে অন্যজনের গুটি থাকলে, আর ঠিক উল্টো দিকের জায়গা খালি থাকলে, লাফ দিয়ে গুটিটা নিতে পারেন।',
        'যে আর চাল দিতে পারে না, সে হারে।',
        '৪০ চালের পর খেলা শেষ, যার গুটি বেশি সে জেতে। সমান হলে ড্র।',
      ],
    },
    es: {
      name: 'Salto redondo',
      about: 'Muévete por el círculo y salta por el centro para llevarte fichas.',
      rules: [
        'Cada persona tiene cuatro fichas en el círculo. Al principio solo el centro está libre.',
        'En tu turno, mueve una ficha a un sitio libre a su lado: por el círculo, hacia el centro o desde el centro.',
        'Si hay una ficha rival en el centro y el sitio de enfrente está libre, puedes saltar sobre ella y llevártela.',
        'Quien ya no puede mover pierde.',
        'Después de 40 jugadas termina la partida y gana quien tiene más fichas. Con las mismas, es empate.',
      ],
    },
    pt: {
      name: 'Pulo redondo',
      about: 'Ande pelo círculo e pule pelo meio para pegar peças.',
      rules: [
        'Cada pessoa tem quatro peças no círculo. No começo só o meio está livre.',
        'Na sua vez, mova uma peça para um lugar livre ao lado: pelo círculo, para o meio ou saindo dele.',
        'Se há uma peça do rival no meio e o lugar do outro lado está livre, você pode pular por cima e pegá-la.',
        'Quem não pode mais mover perde.',
        'Depois de 40 jogadas o jogo acaba, e vence quem tem mais peças. Com o mesmo número, é empate.',
      ],
    },
    hi: {
      name: 'गोल छलाँग',
      about: 'गोल घेरे में चलें और बीच से कूदकर गोटियाँ लें।',
      rules: [
        'घेरे पर हर किसी की चार गोटियाँ हैं। शुरू में सिर्फ़ बीच की जगह ख़ाली है।',
        'अपनी बारी में एक गोटी पास की ख़ाली जगह पर ले जाएँ: घेरे पर, बीच में, या बीच से बाहर।',
        'बीच में सामने वाले की गोटी हो और ठीक सामने की जगह ख़ाली हो, तो आप कूदकर वह गोटी ले सकते हैं।',
        'जो अब चल नहीं सकता, वह हारता है।',
        '40 चालों के बाद खेल ख़त्म, और ज़्यादा गोटियों वाला जीतता है। बराबर हों तो बराबरी।',
      ],
    },
  },
} as const satisfies GameInfo;
