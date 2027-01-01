import type { GameInfo } from '../types';

export const countdown = {
  slug: 'countdown',
  name: 'Countdown',
  bangla: 'উল্টো গোনা',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Count backwards with cards, step by step. Who gets to the bottom first?',
      rules: [
        'Everybody has a staircase with five steps and fills it from the top down.',
        'One by one: you get a start number. Draw three cards a turn. The next lower number is laid, and if the one after it is there too, that one as well.',
        'Any lower card: draw one card a turn, 1 to 20. If it is lower than your last one, lay it or put it away. The top step takes any card.',
        'The first with five steps wins. The round is played to the end.',
        'If nobody is done after 20 rounds, most steps wins.',
      ],
    },
    bn: {
      about: 'কার্ড দিয়ে ধাপে ধাপে উল্টো গুনুন। কে আগে নিচে নামবে?',
      rules: [
        'প্রত্যেকের পাঁচ ধাপের একটা সিঁড়ি আছে, ওপর থেকে নিচে ভরতে হয়।',
        'একটার পর একটা: আপনি একটা শুরুর সংখ্যা পান। প্রতি পালায় তিনটা কার্ড তুলুন। ঠিক পরের ছোট সংখ্যাটা বসে, তার পরেরটাও থাকলে সেটাও।',
        'যেকোনো ছোট কার্ড: প্রতি পালায় একটা কার্ড তুলুন, ১ থেকে ২০। আগেরটার চেয়ে ছোট হলে বসান বা বাদ দিন। সবার ওপরের ধাপে যেকোনো কার্ড চলে।',
        'যার পাঁচ ধাপ আগে ভরে, সে জেতে। রাউন্ড শেষ পর্যন্ত খেলা হয়।',
        '২০ রাউন্ডেও কারও না ভরলে, যার ধাপ বেশি সে জেতে।',
      ],
    },
    es: {
      name: 'Cuenta atrás',
      about: 'Cuenta hacia atrás con cartas, peldaño a peldaño. ¿Quién llega antes abajo?',
      rules: [
        'Cada uno tiene una escalera de cinco peldaños y la llena de arriba abajo.',
        'De uno en uno: recibes un número de salida. Saca tres cartas por turno. Se coloca el número justo más bajo y, si también está el siguiente, ese también.',
        'Cualquier carta más baja: saca una carta por turno, del 1 al 20. Si es más baja que la última, colócala o descártala. El primer peldaño admite cualquiera.',
        'Gana quien llena antes los cinco peldaños. La ronda se juega hasta el final.',
        'Si nadie termina en 20 rondas, gana quien tenga más peldaños.',
      ],
    },
    pt: {
      name: 'Contagem regressiva',
      about: 'Conte para trás com cartas, degrau por degrau. Quem chega embaixo primeiro?',
      rules: [
        'Cada um tem uma escada de cinco degraus e a enche de cima para baixo.',
        'De um em um: você recebe um número inicial. Tire três cartas por vez. O número logo abaixo é colocado e, se o seguinte também saiu, ele também.',
        'Qualquer carta menor: tire uma carta por vez, de 1 a 20. Se for menor que a última, coloque ou descarte. O primeiro degrau aceita qualquer carta.',
        'Ganha quem enche os cinco degraus primeiro. A rodada vai até o fim.',
        'Se ninguém terminar em 20 rodadas, ganha quem tem mais degraus.',
      ],
    },
    hi: {
      name: 'उल्टी गिनती',
      about: 'पत्तों से सीढ़ी-दर-सीढ़ी उल्टा गिनें। नीचे सबसे पहले कौन पहुँचेगा?',
      rules: [
        'हर किसी के पास पाँच पायदान की सीढ़ी है, जो ऊपर से नीचे भरी जाती है।',
        'एक-एक करके: आपको एक शुरुआती अंक मिलता है। हर बारी में तीन पत्ते खींचें। ठीक अगला छोटा अंक रखा जाता है, और उसके बाद वाला भी आया हो तो वह भी।',
        'कोई भी छोटा पत्ता: हर बारी में एक पत्ता खींचें, 1 से 20। पिछले से छोटा हो तो रखें या हटा दें। सबसे ऊपर कोई भी पत्ता चलता है।',
        'जिसके पाँचों पायदान पहले भरें, वह जीतता है। राउंड पूरा खेला जाता है।',
        '20 राउंड में भी कोई पूरा न करे, तो ज़्यादा पायदान वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
