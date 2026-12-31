import type { GameInfo } from '../types';

export const diceRows = {
  slug: 'dice-rows',
  name: 'Dice Rows',
  bangla: 'ছক্কার সারি',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  text: {
    en: {
      about: 'Roll for a column, fill it from the top, and collect rows of three.',
      rules: [
        'The board has six columns, one for each number on the die.',
        'On your turn, roll the die. Your mark goes on the next free square of that column, from the top.',
        'Three of your marks in a row are a point: across, down or slanting. A fourth one in the same row is another point.',
        'The other way to play: you also choose the sign, round or square. Whoever finishes round–square–round gets the point, no matter who made the other signs.',
        'A full column does not count: the die rolls on. When the board is full, most points wins.',
      ],
    },
    bn: {
      about: 'ছক্কা চেলে সারি পান, ওপর থেকে ভরুন, আর পরপর তিনটা মেলান।',
      rules: [
        'বোর্ডে ছয়টা খাড়া সারি আছে, ছক্কার প্রতিটা সংখ্যার জন্য একটা।',
        'নিজের পালায় ছক্কা চালুন। ওই সারির ওপর থেকে পরের খালি ঘরে আপনার চিহ্ন বসে।',
        'নিজের তিনটা চিহ্ন পরপর মিললে এক পয়েন্ট: পাশাপাশি, ওপর-নিচ বা কোনাকুনি। একই লাইনে চার নম্বরটা মিললে আরও এক পয়েন্ট।',
        'অন্য নিয়মে চিহ্নও নিজে বাছবেন: গোল বা চারকোনা। যে গোল–চারকোনা–গোল শেষ করে, পয়েন্ট তার, বাকি চিহ্ন যারই হোক।',
        'ভরা সারি ধরা হয় না: ছক্কা আবার ঘোরে। বোর্ড ভরে গেলে যার পয়েন্ট বেশি, সে জেতে।',
      ],
    },
    es: {
      name: 'Filas con dado',
      about: 'Tira para saber la columna, llénala desde arriba y junta filas de tres.',
      rules: [
        'El tablero tiene seis columnas, una para cada número del dado.',
        'En tu turno, tira el dado. Tu marca va a la siguiente casilla libre de esa columna, desde arriba.',
        'Tres marcas tuyas seguidas valen un punto: en horizontal, vertical o diagonal. Una cuarta en la misma fila vale otro punto.',
        'La otra forma de jugar: eliges también el signo, círculo o cuadrado. Quien completa círculo–cuadrado–círculo gana el punto, sin importar de quién sean los otros signos.',
        'Una columna llena no cuenta: el dado sigue rodando. Con el tablero lleno, gana quien tiene más puntos.',
      ],
    },
    pt: {
      name: 'Fileiras com dado',
      about: 'Jogue para saber a coluna, encha de cima para baixo e junte fileiras de três.',
      rules: [
        'O tabuleiro tem seis colunas, uma para cada número do dado.',
        'Na sua vez, jogue o dado. Sua marca vai para a próxima casa livre dessa coluna, de cima para baixo.',
        'Três marcas suas seguidas valem um ponto: na horizontal, vertical ou diagonal. Uma quarta na mesma linha vale outro ponto.',
        'O outro modo: você também escolhe o sinal, círculo ou quadrado. Quem completa círculo–quadrado–círculo ganha o ponto, não importa de quem são os outros sinais.',
        'Coluna cheia não conta: o dado continua rolando. Com o tabuleiro cheio, vence quem tiver mais pontos.',
      ],
    },
    hi: {
      name: 'पासे की क़तारें',
      about: 'पासे से कॉलम पाएँ, ऊपर से भरें और लगातार तीन जोड़ें।',
      rules: [
        'बोर्ड में छह कॉलम हैं, पासे के हर अंक के लिए एक।',
        'अपनी बारी में पासा फेंकें। आपका निशान उस कॉलम के ऊपर से अगले ख़ाली खाने में जाता है।',
        'अपने तीन निशान लगातार हों तो एक अंक: आड़े, खड़े या तिरछे। उसी क़तार में चौथा भी हो, तो एक अंक और।',
        'दूसरा तरीका: निशान भी आप चुनते हैं, गोल या चौकोर। जो गोल–चौकोर–गोल पूरा करे, अंक उसका, बाक़ी निशान चाहे किसी के हों।',
        'भरा हुआ कॉलम नहीं गिना जाता: पासा फिर घूमता है। बोर्ड भरने पर सबसे ज़्यादा अंक वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
