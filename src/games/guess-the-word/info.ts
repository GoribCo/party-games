import type { GameInfo } from '../types';

export const guessTheWord = {
  slug: 'guess-the-word',
  name: 'Guess the Word',
  bangla: 'শব্দ ধরো',
  players: { min: 1, max: 6 },
  kinds: ['brain', 'fun'],
  level: 'hard',
  age: 8,
  trains: ['words'],
  text: {
    en: {
      about: 'Find the hidden word in six tries. Each guess shows which letters fit.',
      rules: [
        'Everybody gets a hidden word. Type any word with the same number of letters.',
        'A green square is a letter at the right place. A yellow circle is in the word, but at another place. A pale letter is not in the word.',
        'You have six tries. A hint shows one letter and costs a try. The fewer tries you need, the more points: from 6 down to 0.',
        'Either the phone chooses the words, or you choose them for each other. The phone does not check spelling; you decide together what counts.',
      ],
    },
    bn: {
      about: 'ছয় সুযোগে লুকানো শব্দটা খুঁজুন। প্রতিবার দেখা যায় কোন অক্ষর মিলেছে।',
      rules: [
        'প্রত্যেকে একটা লুকানো শব্দ পায়। সমান অক্ষরের যেকোনো শব্দ লিখুন।',
        'সবুজ চৌকো: অক্ষরটা ঠিক জায়গায়। হলুদ গোল: অক্ষরটা আছে, তবে অন্য জায়গায়। ফ্যাকাশে অক্ষর শব্দে নেই। ভাঙা দাগের সবুজ চৌকো: ব্যঞ্জনবর্ণ ঠিক, কিন্তু কার আলাদা, যেমন ক আর কা।',
        'ছয়টা সুযোগ। ইশারা একটা অক্ষর দেখায়, তাতে একটা সুযোগ খরচ হয়। যত কম সুযোগ লাগে, তত বেশি পয়েন্ট: ৬ থেকে ০।',
        'শব্দ ফোন বাছতে পারে, আবার একে অন্যের জন্যও বাছতে পারেন। ফোন বানান দেখে না; কোনটা চলবে, সবাই মিলে ঠিক করুন।',
      ],
    },
    es: {
      name: 'Adivina la palabra',
      about: 'Encuentra la palabra oculta en seis intentos. Cada intento muestra qué letras encajan.',
      rules: [
        'Cada uno recibe una palabra oculta. Escribe cualquier palabra con el mismo número de letras.',
        'Un cuadrado verde es una letra en su lugar. Un círculo amarillo está en la palabra, pero en otro lugar. Una letra pálida no está. Las tildes no importan.',
        'Tienes seis intentos. Una pista muestra una letra y cuesta un intento. Cuantos menos intentos, más puntos: de 6 a 0.',
        'Las palabras las elige el teléfono, o las elegís unos para otros. El teléfono no revisa la ortografía; decidid juntos qué vale.',
      ],
    },
    pt: {
      name: 'Adivinhe a palavra',
      about: 'Ache a palavra escondida em seis tentativas. Cada palpite mostra quais letras servem.',
      rules: [
        'Cada um recebe uma palavra escondida. Digite qualquer palavra com o mesmo número de letras.',
        'Um quadrado verde é uma letra no lugar certo. Um círculo amarelo está na palavra, mas em outro lugar. Uma letra pálida não está na palavra. Os acentos não importam.',
        'Você tem seis tentativas. Uma dica mostra uma letra e custa uma tentativa. Quanto menos tentativas, mais pontos: de 6 a 0.',
        'O telefone escolhe as palavras, ou vocês escolhem uns para os outros. O telefone não confere a ortografia; decidam juntos o que vale.',
      ],
    },
    hi: {
      name: 'शब्द पहचानो',
      about: 'छह मौक़ों में छिपा शब्द खोजें। हर बार दिखता है कि कौन से अक्षर सही बैठे।',
      rules: [
        'हर किसी को एक छिपा शब्द मिलता है। उतने ही अक्षरों का कोई भी शब्द लिखें।',
        'हरा चौकोर: अक्षर सही जगह पर है। पीला गोला: अक्षर शब्द में है, पर दूसरी जगह। फीका अक्षर शब्द में नहीं है। टूटी रेखा वाला हरा चौकोर: व्यंजन सही है, पर मात्रा दूसरी है, जैसे क और का।',
        'छह मौक़े हैं। संकेत एक अक्षर दिखाता है और एक मौक़ा ले लेता है। जितने कम मौक़े, उतने ज़्यादा अंक: 6 से 0 तक।',
        'शब्द फ़ोन चुनता है, या आप एक-दूसरे के लिए चुनते हैं। फ़ोन वर्तनी नहीं जाँचता; क्या चलेगा, मिलकर तय करें।',
      ],
    },
  },
} as const satisfies GameInfo;
