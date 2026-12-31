import type { GameInfo } from '../types';

export const guessMyNumber = {
  slug: 'guess-my-number',
  name: 'Guess My Number',
  bangla: 'গোপন সংখ্যা',
  players: { min: 1, max: 2 },
  kinds: ['brain'],
  level: 'hard',
  age: 10,
  text: {
    en: {
      about: 'Each of you hides a secret number. Guess in turn, use the hints, and be the first to find the other one.',
      rules: [
        'Take the phone in turn and choose a secret number of 3 or 4 digits. No digit comes twice.',
        'Then put the phone where both can see it, and guess the other player’s number in turn.',
        'After each guess you see two hints: how many digits are in the right place, and how many are right but in another place.',
        'Example: the secret is 5281 and you guess 5823. The 5 is in the right place, the 8 and the 2 belong in another place.',
        'Whoever needs fewer guesses wins. If the first player finds the number, the second still has one last guess. Alone, you look for a number the phone has chosen.',
      ],
    },
    bn: {
      about: 'দুজনেই একটা করে গোপন সংখ্যা লুকান। পালা করে আন্দাজ করুন, সূত্র কাজে লাগান, আর আগে খুঁজে বের করুন।',
      rules: [
        'পালা করে ফোন নিয়ে ৩ বা ৪ অঙ্কের একটা গোপন সংখ্যা ঠিক করুন। কোনো অঙ্ক দুবার আসবে না।',
        'এরপর ফোনটা এমন জায়গায় রাখুন যেন দুজনেই দেখতে পান, আর পালা করে অন্যজনের সংখ্যা আন্দাজ করুন।',
        'প্রতিবার দুটো সূত্র পাবেন: কয়টা অঙ্ক ঠিক জায়গায় আছে, আর কয়টা অঙ্ক ঠিক কিন্তু অন্য জায়গায়।',
        'যেমন: গোপন সংখ্যা ৫২৮১, আপনি বললেন ৫৮২৩। ৫ ঠিক জায়গায়, ৮ আর ২ অন্য জায়গায়।',
        'যার কম আন্দাজ লাগবে, সে জিতবে। প্রথমজন খুঁজে পেলে দ্বিতীয়জন আরেকটা শেষ সুযোগ পায়। একা খেললে ফোনের ঠিক করা সংখ্যা খুঁজুন।',
      ],
    },
    es: {
      name: 'Adivina mi número',
      about: 'Cada uno esconde un número secreto. Adivinad por turnos, usad las pistas y encontrad antes el del otro.',
      rules: [
        'Por turnos, tomad el teléfono y elegid un número secreto de 3 o 4 cifras. Ninguna cifra se repite.',
        'Después dejad el teléfono a la vista de los dos y adivinad por turnos el número del otro.',
        'Tras cada intento hay dos pistas: cuántas cifras están en su sitio y cuántas son correctas pero van en otro sitio.',
        'Ejemplo: el secreto es 5281 y dices 5823. El 5 está en su sitio; el 8 y el 2 van en otro.',
        'Gana quien necesita menos intentos. Si el primero lo encuentra, el segundo tiene un último intento. A solas, buscas un número elegido por el teléfono.',
      ],
    },
    pt: {
      name: 'Adivinhe meu número',
      about: 'Cada um esconde um número secreto. Tentem um de cada vez, usem as dicas e achem primeiro o do outro.',
      rules: [
        'Um de cada vez, peguem o telefone e escolham um número secreto de 3 ou 4 algarismos. Nenhum se repete.',
        'Depois deixem o telefone à vista dos dois e tentem, um de cada vez, achar o número do outro.',
        'Depois de cada tentativa há duas dicas: quantos algarismos estão no lugar certo e quantos estão certos, mas em outro lugar.',
        'Exemplo: o segredo é 5281 e você diz 5823. O 5 está no lugar certo; o 8 e o 2 ficam em outro lugar.',
        'Vence quem precisar de menos tentativas. Se o primeiro achar, o segundo ainda tem uma última tentativa. Sozinho, você procura um número escolhido pelo telefone.',
      ],
    },
    hi: {
      name: 'मेरा नंबर बूझो',
      about: 'दोनों एक-एक गुप्त नंबर छिपाएँ। बारी-बारी से अंदाज़ा लगाएँ, इशारे समझें और दूसरे का नंबर पहले खोजें।',
      rules: [
        'बारी-बारी से फ़ोन लें और 3 या 4 अंकों का एक गुप्त नंबर चुनें। कोई अंक दो बार नहीं आता।',
        'फिर फ़ोन ऐसे रखें कि दोनों देख सकें, और बारी-बारी से दूसरे का नंबर बूझें।',
        'हर अंदाज़े के बाद दो इशारे मिलते हैं: कितने अंक सही जगह पर हैं, और कितने अंक सही हैं पर किसी और जगह के।',
        'जैसे: गुप्त नंबर 5281 है और आपने कहा 5823। 5 सही जगह पर है, 8 और 2 किसी और जगह के हैं।',
        'जिसे कम अंदाज़े लगें, वह जीतता है। पहला खिलाड़ी खोज ले, तो दूसरे को एक आख़िरी मौक़ा मिलता है। अकेले हों, तो फ़ोन का चुना नंबर खोजें।',
      ],
    },
  },
} as const satisfies GameInfo;
