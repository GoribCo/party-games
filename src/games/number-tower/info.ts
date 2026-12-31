import type { GameInfo } from '../types';

export const numberTower = {
  slug: 'number-tower',
  name: 'Number Tower',
  bangla: 'সংখ্যার মিনার',
  players: { min: 2, max: 4 },
  kinds: ['luck'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Add, take away, and build a tower. Whose top floor has the best number?',
      rules: [
        'Everybody has a tower with nine floors.',
        'On your turn, roll two dice or draw a card. The sign beside the next floor says whether the number is added or taken away.',
        'Up and down: the first floor counts as plus, then plus and minus take turns. The number may go below zero. The highest number at the top wins.',
        'Down from 100: everybody starts at 100 and always takes away. The lowest number at the top wins.',
        'With equal numbers several players win together.',
      ],
    },
    bn: {
      about: 'যোগ করুন, বিয়োগ করুন, আর মিনার তুলুন। কার চূড়ার সংখ্যা সেরা?',
      rules: [
        'সবার নয় তলার একটা মিনার আছে।',
        'নিজের পালায় দুটো ছক্কা চালুন বা একটা কার্ড তুলুন। পরের তলার পাশের চিহ্ন বলে সংখ্যাটা যোগ হবে, না বিয়োগ।',
        'ওঠা-নামা: প্রথম তলা যোগ, তারপর একবার যোগ, একবার বিয়োগ। সংখ্যা শূন্যের নিচেও যেতে পারে। চূড়ায় যার সংখ্যা বড়, সে জেতে।',
        '১০০ থেকে নিচে: সবাই ১০০ থেকে শুরু করে আর সবসময় বিয়োগ করে। চূড়ায় যার সংখ্যা ছোট, সে জেতে।',
        'সংখ্যা সমান হলে কয়েকজন একসাথে জেতে।',
      ],
    },
    es: {
      name: 'Torre de números',
      about: 'Suma, resta y construye una torre. ¿Quién tiene el mejor número arriba?',
      rules: [
        'Cada persona tiene una torre de nueve pisos.',
        'En tu turno, tira dos dados o roba una carta. El signo junto al siguiente piso dice si el número se suma o se resta.',
        'Subir y bajar: el primer piso suma; después se alternan más y menos. El número puede bajar de cero. Gana el número más alto en la cima.',
        'Desde 100 hacia abajo: todos empiezan en 100 y siempre restan. Gana el número más bajo en la cima.',
        'Con números iguales ganan varios juntos.',
      ],
    },
    pt: {
      name: 'Torre de números',
      about: 'Some, tire e construa uma torre. Quem tem o melhor número no topo?',
      rules: [
        'Cada pessoa tem uma torre de nove andares.',
        'Na sua vez, jogue dois dados ou compre uma carta. O sinal ao lado do próximo andar diz se o número soma ou tira.',
        'Sobe e desce: o primeiro andar soma; depois mais e menos se alternam. O número pode ficar abaixo de zero. O maior número no topo vence.',
        'De 100 para baixo: todos começam com 100 e sempre tiram. O menor número no topo vence.',
        'Com números iguais, vários vencem juntos.',
      ],
    },
    hi: {
      name: 'अंकों की मीनार',
      about: 'जोड़ें, घटाएँ और मीनार बनाएँ। किसकी चोटी पर सबसे अच्छा अंक है?',
      rules: [
        'हर किसी की नौ मंज़िल की मीनार है।',
        'अपनी बारी में दो पासे फेंकें या एक कार्ड निकालें। अगली मंज़िल के पास का चिह्न बताता है कि अंक जुड़ेगा या घटेगा।',
        'ऊपर-नीचे: पहली मंज़िल जुड़ती है, फिर जोड़ और घटाव बारी-बारी से। अंक शून्य से नीचे भी जा सकता है। चोटी पर सबसे बड़ा अंक जीतता है।',
        '100 से नीचे: सब 100 से शुरू करते हैं और हमेशा घटाते हैं। चोटी पर सबसे छोटा अंक जीतता है।',
        'अंक बराबर हों तो कई लोग साथ जीतते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
