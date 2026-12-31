import type { GameInfo } from '../types';

export const rememberThePictures = {
  slug: 'remember-the-pictures',
  name: 'Remember the Pictures',
  bangla: 'ছবি মনে রাখি',
  players: { min: 1, max: 6 },
  kinds: ['brain'],
  level: 'middle',
  age: 6,
  trains: ['memory'],
  text: {
    en: {
      about: 'Everybody looks at the pictures together. Then each player puts them back from memory, in secret.',
      rules: [
        'All players look at the same 6 or 9 pictures for 5, 10 or 15 seconds. Then they are hidden.',
        'The phone goes round. Each player chooses from 12 pictures and puts them where they were. The others look away.',
        'When everybody is done, all answers are shown next to the right pictures.',
        'Every right picture in the right place is a point. The next round has new pictures, and somebody else goes first.',
        'After 1, 3 or 5 rounds, most points win. Alone, try to get them all.',
      ],
    },
    bn: {
      about: 'সবাই একসাথে ছবিগুলো দেখে। তারপর প্রত্যেকে গোপনে, মনে করে সেগুলো জায়গামতো বসায়।',
      rules: [
        'সবাই একই ৬ বা ৯টা ছবি ৫, ১০ বা ১৫ সেকেন্ড দেখে। তারপর সেগুলো ঢেকে যায়।',
        'ফোন হাতে হাতে ঘোরে। প্রত্যেকে ১২টা ছবি থেকে বেছে যেখানে যেটা ছিল সেখানে বসায়। অন্যরা তাকাবে না।',
        'সবার শেষ হলে আসল ছবির পাশে সবার উত্তর দেখা যায়।',
        'ঠিক জায়গায় ঠিক ছবি মানে এক পয়েন্ট। পরের রাউন্ডে নতুন ছবি, আর অন্য কেউ আগে বসায়।',
        '১, ৩ বা ৫ রাউন্ড পর যার পয়েন্ট বেশি, সে জেতে। একা খেললে সবগুলো ঠিক করার চেষ্টা করুন।',
      ],
    },
    es: {
      name: 'Recuerda los dibujos',
      about: 'Todos miran los dibujos a la vez. Después, cada persona los coloca de memoria, en secreto.',
      rules: [
        'Todos miran los mismos 6 o 9 dibujos durante 5, 10 o 15 segundos. Luego se ocultan.',
        'El teléfono va pasando. Cada persona elige entre 12 dibujos y los pone donde estaban. Los demás no miran.',
        'Cuando todos han terminado, se ven todas las respuestas junto a los dibujos correctos.',
        'Cada dibujo correcto en su lugar vale un punto. En la ronda siguiente hay dibujos nuevos y empieza otra persona.',
        'Tras 1, 3 o 5 rondas gana quien tenga más puntos. A solas, intenta acertarlos todos.',
      ],
    },
    pt: {
      name: 'Lembre as figuras',
      about: 'Todos olham as figuras juntos. Depois, cada pessoa as coloca no lugar de memória, em segredo.',
      rules: [
        'Todos olham as mesmas 6 ou 9 figuras por 5, 10 ou 15 segundos. Depois elas são escondidas.',
        'O telefone vai passando. Cada pessoa escolhe entre 12 figuras e as põe onde estavam. Os outros não olham.',
        'Quando todos terminam, todas as respostas aparecem ao lado das figuras certas.',
        'Cada figura certa no lugar certo vale um ponto. Na rodada seguinte há figuras novas e outra pessoa começa.',
        'Depois de 1, 3 ou 5 rodadas, vence quem tiver mais pontos. Sozinho, tente acertar todas.',
      ],
    },
    hi: {
      name: 'तस्वीरें याद रखो',
      about: 'सब साथ में तस्वीरें देखते हैं। फिर हर कोई छिपाकर उन्हें याद से सही जगह रखता है।',
      rules: [
        'सब एक ही 6 या 9 तस्वीरें 5, 10 या 15 सेकंड देखते हैं। फिर वे छिप जाती हैं।',
        'फ़ोन बारी-बारी घूमता है। हर कोई 12 तस्वीरों में से चुनकर उन्हें वहीं रखता है जहाँ वे थीं। बाक़ी लोग नहीं देखते।',
        'सबका हो जाने पर असली तस्वीरों के साथ सबके जवाब दिखते हैं।',
        'सही जगह पर सही तस्वीर का एक अंक। अगले राउंड में नई तस्वीरें, और कोई दूसरा पहले रखता है।',
        '1, 3 या 5 राउंड के बाद सबसे ज़्यादा अंक वाला जीतता है। अकेले हों, तो सब सही रखने की कोशिश करें।',
      ],
    },
  },
} as const satisfies GameInfo;
