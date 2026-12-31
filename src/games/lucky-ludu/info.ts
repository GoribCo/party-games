import type { GameInfo } from '../types';

export const luckyLudu = {
  slug: 'lucky-ludu',
  name: 'Lucky Ludu',
  bangla: 'লাকি লুডু',
  players: { min: 2, max: 6 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Roll the dice and be the first to cover every number. Pure luck.',
      rules: [
        'Roll the dice and cover that number on your board.',
        'If you covered one, roll again. If it was already covered, your turn ends.',
        'The first player to cover the whole board wins. Choose 1 to 6 sets of numbers.',
        'Two more ways to play: Lucky six, where a 6 always rolls again, and Knock out, where you can take a pawn off the leader.',
        'With number cards from 0 to 9 there are three more: the die says how many you draw, each covered number hides your next card, or everybody covers a number of their own. There, the first full board ends the game.',
        'Two more with cards: one number for all, where everybody covers the same five digits, and friends of ten, where a card covers the number that makes 10 with it. There you go on as long as the cards fit.',
      ],
    },
    bn: {
      about: 'ছক্কা মারুন আর সবার আগে সব সংখ্যা ঢেকে ফেলুন। পুরোটাই ভাগ্য।',
      rules: [
        'ছক্কা মারুন আর বোর্ডে সেই সংখ্যাটা ঢেকে দিন।',
        'একটা ঢাকতে পারলে আবার মারুন। আগেই ঢাকা থাকলে আপনার পালা শেষ।',
        'যে আগে পুরো বোর্ড ঢাকবে, সে জিতবে। ১ থেকে ৬ সেট সংখ্যা বেছে নিন।',
        'আরও দুই নিয়মে খেলা যায়: ছক্কা মানেই আবার, যেখানে ৬ উঠলে আবার মারবেন, আর গুটি খাওয়া, যেখানে এগিয়ে থাকা জনের গুটি সরাতে পারবেন।',
        '০ থেকে ৯ সংখ্যার কার্ড দিয়ে আরও তিন নিয়মে খেলা যায়: ছক্কায় যত ওঠে তত কার্ড তোলা, ঢাকা সংখ্যার নিচে পরের কার্ড পাওয়া, অথবা প্রত্যেকের নিজের সংখ্যা ঢাকা। এগুলোতে প্রথম বোর্ড ভরলেই খেলা শেষ।',
        'কার্ড দিয়ে আরও দুই নিয়ম: সবার এক সংখ্যা, যেখানে সবাই একই পাঁচ অঙ্ক ঢাকে, আর দশের বন্ধু, যেখানে কার্ড সেই সংখ্যা ঢাকে যার সঙ্গে মিলে ১০ হয়। সেখানে কার্ড মিললে চলতেই থাকবেন।',
      ],
    },
    es: {
      about: 'Tira el dado y cubre todos los números antes que nadie. Pura suerte.',
      rules: [
        'Tira el dado y cubre ese número en tu tablero.',
        'Si cubres uno, tira otra vez. Si ya estaba cubierto, termina tu turno.',
        'Gana quien cubre primero todo el tablero. Elige de 1 a 6 series de números.',
        'Hay dos formas más de jugar: Seis de la suerte, donde un 6 siempre repite, y Fuera ficha, donde le quitas una ficha a quien va ganando.',
        'Con cartas del 0 al 9 hay tres formas más: el dado dice cuántas robas, cada número cubierto esconde tu próxima carta, o cada persona cubre su propio número. En ellas, el primer tablero lleno termina la partida.',
        'Otras dos con cartas: un número para todos, donde todos cubren las mismas cinco cifras, y amigos del diez, donde una carta cubre el número que suma 10 con ella. Ahí sigues mientras las cartas encajen.',
      ],
    },
    pt: {
      about: 'Jogue o dado e cubra todos os números antes dos outros. Pura sorte.',
      rules: [
        'Jogue o dado e cubra esse número no seu tabuleiro.',
        'Se você cobriu um, jogue de novo. Se ele já estava coberto, sua vez termina.',
        'Vence quem cobrir primeiro o tabuleiro inteiro. Escolha de 1 a 6 séries de números.',
        'Há mais dois modos: Seis da sorte, em que um 6 sempre joga de novo, e Fora, peão, em que você tira um peão de quem está na frente.',
        'Com cartas de 0 a 9 há mais três modos: o dado diz quantas você compra, cada número coberto esconde a próxima carta, ou cada pessoa cobre o próprio número. Neles, o primeiro tabuleiro cheio encerra o jogo.',
        'Mais dois com cartas: um número para todos, em que todos cobrem os mesmos cinco algarismos, e amigos do dez, em que uma carta cobre o número que dá 10 com ela. Aí você continua enquanto as cartas encaixarem.',
      ],
    },
    hi: {
      name: 'लकी लूडो',
      about: 'पासा फेंकें और सबसे पहले सारे अंक ढकें। बस क़िस्मत का खेल।',
      rules: [
        'पासा फेंकें और अपने बोर्ड पर वह अंक ढक दें।',
        'अंक ढक गया, तो फिर फेंकें। पहले से ढका था, तो आपकी बारी ख़त्म।',
        'जो पहले पूरा बोर्ड ढक दे, वह जीतता है। अंकों के 1 से 6 सेट चुनें।',
        'खेलने के दो और तरीके: लकी छक्का, जिसमें 6 पर हमेशा फिर फेंकते हैं, और गोटी काटना, जिसमें आगे वाले की गोटी हटा सकते हैं।',
        '0 से 9 के अंक कार्डों से तीन और तरीके हैं: पासा बताए कितने कार्ड निकालें, ढके अंक के नीचे अगला कार्ड मिले, या हर कोई अपनी संख्या ढके। इनमें पहला पूरा बोर्ड खेल ख़त्म करता है।',
        'कार्ड के साथ दो और तरीके: सबका एक ही नंबर, जहाँ सब वही पाँच अंक ढकते हैं, और दस के दोस्त, जहाँ कार्ड वह अंक ढकता है जिससे 10 बने। वहाँ कार्ड मिलते रहें तो आप चलते रहते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
