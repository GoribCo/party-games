import type { GameInfo } from '../types';

export const findInOrder = {
  slug: 'find-in-order',
  name: 'Find in Order',
  bangla: 'পরপর খুঁজি',
  players: { min: 1, max: 6 },
  kinds: ['brain'],
  level: 'middle',
  age: 6,
  trains: ['numbers', 'memory'],
  text: {
    en: {
      about: 'Numbers lie face down. Turn them over in order, 1, 2, 3… and remember where you saw the others.',
      rules: [
        'All cards lie face down in a random order. On your turn, look for the 1, then the 2, and so on.',
        'If it is the right number, it stays face up and you go on. If it is wrong, everybody sees it and your turn is over.',
        'Start again: after a mistake every card is turned face down again. Whoever finds all of them in one turn wins.',
        'Keep what you found: found cards stay face up, and each one is a point for whoever found it. Most points win.',
        'All together: you play as one team against the cards. Try to finish with few mistakes. This also works alone.',
      ],
    },
    bn: {
      about: 'সংখ্যাগুলো উল্টানো আছে। ১, ২, ৩… এভাবে পরপর উল্টান, আর অন্যগুলো কোথায় দেখেছেন মনে রাখুন।',
      rules: [
        'সব কার্ড এলোমেলোভাবে উল্টানো থাকে। নিজের পালায় প্রথমে ১ খুঁজুন, তারপর ২, এভাবে।',
        'ঠিক সংখ্যা হলে সেটা খোলা থাকে, আপনি চালিয়ে যান। ভুল হলে সবাই দেখে ফেলে, আর আপনার পালা শেষ।',
        'আবার শুরু থেকে: ভুল হলে সব কার্ড আবার উল্টে যায়। এক পালায় যে সবগুলো খুঁজে পাবে, সে জিতবে।',
        'যা পেলেন তা রইল: পাওয়া কার্ড খোলা থাকে, যে পেয়েছে তার এক পয়েন্ট। যার পয়েন্ট বেশি, সে জিতবে।',
        'সবাই একসাথে: সবাই এক দলে কার্ডের বিরুদ্ধে খেলুন। কম ভুলে শেষ করার চেষ্টা করুন। একাও খেলা যায়।',
      ],
    },
    es: {
      name: 'En orden',
      about: 'Los números están boca abajo. Dales la vuelta en orden, 1, 2, 3… y recuerda dónde viste los demás.',
      rules: [
        'Todas las fichas están boca abajo y mezcladas. En tu turno busca el 1, luego el 2, y así.',
        'Si es el número correcto, se queda a la vista y sigues. Si no lo es, todos lo ven y termina tu turno.',
        'Desde el principio: tras un error, todas vuelven a quedar boca abajo. Gana quien las encuentra todas en un turno.',
        'Lo encontrado se queda: las fichas halladas siguen a la vista y valen un punto para quien las encontró. Gana quien tenga más.',
        'Todos juntos: jugáis en equipo contra las fichas. Intentad acabar con pocos errores. También sirve para una persona.',
      ],
    },
    pt: {
      name: 'Em ordem',
      about: 'Os números estão virados para baixo. Vire na ordem, 1, 2, 3… e lembre onde você viu os outros.',
      rules: [
        'Todas as fichas estão viradas para baixo e misturadas. Na sua vez, procure o 1, depois o 2, e assim por diante.',
        'Se for o número certo, ele fica à mostra e você continua. Se for errado, todos veem e a sua vez termina.',
        'Do começo: depois de um erro, todas são viradas para baixo de novo. Vence quem encontrar todas em uma só vez.',
        'O que achou fica: as fichas encontradas continuam à mostra e valem um ponto para quem achou. Vence quem tiver mais.',
        'Todos juntos: vocês jogam em equipe contra as fichas. Tentem terminar com poucos erros. Também dá para jogar sozinho.',
      ],
    },
    hi: {
      name: 'क्रम से खोजो',
      about: 'अंक उलटे रखे हैं। उन्हें क्रम से पलटें, 1, 2, 3… और याद रखें कि बाक़ी कहाँ देखे थे।',
      rules: [
        'सारे कार्ड मिलाकर उलटे रखे हैं। अपनी बारी में पहले 1 खोजें, फिर 2, और इसी तरह आगे।',
        'सही अंक हो, तो वह खुला रहता है और आप आगे बढ़ते हैं। ग़लत हो, तो सब देख लेते हैं और आपकी बारी ख़त्म।',
        'फिर शुरू से: ग़लती पर सारे कार्ड फिर उलट जाते हैं। जो एक ही बारी में सब खोज ले, वह जीतता है।',
        'जो मिला वह रहा: मिले कार्ड खुले रहते हैं और खोजने वाले को एक अंक मिलता है। सबसे ज़्यादा अंक वाला जीतता है।',
        'सब मिलकर: सब एक टीम बनकर कार्डों के ख़िलाफ़ खेलें। कम ग़लतियों में पूरा करें। अकेले भी खेल सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
