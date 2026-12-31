import type { GameInfo } from '../types';

export const makeTen = {
  slug: 'make-ten',
  name: 'Make Ten',
  bangla: 'দশ বানাও',
  players: { min: 1, max: 6 },
  kinds: ['brain', 'skill'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Find neighboring numbers that make 10 together.',
      rules: [
        'The board is full of numbers from 1 to 9.',
        'Tap two or three numbers that touch each other, side by side or one above the other, and make 10 together.',
        'You get a point for every number, and the numbers are gone.',
        'In turn: one ten in each turn. If you find nothing, say so. When nobody finds one, the phone shows a ten. Everybody has equally many turns, and most points wins.',
        'Against the clock: everybody has a minute and a board of their own. You can also play this alone.',
      ],
    },
    bn: {
      about: 'পাশাপাশি এমন সংখ্যা খুঁজুন যেগুলো মিলে ১০ হয়।',
      rules: [
        'বোর্ড ভরা ১ থেকে ৯ পর্যন্ত সংখ্যায়।',
        'পাশাপাশি বা ওপর-নিচে লেগে থাকা দুটো বা তিনটা সংখ্যা ছুঁয়ে দিন, যেগুলো মিলে ১০ হয়।',
        'প্রতিটা সংখ্যার জন্য এক পয়েন্ট, আর সংখ্যাগুলো বোর্ড থেকে চলে যায়।',
        'পালা করে: প্রতি পালায় একটা দশ। কিছু না পেলে বলে দিন। কেউ না পেলে ফোন একটা দশ দেখিয়ে দেয়। সবাই সমান পালা পায়, আর যার পয়েন্ট বেশি, সে জেতে।',
        'ঘড়ির সাথে: প্রত্যেকে এক মিনিট পায়, আর নিজের আলাদা বোর্ড। এটা একাও খেলা যায়।',
      ],
    },
    es: {
      name: 'Suma diez',
      about: 'Busca números vecinos que juntos sumen 10.',
      rules: [
        'El tablero está lleno de números del 1 al 9.',
        'Toca dos o tres números que se toquen, uno al lado del otro o uno encima del otro, y que sumen 10.',
        'Ganas un punto por cada número, y los números desaparecen.',
        'Por turnos: un diez en cada turno. Si no encuentras nada, dilo. Si nadie encuentra, el teléfono muestra un diez. Todos tienen los mismos turnos, y gana quien tiene más puntos.',
        'Contra el reloj: cada persona tiene un minuto y un tablero propio. También se puede jugar a solas.',
      ],
    },
    pt: {
      name: 'Some dez',
      about: 'Ache números vizinhos que juntos somam 10.',
      rules: [
        'O tabuleiro está cheio de números de 1 a 9.',
        'Toque em dois ou três números que se encostam, lado a lado ou um em cima do outro, e que somem 10.',
        'Você ganha um ponto por número, e os números somem.',
        'Um por vez: um dez em cada vez. Se não achar nada, avise. Se ninguém achar, o telefone mostra um dez. Todos jogam o mesmo número de vezes, e vence quem tiver mais pontos.',
        'Contra o relógio: cada pessoa tem um minuto e um tabuleiro só seu. Também dá para jogar sozinho.',
      ],
    },
    hi: {
      name: 'दस बनाओ',
      about: 'आस-पास के ऐसे अंक ढूँढें जो मिलकर 10 बनें।',
      rules: [
        'बोर्ड 1 से 9 के अंकों से भरा है।',
        'दो या तीन ऐसे अंक छुएँ जो अगल-बगल या ऊपर-नीचे सटे हों और मिलकर 10 बनें।',
        'हर अंक का एक पॉइंट, और वे अंक बोर्ड से हट जाते हैं।',
        'बारी-बारी: हर बारी में एक दस। कुछ न मिले तो बता दें। किसी को न मिले, तो फ़ोन एक दस दिखाता है। सबको बराबर बारियाँ मिलती हैं, और सबसे ज़्यादा पॉइंट वाला जीतता है।',
        'घड़ी के साथ: हर किसी को एक मिनट और अपना अलग बोर्ड मिलता है। इसे अकेले भी खेल सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
