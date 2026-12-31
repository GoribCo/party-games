import type { GameInfo } from '../types';

export const capFlick = {
  slug: 'cap-flick',
  name: 'Cap Flick',
  bangla: 'ক্যাপ ফ্লিক',
  players: { min: 2, max: 6 },
  kinds: ['skill', 'fun'],
  level: 'easy',
  age: 4,
  text: {
    en: {
      about: 'Flick your bottle cap at the big circle. Stop inside it to score.',
      rules: [
        'Press on your cap, drag back and let go.',
        'If the whole cap stops inside the big circle, you fill one of your score circles.',
        'The first player to fill all their circles wins. Choose 6 to 12 circles.',
        'Two more ways to play: a circle that moves, and Bump, where caps stay on the table and can be knocked away.',
      ],
    },
    bn: {
      about: 'বোতলের ছিপি টোকা মেরে বড় বৃত্তে পাঠান। ভেতরে থামলেই পয়েন্ট।',
      rules: [
        'আপনার ছিপিতে চাপ দিন, পেছনে টানুন, তারপর ছেড়ে দিন।',
        'পুরো ছিপিটা বড় বৃত্তের ভেতরে থামলে আপনার একটা স্কোরের বৃত্ত ভরবে।',
        'যে আগে নিজের সব বৃত্ত ভরবে, সে জিতবে। ৬ থেকে ১২টা বৃত্ত বেছে নিন।',
        'আরও দুই নিয়মে খেলা যায়: চলন্ত বৃত্ত, আর ধাক্কা, যেখানে ছিপি টেবিলেই থাকে আর অন্যরা ধাক্কা মেরে সরাতে পারে।',
      ],
    },
    es: {
      name: 'Lanza la chapa',
      about: 'Lanza tu chapa hacia el círculo grande. Si se para dentro, puntúas.',
      rules: [
        'Pulsa tu chapa, arrastra hacia atrás y suelta.',
        'Si la chapa entera se para dentro del círculo grande, llenas uno de tus círculos de puntos.',
        'Gana quien llena primero todos sus círculos. Elige de 6 a 12 círculos.',
        'Hay dos formas más de jugar: un círculo que se mueve, y Choque, donde las chapas se quedan en la mesa y se pueden echar.',
      ],
    },
    pt: {
      name: 'Lance a tampinha',
      about: 'Lance sua tampinha no círculo grande. Se parar dentro, você pontua.',
      rules: [
        'Pressione sua tampinha, arraste para trás e solte.',
        'Se a tampinha inteira parar dentro do círculo grande, você preenche um dos seus círculos de pontos.',
        'Vence quem preencher primeiro todos os seus círculos. Escolha de 6 a 12 círculos.',
        'Há mais dois modos: um círculo que se move, e Batida, em que as tampinhas ficam na mesa e podem ser jogadas para fora.',
      ],
    },
    hi: {
      name: 'ढक्कन उछालो',
      about: 'बोतल के ढक्कन को बड़े घेरे की ओर उछालें। अंदर रुका तो अंक आपका।',
      rules: [
        'अपने ढक्कन को दबाएँ, पीछे खींचें और छोड़ दें।',
        'पूरा ढक्कन बड़े घेरे के अंदर रुके, तो आपका एक स्कोर वाला घेरा भर जाता है।',
        'जो पहले अपने सारे घेरे भर ले, वह जीतता है। 6 से 12 घेरे चुनें।',
        'खेलने के दो और तरीके: चलता घेरा, और टक्कर, जिसमें ढक्कन मेज़ पर ही रहते हैं और उन्हें टक्कर मारकर हटाया जा सकता है।',
      ],
    },
  },
} as const satisfies GameInfo;
