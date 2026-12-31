import type { GameInfo } from '../types';

export const dominoChain = {
  slug: 'domino-chain',
  name: 'Domino Chain',
  bangla: 'ডমিনোর শিকল',
  players: { min: 2, max: 4 },
  kinds: ['luck'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Two dice make a domino. Add it if it fits, and fill your chain first.',
      rules: [
        'Everybody has a chain that starts with the same domino, 3 and 6.',
        'On your turn, roll two dice. They are a domino. If one of them shows the number at the end of your chain, it is added, and the other number is the new end.',
        "If it does not fit, you have a second try. Then it is the next player's turn.",
        'The first full chain wins. The round is always finished, so several players can win together.',
      ],
    },
    bn: {
      about: 'দুটো ছক্কায় একটা ডমিনো। মিললে জুড়ুন, আর সবার আগে শিকল পুরো করুন।',
      rules: [
        'সবার শিকল একই ডমিনো দিয়ে শুরু হয়: ৩ আর ৬।',
        'নিজের পালায় দুটো ছক্কা চালুন। সেটাই একটা ডমিনো। কোনো একটায় শিকলের শেষের সংখ্যা উঠলে সেটা জুড়ে যায়, আর অন্য সংখ্যাটা হয় নতুন শেষ।',
        'না মিললে আরেকবার চেষ্টা করতে পারবেন। তারপর পরের জনের পালা।',
        'যার শিকল আগে পুরো হয়, সে জেতে। রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Cadena de dominó',
      about: 'Dos dados forman una ficha. Añádela si encaja y completa tu cadena.',
      rules: [
        'Todas las cadenas empiezan con la misma ficha: 3 y 6.',
        'En tu turno, tira dos dados: forman una ficha. Si uno muestra el número del final de tu cadena, se añade, y el otro número es el nuevo final.',
        'Si no encaja, tienes un segundo intento. Después le toca a la siguiente persona.',
        'Gana la primera cadena completa. La ronda siempre se termina, así que pueden ganar varios juntos.',
      ],
    },
    pt: {
      name: 'Corrente de dominó',
      about: 'Dois dados formam uma peça. Junte se encaixar e complete a corrente.',
      rules: [
        'Todas as correntes começam com a mesma peça: 3 e 6.',
        'Na sua vez, jogue dois dados: eles formam uma peça. Se um deles mostra o número do fim da sua corrente, ela entra, e o outro número é o novo fim.',
        'Se não encaixar, você tem uma segunda tentativa. Depois é a vez da próxima pessoa.',
        'A primeira corrente completa vence. A rodada sempre termina, então vários podem vencer juntos.',
      ],
    },
    hi: {
      name: 'डोमिनो की कड़ी',
      about: 'दो पासों से एक डोमिनो। मिले तो जोड़ें और सबसे पहले कड़ी पूरी करें।',
      rules: [
        'सबकी कड़ी एक ही डोमिनो से शुरू होती है: 3 और 6।',
        'अपनी बारी में दो पासे फेंकें। वही एक डोमिनो है। किसी एक पर कड़ी के सिरे वाला अंक आए तो वह जुड़ जाता है, और दूसरा अंक नया सिरा बनता है।',
        'न मिले तो एक और मौक़ा मिलता है। फिर अगले खिलाड़ी की बारी।',
        'जिसकी कड़ी पहले पूरी हो, वह जीतता है। राउंड हमेशा पूरा होता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
