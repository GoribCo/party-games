import type { GameInfo } from '../types';

export const slidingNumbers = {
  slug: 'sliding-numbers',
  name: 'Sliding Numbers',
  bangla: 'সংখ্যা সরাও',
  players: { min: 1, max: 2 },
  kinds: ['brain'],
  level: 'middle',
  age: 8,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Slide the mixed-up numbers into order, with as few moves as you can.',
      rules: [
        'The numbers lie mixed up on a board, and one place is free.',
        'Tap a number in the same row or column as the free place: it slides there, together with all numbers in between. Every number that slides is a move.',
        'The puzzle is solved when the numbers are in order, row by row, with the free place at the end.',
        'For two: both get a puzzle that needs equally many moves; the second one is the first one mirrored. Fewest moves wins.',
        'Every puzzle can be solved. If you are stuck, you may give up.',
      ],
    },
    bn: {
      about: 'এলোমেলো সংখ্যাগুলো সরিয়ে সাজান, যত কম চালে পারেন।',
      rules: [
        'বোর্ডে সংখ্যাগুলো এলোমেলো, আর একটা ঘর ফাঁকা।',
        'ফাঁকা ঘরের একই সারি বা কলামের একটা সংখ্যা ছুঁয়ে দিন: মাঝের সব সংখ্যা নিয়ে সেটা সরে যায়। যে কয়টা সংখ্যা সরে, তত চাল।',
        'সব সংখ্যা সারি ধরে ক্রমে এলে আর ফাঁকা ঘর শেষে থাকলে ধাঁধা মিলে গেছে।',
        'দুজনে: দুজনের ধাঁধায় সমান চাল লাগে; দ্বিতীয়টা প্রথমটার আয়নার ছবি। যার চাল কম, সে জেতে।',
        'সব ধাঁধাই মেলানো যায়। আটকে গেলে ছেড়ে দিতে পারেন।',
      ],
    },
    es: {
      name: 'Números deslizantes',
      about: 'Desliza los números revueltos hasta ordenarlos, con los menos movimientos posibles.',
      rules: [
        'Los números están revueltos en un tablero, y hay un hueco.',
        'Toca un número de la misma fila o columna que el hueco: se desliza hasta allí con todos los que hay en medio. Cada número que se desliza es un movimiento.',
        'Está resuelto cuando los números están en orden, fila por fila, con el hueco al final.',
        'Para dos: los dos rompecabezas necesitan los mismos movimientos; el segundo es el primero reflejado. Gana quien usa menos.',
        'Todos tienen solución. Si te atascas, puedes rendirte.',
      ],
    },
    pt: {
      name: 'Números deslizantes',
      about: 'Deslize os números misturados até a ordem certa, com o mínimo de movimentos.',
      rules: [
        'Os números estão misturados no tabuleiro, e um lugar está vazio.',
        'Toque em um número da mesma linha ou coluna do lugar vazio: ele desliza até lá com todos os que estão no meio. Cada número que desliza é um movimento.',
        'Está resolvido quando os números estão em ordem, linha por linha, com o lugar vazio no fim.',
        'Para dois: os dois quebra-cabeças precisam do mesmo número de movimentos; o segundo é o primeiro espelhado. Vence quem usar menos.',
        'Todos têm solução. Se travar, você pode desistir.',
      ],
    },
    hi: {
      name: 'सरकते अंक',
      about: 'उलझे अंकों को कम से कम चालों में क्रम से लगाएँ।',
      rules: [
        'बोर्ड पर अंक उलझे पड़े हैं, और एक जगह ख़ाली है।',
        'ख़ाली जगह की कतार या स्तंभ का कोई अंक छुएँ: वह बीच के सारे अंकों के साथ वहाँ सरक जाता है। हर सरका हुआ अंक एक चाल है।',
        'जब अंक कतार-दर-कतार क्रम में हों और ख़ाली जगह आख़िर में हो, तब पहेली हल है।',
        'दो खिलाड़ी: दोनों की पहेली में बराबर चालें लगती हैं; दूसरी पहली का दर्पण है। कम चालों वाला जीतता है।',
        'हर पहेली हल हो सकती है। अटक जाएँ तो छोड़ सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
