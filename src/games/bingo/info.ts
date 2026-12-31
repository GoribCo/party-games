import type { GameInfo } from '../types';

export const bingo = {
  slug: 'bingo',
  name: 'Bingo',
  bangla: 'বিঙ্গো',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Cross out the numbers that are called. Five full lines win.',
      rules: [
        'Everybody has a board with the numbers from 1 to 25, each in a different order.',
        'A number is called, and it is crossed out on every board.',
        'A row, a column or a slanting line with five crossed-out numbers is full, and one letter of BINGO lights up.',
        'You call: the players choose the numbers in turn. Cards call: the numbers are drawn from a pile.',
        'The first with five full lines wins. If two players finish with the same number, they win together.',
      ],
    },
    bn: {
      about: 'যে সংখ্যা ডাকা হয়, সেটা কাটুন। পাঁচটা লাইন ভরলেই জয়।',
      rules: [
        'সবার বোর্ডে ১ থেকে ২৫ পর্যন্ত সংখ্যা থাকে, প্রত্যেকের আলাদা সাজে।',
        'একটা সংখ্যা ডাকা হয়, আর সব বোর্ডে সেটা কাটা পড়ে।',
        'পাশাপাশি, ওপর-নিচ বা কোনাকুনি পাঁচটা সংখ্যা কাটা হলে লাইন ভরে, আর BINGO-র একটা অক্ষর জ্বলে ওঠে।',
        'আপনারা ডাকবেন: পালা করে সবাই সংখ্যা বাছে। কার্ড ডাকবে: কার্ড তুলে সংখ্যা আসে।',
        'যার আগে পাঁচটা লাইন ভরে, সে জেতে। একই সংখ্যায় দুজনের শেষ হলে দুজনেই জেতে।',
      ],
    },
    es: {
      name: 'Bingo',
      about: 'Tacha los números que salen. Ganan cinco líneas llenas.',
      rules: [
        'Cada persona tiene un tablero con los números del 1 al 25, cada uno en otro orden.',
        'Sale un número y se tacha en todos los tableros.',
        'Una fila, una columna o una diagonal con cinco números tachados está llena, y se enciende una letra de BINGO.',
        'Decís vosotros: los jugadores eligen los números por turnos. Dicen las cartas: los números salen de un mazo.',
        'Gana quien llene antes cinco líneas. Si dos terminan con el mismo número, ganan juntos.',
      ],
    },
    pt: {
      name: 'Bingo',
      about: 'Risque os números que saem. Cinco linhas cheias vencem.',
      rules: [
        'Cada pessoa tem um tabuleiro com os números de 1 a 25, cada um em outra ordem.',
        'Sai um número, e ele é riscado em todos os tabuleiros.',
        'Uma linha, coluna ou diagonal com cinco números riscados está cheia, e acende uma letra de BINGO.',
        'Vocês dizem: os jogadores escolhem os números, um por vez. As cartas dizem: os números saem de um monte.',
        'Vence quem encher cinco linhas primeiro. Se dois terminarem com o mesmo número, vencem juntos.',
      ],
    },
    hi: {
      name: 'बिंगो',
      about: 'जो अंक बोला जाए, उसे काटें। पाँच लाइनें भरते ही जीत।',
      rules: [
        'हर किसी के बोर्ड पर 1 से 25 तक के अंक हैं, सबके अलग क्रम में।',
        'एक अंक बोला जाता है, और वह हर बोर्ड पर कट जाता है।',
        'आड़ी, खड़ी या तिरछी लाइन के पाँचों अंक कट जाएँ, तो लाइन भर जाती है और BINGO का एक अक्षर जल उठता है।',
        'आप बोलें: खिलाड़ी बारी-बारी से अंक चुनते हैं। कार्ड बोलें: अंक गड्डी से निकलते हैं।',
        'जिसकी पाँच लाइनें पहले भरें, वह जीतता है। दो लोग एक ही अंक पर पूरा करें, तो दोनों साथ जीतते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
