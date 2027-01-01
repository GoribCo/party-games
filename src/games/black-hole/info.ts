import type { GameInfo } from '../types';

export const blackHole = {
  slug: 'black-hole',
  name: 'Black Hole',
  bangla: 'ব্ল্যাক হোল',
  players: { min: 2, max: 2 },
  kinds: ['brain'],
  level: 'middle',
  age: 8,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Fill a triangle with numbers. The last empty circle swallows everything around it!',
      rules: [
        'The large triangle has 21 circles, the small one 15.',
        'Take turns writing your numbers into free circles: first your 1, then your 2, and so on.',
        'At the end one circle stays empty. That is the black hole.',
        'The hole takes every number that touches it. Add up your own ones.',
        'The lower sum wins, so keep your large numbers away from it.',
      ],
    },
    bn: {
      about: 'ত্রিভুজটা সংখ্যায় ভরুন। শেষ খালি গোল্লাটা চারপাশের সব গিলে খায়!',
      rules: [
        'বড় ত্রিভুজে ২১টা গোল্লা, ছোটটায় ১৫টা।',
        'পালা করে খালি গোল্লায় নিজের সংখ্যা লিখুন: আগে ১, তারপর ২, এভাবে।',
        'শেষে একটা গোল্লা খালি থাকে। সেটাই ব্ল্যাক হোল।',
        'তার গায়ে লাগা সব সংখ্যা সে গিলে খায়। নিজের গেলা সংখ্যাগুলো যোগ করুন।',
        'যার যোগফল কম, সে জেতে। তাই বড় সংখ্যা দূরে রাখুন।',
      ],
    },
    es: {
      name: 'Agujero negro',
      about: 'Llena un triángulo de números. ¡El último círculo vacío se traga todo lo que lo rodea!',
      rules: [
        'El triángulo grande tiene 21 círculos y el pequeño, 15.',
        'Por turnos, escribe tus números en círculos libres: primero tu 1, luego tu 2, y así.',
        'Al final queda un círculo vacío. Ese es el agujero negro.',
        'El agujero se lleva todos los números que lo tocan. Suma los tuyos.',
        'Gana la suma más baja, así que aleja tus números grandes.',
      ],
    },
    pt: {
      name: 'Buraco negro',
      about: 'Encha um triângulo de números. O último círculo vazio engole tudo em volta!',
      rules: [
        'O triângulo grande tem 21 círculos e o pequeno, 15.',
        'Na sua vez, escreva os seus números em círculos livres: primeiro o 1, depois o 2, e assim por diante.',
        'No fim sobra um círculo vazio. Esse é o buraco negro.',
        'O buraco leva todos os números que encostam nele. Some os seus.',
        'Ganha a menor soma, então mantenha seus números grandes longe dele.',
      ],
    },
    hi: {
      name: 'ब्लैक होल',
      about: 'त्रिभुज को अंकों से भरें। आख़िरी ख़ाली गोला आसपास का सब निगल जाता है!',
      rules: [
        'बड़े त्रिभुज में 21 गोले हैं, छोटे में 15।',
        'बारी-बारी से ख़ाली गोलों में अपने अंक लिखें: पहले 1, फिर 2, और इसी तरह आगे।',
        'अंत में एक गोला ख़ाली रह जाता है। वही ब्लैक होल है।',
        'वह अपने से सटे सारे अंक निगल जाता है। अपने निगले हुए अंक जोड़ें।',
        'कम जोड़ वाला जीतता है, इसलिए बड़े अंक उससे दूर रखें।',
      ],
    },
  },
} as const satisfies GameInfo;
