import type { GameInfo } from '../types';

export const numberTicTacToe = {
  slug: 'number-tic-tac-toe',
  name: 'Number Tic-Tac-Toe',
  bangla: 'সংখ্যার কাটাকুটি',
  players: { min: 2, max: 2 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Tic-tac-toe where the cards decide. Draw a number, take its square, and get three in a row.',
      rules: [
        'Every square has a number, and there is one card for every square.',
        'On your turn, draw a card. The square with that number is yours.',
        'Three of your squares in a row win: across, down or slanting. If the board is full before that, it is a draw.',
        'On the color board there are four colors with the numbers 1 to 6. A card shows a color and a number.',
        'If you prefer to think, draw two cards each turn: keep one, and the other goes back into the deck.',
      ],
    },
    bn: {
      about: 'কাটাকুটি খেলা, তবে ঠিক করে কার্ড। সংখ্যা তুলুন, সেই ঘর নিন, আর পরপর তিনটা মেলান।',
      rules: [
        'প্রতিটা ঘরে একটা সংখ্যা আছে, আর প্রতিটা ঘরের জন্য একটা করে কার্ড।',
        'নিজের পালায় একটা কার্ড তুলুন। যে ঘরে সেই সংখ্যা, সেটা আপনার।',
        'পাশাপাশি, ওপর-নিচ বা কোনাকুনি পরপর তিনটা ঘর নিজের হলে জয়। তার আগেই বোর্ড ভরে গেলে ড্র।',
        'রঙের বোর্ডে চারটা রং, প্রতিটায় ১ থেকে ৬। কার্ডে রং আর সংখ্যা দুটোই থাকে।',
        'ভেবে খেলতে চাইলে প্রতি পালায় দুটো কার্ড তুলুন: একটা রাখুন, অন্যটা ফেরত যাবে।',
      ],
    },
    es: {
      name: 'Tres en raya con números',
      about: 'Un tres en raya en el que mandan las cartas. Roba un número, toma su casilla y haz tres seguidas.',
      rules: [
        'Cada casilla tiene un número y hay una carta para cada casilla.',
        'En tu turno, roba una carta. La casilla con ese número es tuya.',
        'Ganas con tres casillas seguidas: en horizontal, vertical o diagonal. Si el tablero se llena antes, es empate.',
        'En el tablero de colores hay cuatro colores con números del 1 al 6. La carta muestra un color y un número.',
        'Si prefieres pensar, roba dos cartas por turno: te quedas con una y la otra vuelve al mazo.',
      ],
    },
    pt: {
      name: 'Jogo da velha com números',
      about: 'Um jogo da velha em que as cartas decidem. Compre um número, pegue a casa dele e faça três seguidas.',
      rules: [
        'Cada casa tem um número, e há uma carta para cada casa.',
        'Na sua vez, compre uma carta. A casa com esse número é sua.',
        'Vence quem fizer três casas seguidas: na horizontal, vertical ou diagonal. Se o tabuleiro encher antes, é empate.',
        'No tabuleiro de cores há quatro cores com os números de 1 a 6. A carta mostra uma cor e um número.',
        'Se preferir pensar, compre duas cartas por vez: fique com uma, e a outra volta para o monte.',
      ],
    },
    hi: {
      name: 'अंकों का काटा-ज़ीरो',
      about: 'काटा-ज़ीरो, जिसमें कार्ड तय करते हैं। अंक निकालें, उसका खाना लें और लगातार तीन बनाएँ।',
      rules: [
        'हर खाने में एक अंक है, और हर खाने का एक कार्ड है।',
        'अपनी बारी में एक कार्ड निकालें। जिस खाने में वह अंक है, वह आपका।',
        'लगातार तीन खाने आपके हों, तो जीत: आड़े, खड़े या तिरछे। उससे पहले बोर्ड भर जाए, तो बराबरी।',
        'रंगों वाले बोर्ड पर चार रंग हैं, हर एक में 1 से 6। कार्ड पर रंग और अंक दोनों होते हैं।',
        'सोचकर खेलना हो, तो हर बारी में दो कार्ड निकालें: एक रखें, दूसरा गड्डी में लौट जाता है।',
      ],
    },
  },
} as const satisfies GameInfo;
