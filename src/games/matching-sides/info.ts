import type { GameInfo } from '../types';

export const matchingSides = {
  slug: 'matching-sides',
  name: 'Matching Sides',
  bangla: 'রং মেলাও',
  players: { min: 1, max: 4 },
  kinds: ['brain'],
  level: 'middle',
  age: 6,
  text: {
    en: {
      about: 'Nine tiles with colored sides. Turn them until every side meets its own color!',
      rules: [
        'Each tile has four colored sides. Each color also has a sign of its own.',
        'Where two tiles touch, the colors have to be the same. A white check shows a pair that matches.',
        'Just turn: every tile already lies in its place. Tap it to turn it.',
        'Turn and swap: tap a tile to choose it, tap it again to turn it, or tap another one to swap them.',
        'Together you all get the same puzzle, one after the other. Fewest moves wins. There is always a solution.',
      ],
    },
    bn: {
      about: 'নয়টা টালি, চার পাশে চার রং। ঘোরাতে থাকুন, যতক্ষণ না সব পাশ নিজের রং খুঁজে পায়!',
      rules: [
        'প্রতি টালির চার পাশে রং আছে। প্রতিটা রঙের নিজের একটা চিহ্নও আছে।',
        'দুই টালি যেখানে লাগে, সেখানে রং এক হতে হবে। মিললে সাদা টিক দেখা যায়।',
        'শুধু ঘোরানো: সব টালি নিজের জায়গাতেই আছে। চাপ দিলে ঘোরে।',
        'ঘোরানো আর বদলানো: চাপ দিয়ে টালি বাছুন, আবার চাপ দিলে ঘোরে, অন্য টালিতে চাপ দিলে জায়গা বদলায়।',
        'কয়েকজন খেললে সবাই একে একে একই ধাঁধা পায়। যার চাল কম, সে জেতে। সমাধান সবসময় আছে।',
      ],
    },
    es: {
      name: 'Lados iguales',
      about: 'Nueve fichas con lados de colores. ¡Gíralas hasta que cada lado toque su color!',
      rules: [
        'Cada ficha tiene cuatro lados de color. Cada color tiene además su propio signo.',
        'Donde se tocan dos fichas, los colores tienen que ser iguales. Una marca blanca señala la pareja que encaja.',
        'Solo girar: cada ficha ya está en su sitio. Tócala para girarla.',
        'Girar y cambiar: toca una ficha para elegirla, tócala otra vez para girarla o toca otra para cambiarlas.',
        'Si jugáis varios, todos recibís el mismo puzle, uno tras otro. Gana quien haga menos movimientos. Siempre hay solución.',
      ],
    },
    pt: {
      name: 'Lados iguais',
      about: 'Nove peças com lados coloridos. Gire até cada lado encontrar a sua cor!',
      rules: [
        'Cada peça tem quatro lados coloridos. Cada cor também tem um sinal próprio.',
        'Onde duas peças se tocam, as cores têm que ser iguais. Uma marca branca mostra o par que combina.',
        'Só girar: cada peça já está no lugar certo. Toque para girar.',
        'Girar e trocar: toque em uma peça para escolher, toque de novo para girar ou toque em outra para trocar.',
        'Em grupo, todos recebem o mesmo quebra-cabeça, um após o outro. Ganha quem fizer menos movimentos. Sempre há solução.',
      ],
    },
    hi: {
      name: 'रंग मिलाओ',
      about: 'नौ टाइलें, हर तरफ़ एक रंग। घुमाते जाएँ, जब तक हर तरफ़ अपने रंग से न मिले!',
      rules: [
        'हर टाइल की चार रंगीन तरफ़ें हैं। हर रंग का अपना एक निशान भी है।',
        'जहाँ दो टाइलें मिलती हैं, वहाँ रंग एक जैसे होने चाहिए। सफ़ेद सही का निशान मिली हुई जोड़ी दिखाता है।',
        'सिर्फ़ घुमाना: हर टाइल अपनी जगह पर है। छूने से घूमती है।',
        'घुमाना और बदलना: टाइल छूकर चुनें, फिर छुएँ तो घूमेगी, दूसरी टाइल छुएँ तो दोनों की जगह बदलेगी।',
        'कई लोग हों तो सबको बारी-बारी से वही पहेली मिलती है। कम चालों वाला जीतता है। हल हमेशा होता है।',
      ],
    },
  },
} as const satisfies GameInfo;
