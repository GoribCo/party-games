import type { GameInfo } from '../types';

export const sendAcross = {
  slug: 'send-across',
  name: 'Send Across',
  bangla: 'ওপারে পাঠাও',
  players: { min: 2, max: 2 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 4,
  text: {
    en: {
      about: 'Roll the die and send your discs across until your side is empty.',
      rules: [
        'Each player starts with 6 or 8 discs. Whoever starts has one more.',
        'Roll the die. That many of your discs go to the other side.',
        'If the number is higher than the discs you have, nothing moves. The last discs need the exact number.',
        'Whoever empties their side first wins. After 15 rolls each, fewer discs wins.',
        'Choose a die: roll two dice and take the one you like better.',
      ],
    },
    bn: {
      about: 'ছক্কা চালুন আর গুটি ওপাশে পাঠান, যতক্ষণ না নিজের দিক খালি হয়।',
      rules: [
        'প্রত্যেকে ৬ বা ৮টা গুটি নিয়ে শুরু করে। যে আগে চালে, তার একটা বেশি।',
        'ছক্কা চালুন। যত পড়বে, ততগুলো গুটি ওপাশে যাবে।',
        'হাতে যত গুটি আছে তার চেয়ে বেশি পড়লে কিছু নড়বে না। শেষ গুটিগুলোর জন্য ঠিক সংখ্যাটাই লাগবে।',
        'যে আগে নিজের দিক খালি করে, সে জেতে। ১৫ বার করে চালার পর যার গুটি কম, সে জেতে।',
        'ছক্কা বেছে নিন: দুটো ছক্কা চালুন আর যেটা পছন্দ সেটা নিন।',
      ],
    },
    es: {
      name: 'Al otro lado',
      about: 'Tira el dado y manda tus fichas al otro lado hasta vaciar el tuyo.',
      rules: [
        'Cada jugador empieza con 6 u 8 fichas. Quien empieza tiene una más.',
        'Tira el dado. Ese número de fichas pasa al otro lado.',
        'Si sale más de lo que tienes, no se mueve nada. Para las últimas fichas hace falta el número exacto.',
        'Gana quien vacía antes su lado. Tras 15 tiradas cada uno, gana quien tiene menos fichas.',
        'Elige un dado: tira dos dados y quédate con el que prefieras.',
      ],
    },
    pt: {
      name: 'Para o outro lado',
      about: 'Jogue o dado e mande suas fichas para o outro lado até esvaziar o seu.',
      rules: [
        'Cada jogador começa com 6 ou 8 fichas. Quem começa tem uma a mais.',
        'Jogue o dado. Esse número de fichas passa para o outro lado.',
        'Se sair mais do que você tem, nada se move. Para as últimas fichas é preciso o número exato.',
        'Vence quem esvaziar o seu lado primeiro. Depois de 15 jogadas cada, vence quem tiver menos fichas.',
        'Escolha um dado: jogue dois dados e fique com o que preferir.',
      ],
    },
    hi: {
      name: 'उस पार भेजो',
      about: 'पासा फेंकें और गोटियाँ उस पार भेजें, जब तक आपकी तरफ़ ख़ाली न हो जाए।',
      rules: [
        'हर खिलाड़ी 6 या 8 गोटियों से शुरू करता है। जो पहले खेलता है, उसके पास एक ज़्यादा।',
        'पासा फेंकें। जितना आए, उतनी गोटियाँ दूसरी तरफ़ जाती हैं।',
        'अगर आपकी गोटियों से ज़्यादा आए, तो कुछ नहीं हिलता। आख़िरी गोटियों के लिए ठीक वही अंक चाहिए।',
        'जो पहले अपनी तरफ़ ख़ाली करे, वह जीतता है। 15-15 बार के बाद जिसकी गोटियाँ कम, वह जीतता है।',
        'पासा चुनें: दो पासे फेंकें और जो पसंद हो वह लें।',
      ],
    },
  },
} as const satisfies GameInfo;
