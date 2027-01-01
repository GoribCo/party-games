import type { GameInfo } from '../types';

export const circleTheDots = {
  slug: 'circle-the-dots',
  name: 'Circle the Dots',
  bangla: 'বিন্দু ঘেরা',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Roll, and circle that many dots. Space gets tight quickly!',
      rules: [
        'Roll the die and circle exactly that many free dots. They have to lie side by side or one above the other.',
        'Every dot you circle is a point.',
        'After each round the order turns round, so the last player starts the next round.',
        'The first time there is no room for a number, the round is played to the end, and then the game is over.',
        'Most dots wins. Leave gaps that are too small for the others!',
      ],
    },
    bn: {
      about: 'ছক্কা চালুন, আর ততগুলো বিন্দু ঘিরে ফেলুন। জায়গা দ্রুত ফুরিয়ে আসে!',
      rules: [
        'ছক্কা চালুন আর ঠিক ততগুলো খালি বিন্দু ঘিরুন। বিন্দুগুলো পাশাপাশি বা ওপর-নিচে লাগোয়া হতে হবে।',
        'ঘেরা প্রতিটা বিন্দু এক পয়েন্ট।',
        'প্রতি রাউন্ডের পর ক্রম উল্টে যায়, মানে শেষের জন পরের রাউন্ড শুরু করে।',
        'কোনো সংখ্যার জায়গা প্রথমবার না মিললে সেই রাউন্ড শেষ করে খেলা শেষ।',
        'যার বিন্দু বেশি, সে জেতে। এমন ফাঁক রাখুন যা অন্যদের জন্য ছোট!',
      ],
    },
    es: {
      name: 'Rodea los puntos',
      about: 'Tira y rodea esa cantidad de puntos. ¡El sitio se acaba enseguida!',
      rules: [
        'Tira el dado y rodea exactamente esa cantidad de puntos libres. Tienen que estar uno al lado del otro o uno encima del otro.',
        'Cada punto que rodeas vale un punto.',
        'Después de cada ronda el orden se invierte: quien jugó al final empieza la siguiente.',
        'La primera vez que un número no cabe, se termina la ronda y se acaba la partida.',
        'Gana quien tenga más puntos. ¡Deja huecos demasiado pequeños para los demás!',
      ],
    },
    pt: {
      name: 'Cerque os pontos',
      about: 'Jogue o dado e cerque essa quantidade de pontos. O espaço acaba rápido!',
      rules: [
        'Jogue o dado e cerque exatamente essa quantidade de pontos livres. Eles têm que estar lado a lado ou um acima do outro.',
        'Cada ponto cercado vale um ponto.',
        'Depois de cada rodada a ordem se inverte: quem jogou por último começa a próxima.',
        'Na primeira vez que um número não couber, a rodada vai até o fim e o jogo acaba.',
        'Ganha quem tem mais pontos. Deixe espaços pequenos demais para os outros!',
      ],
    },
    hi: {
      name: 'बिंदु घेरो',
      about: 'पासा फेंकें और उतने बिंदु घेरें। जगह जल्दी कम पड़ जाती है!',
      rules: [
        'पासा फेंकें और ठीक उतने ख़ाली बिंदु घेरें। वे अगल-बग़ल या ऊपर-नीचे सटे होने चाहिए।',
        'घेरा हुआ हर बिंदु एक अंक है।',
        'हर राउंड के बाद क्रम उलट जाता है, यानी आख़िरी खिलाड़ी अगला राउंड शुरू करता है।',
        'जब पहली बार किसी अंक के लिए जगह न मिले, तो वह राउंड पूरा होता है और खेल ख़त्म।',
        'जिसके बिंदु ज़्यादा, वह जीतता है। ऐसी जगहें छोड़ें जो दूसरों के लिए छोटी हों!',
      ],
    },
  },
} as const satisfies GameInfo;
