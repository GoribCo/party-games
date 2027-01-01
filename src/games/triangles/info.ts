import type { GameInfo } from '../types';

export const triangles = {
  slug: 'triangles',
  name: 'Triangles',
  bangla: 'ত্রিভুজ',
  players: { min: 2, max: 4 },
  kinds: ['brain', 'luck'],
  level: 'middle',
  age: 6,
  text: {
    en: {
      about: 'Join loose dots with lines. Whoever closes a triangle gets it!',
      rules: [
        'The dots lie anywhere, and differently in every game.',
        'Join two dots with a straight line. Lines may not cross each other or run over another dot.',
        'With the die: roll first, then draw that many lines.',
        'Without the die: draw one line. Whoever closes a triangle draws again.',
        'If your line closes a triangle with no dot inside, it is yours.',
        'When no more lines fit, most triangles wins.',
      ],
    },
    bn: {
      about: 'ছড়ানো বিন্দুগুলো দাগ টেনে জুড়ুন। যে ত্রিভুজ বন্ধ করে, ত্রিভুজ তার!',
      rules: [
        'বিন্দুগুলো এলোমেলো ছড়ানো, প্রতি খেলায় আলাদা।',
        'দুটো বিন্দু সোজা দাগে জুড়ুন। এক দাগ আরেক দাগকে কাটবে না, অন্য বিন্দুর ওপর দিয়েও যাবে না।',
        'ছক্কাসহ: আগে ছক্কা চালুন, তারপর ততগুলো দাগ টানুন।',
        'ছক্কা ছাড়া: একটা দাগ টানুন। ত্রিভুজ বন্ধ করলে আরেকটা টানুন।',
        'আপনার দাগে ত্রিভুজ বন্ধ হলে, আর ভেতরে কোনো বিন্দু না থাকলে, সেটা আপনার।',
        'আর কোনো দাগ না আঁটলে, যার ত্রিভুজ বেশি সে জেতে।',
      ],
    },
    es: {
      name: 'Triángulos',
      about: 'Une puntos sueltos con líneas. ¡Quien cierra un triángulo se lo queda!',
      rules: [
        'Los puntos están en cualquier sitio, y cambian en cada partida.',
        'Une dos puntos con una línea recta. Las líneas no pueden cruzarse ni pasar por encima de otro punto.',
        'Con dado: tira primero y dibuja esa cantidad de líneas.',
        'Sin dado: dibuja una línea. Quien cierra un triángulo dibuja otra.',
        'Si tu línea cierra un triángulo sin puntos dentro, es tuyo.',
        'Cuando no caben más líneas, gana quien tenga más triángulos.',
      ],
    },
    pt: {
      name: 'Triângulos',
      about: 'Ligue pontos soltos com linhas. Quem fecha um triângulo fica com ele!',
      rules: [
        'Os pontos ficam em qualquer lugar e mudam em cada partida.',
        'Ligue dois pontos com uma linha reta. As linhas não podem se cruzar nem passar por cima de outro ponto.',
        'Com dado: jogue primeiro e desenhe essa quantidade de linhas.',
        'Sem dado: desenhe uma linha. Quem fecha um triângulo desenha outra.',
        'Se a sua linha fecha um triângulo sem pontos dentro, ele é seu.',
        'Quando não cabem mais linhas, ganha quem tem mais triângulos.',
      ],
    },
    hi: {
      name: 'त्रिभुज',
      about: 'बिखरे बिंदुओं को रेखाओं से जोड़ें। जो त्रिभुज बंद करे, त्रिभुज उसका!',
      rules: [
        'बिंदु कहीं भी बिखरे होते हैं, और हर खेल में अलग।',
        'दो बिंदुओं को सीधी रेखा से जोड़ें। रेखाएँ एक-दूसरे को न काटें और किसी और बिंदु के ऊपर से न जाएँ।',
        'पासे के साथ: पहले पासा फेंकें, फिर उतनी रेखाएँ खींचें।',
        'बिना पासे के: एक रेखा खींचें। त्रिभुज बंद करने पर एक और खींचें।',
        'आपकी रेखा से त्रिभुज बंद हो और उसके अंदर कोई बिंदु न हो, तो वह आपका है।',
        'जब और रेखाएँ न आएँ, तो ज़्यादा त्रिभुज वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
