import type { GameInfo } from '../types';

export const numberHunt = {
  slug: 'number-hunt',
  name: 'Number Hunt',
  bangla: 'সংখ্যা খুঁজি',
  players: { min: 1, max: 6 },
  kinds: ['skill', 'fun'],
  level: 'middle',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'One looks for a number, the other fills squares as fast as possible. Then you swap.',
      rules: [
        'Fill the squares: two players, each with one half of the phone. One gets a number and looks for it on the sheet.',
        'Meanwhile the other taps the bright squares, one after the other. When the number is found, you swap.',
        'A wrong number gives the other player a square. Whoever has all 40 squares first wins.',
        'Turn the cards: the same, but instead of looking for a number one player turns cards until it comes. Then you swap.',
        'Against the clock: one after the other, 1 to 6 players. Find as many numbers as possible in 30, 45 or 60 seconds. A wrong number costs 3 seconds.',
      ],
    },
    bn: {
      about: 'একজন সংখ্যা খোঁজে, অন্যজন যত দ্রুত পারে ঘর ভরে। তারপর অদলবদল।',
      rules: [
        'ঘর ভরুন: দুজন, প্রত্যেকের কাছে ফোনের অর্ধেক। একজন একটা সংখ্যা পায় আর কাগজে সেটা খোঁজে।',
        'ততক্ষণ অন্যজন একটার পর একটা উজ্জ্বল ঘরে চাপ দেয়। সংখ্যা পাওয়া গেলে অদলবদল।',
        'ভুল সংখ্যায় চাপ দিলে অন্যজন একটা ঘর পায়। যার ৪০টা ঘর আগে ভরে, সে জেতে।',
        'কার্ড উল্টান: একই খেলা, তবে সংখ্যা খোঁজার বদলে একজন কার্ড উল্টাতে থাকে, যতক্ষণ না সংখ্যাটা আসে। তারপর অদলবদল।',
        'সময়ের সাথে দৌড়: একজনের পর একজন, ১ থেকে ৬ জন। ৩০, ৪৫ বা ৬০ সেকেন্ডে যত পারেন সংখ্যা খুঁজুন। ভুল সংখ্যায় ৩ সেকেন্ড কমে।',
      ],
    },
    es: {
      name: 'Caza de números',
      about: 'Uno busca un número y el otro llena casillas lo más rápido posible. Luego cambiáis.',
      rules: [
        'Llena las casillas: dos jugadores, cada uno con media pantalla. Uno recibe un número y lo busca en la hoja.',
        'Mientras tanto el otro toca las casillas brillantes, una tras otra. Cuando aparece el número, cambiáis.',
        'Un número equivocado regala una casilla. Gana quien llene antes las 40.',
        'Gira las cartas: es igual, pero en vez de buscar un número, uno gira cartas hasta que sale. Luego cambiáis.',
        'Contra el reloj: uno tras otro, de 1 a 6 jugadores. Encuentra todos los números que puedas en 30, 45 o 60 segundos. Un error cuesta 3 segundos.',
      ],
    },
    pt: {
      name: 'Caça aos números',
      about: 'Um procura um número, o outro enche quadrados o mais rápido possível. Depois vocês trocam.',
      rules: [
        'Encha os quadrados: dois jogadores, cada um com metade da tela. Um recebe um número e o procura na folha.',
        'Enquanto isso, o outro toca nos quadrados claros, um depois do outro. Quando o número é achado, vocês trocam.',
        'Um número errado dá um quadrado ao outro. Vence quem encher os 40 primeiro.',
        'Vire as cartas: é igual, mas em vez de procurar um número, um vira cartas até ele sair. Depois vocês trocam.',
        'Contra o relógio: um depois do outro, de 1 a 6 jogadores. Ache o máximo de números em 30, 45 ou 60 segundos. Um erro custa 3 segundos.',
      ],
    },
    hi: {
      name: 'अंक खोजो',
      about: 'एक अंक खोजता है, दूसरा जितनी तेज़ी से हो सके खाने भरता है। फिर अदला-बदली।',
      rules: [
        'खाने भरो: दो खिलाड़ी, हर एक के पास आधा फ़ोन। एक को अंक मिलता है और वह उसे काग़ज़ पर खोजता है।',
        'तब तक दूसरा एक-एक करके चमकते खाने छूता है। अंक मिलते ही अदला-बदली।',
        'ग़लत अंक छूने पर दूसरे को एक खाना मिलता है। जिसके 40 खाने पहले भरें, वह जीतता है।',
        'कार्ड पलटो: वही खेल, पर अंक खोजने की जगह एक खिलाड़ी कार्ड पलटता है, जब तक वह अंक न आए। फिर अदला-बदली।',
        'समय से मुक़ाबला: एक के बाद एक, 1 से 6 खिलाड़ी। 30, 45 या 60 सेकंड में ज़्यादा से ज़्यादा अंक खोजें। ग़लती पर 3 सेकंड कम।',
      ],
    },
  },
} as const satisfies GameInfo;
