import type { GameInfo } from '../types';

export const bluff = {
  slug: 'bluff',
  name: 'Bluff',
  bangla: 'ধাপ্পা',
  players: { min: 2, max: 4 },
  kinds: ['brain', 'fun'],
  level: 'middle',
  age: 8,
  text: {
    en: {
      about: 'Say a number and put cards face down. Who believes you?',
      rules: [
        'Everybody has eight cards. The first player says a number and puts one to three cards face down. They may be something else!',
        'The next player believes it, or turns the cards over.',
        'Whoever believes it puts down cards too, and says the same number.',
        'Turned over: if one of the cards is not the number, the liar takes the whole pile. If all are true, the doubter takes it. Then a new pile begins.',
        'Whoever has no cards left wins, unless the last cards were a lie that was found out.',
        'With two or three players there are the numbers 1 to 6, with four 1 to 8, each four times. After 20 turns each, fewest cards wins.',
      ],
    },
    bn: {
      about: 'একটা সংখ্যা বলুন, আর কার্ড উল্টো রাখুন। কে বিশ্বাস করবে?',
      rules: [
        'সবার হাতে আটটা কার্ড। প্রথম জন একটা সংখ্যা বলে, আর এক থেকে তিনটা কার্ড উল্টো করে রাখে। সেগুলো অন্য কিছুও হতে পারে!',
        'পরের জন হয় বিশ্বাস করে, নয়তো কার্ডগুলো উল্টে দেখে।',
        'যে বিশ্বাস করে, সেও কার্ড রাখে আর একই সংখ্যা বলে।',
        'উল্টানো হলে: একটা কার্ডও যদি সেই সংখ্যা না হয়, তাহলে যে মিথ্যা বলেছে সে পুরো গাদা নেয়। সব সত্যি হলে যে সন্দেহ করেছে সে নেয়। তারপর নতুন গাদা শুরু।',
        'যার হাতে আর কার্ড নেই, সে জেতে, যদি না শেষ কার্ডের মিথ্যা ধরা পড়ে।',
        'দুই বা তিনজনে ১ থেকে ৬, চারজনে ১ থেকে ৮, প্রতিটা চারবার। প্রত্যেকের ২০ পালার পর যার কার্ড কম, সে জেতে।',
      ],
    },
    es: {
      name: 'Mentiroso',
      about: 'Di un número y pon cartas boca abajo. ¿Quién te cree?',
      rules: [
        'Cada persona tiene ocho cartas. La primera dice un número y pone de una a tres cartas boca abajo. ¡Pueden ser otra cosa!',
        'La siguiente se lo cree o da la vuelta a las cartas.',
        'Quien se lo cree también pone cartas y dice el mismo número.',
        'Al darles la vuelta: si alguna carta no es ese número, quien mentía se lleva todo el montón. Si todas son verdad, se lo lleva quien dudó. Después empieza un montón nuevo.',
        'Gana quien se queda sin cartas, salvo que descubran que las últimas eran mentira.',
        'Con dos o tres jugadores hay números del 1 al 6; con cuatro, del 1 al 8; cada uno cuatro veces. Después de 20 turnos cada uno, gana quien tiene menos cartas.',
      ],
    },
    pt: {
      name: 'Blefe',
      about: 'Diga um número e ponha cartas viradas para baixo. Quem acredita?',
      rules: [
        'Cada pessoa tem oito cartas. A primeira diz um número e põe de uma a três cartas viradas para baixo. Podem ser outra coisa!',
        'A próxima acredita ou vira as cartas.',
        'Quem acredita também põe cartas e diz o mesmo número.',
        'Ao virar: se alguma carta não é esse número, quem mentiu leva o monte inteiro. Se todas são verdade, quem duvidou leva. Depois começa um monte novo.',
        'Vence quem fica sem cartas, a não ser que as últimas sejam uma mentira descoberta.',
        'Com dois ou três jogadores há números de 1 a 6; com quatro, de 1 a 8; cada um quatro vezes. Depois de 20 vezes cada, vence quem tem menos cartas.',
      ],
    },
    hi: {
      name: 'झाँसा',
      about: 'एक अंक बोलें और कार्ड उल्टे रखें। कौन मानेगा?',
      rules: [
        'सबके पास आठ कार्ड हैं। पहला खिलाड़ी एक अंक बोलता है और एक से तीन कार्ड उल्टे रखता है। वे कुछ और भी हो सकते हैं!',
        'अगला खिलाड़ी या तो मान लेता है या कार्ड पलटकर देखता है।',
        'जो मान लेता है वह भी कार्ड रखता है और वही अंक बोलता है।',
        'पलटने पर: एक भी कार्ड वह अंक न हो तो झूठ बोलने वाला पूरी गड्डी लेता है। सब सच हों तो शक करने वाला लेता है। फिर नई गड्डी शुरू होती है।',
        'जिसके पास कार्ड न बचे वह जीतता है, अगर आख़िरी कार्डों का झूठ पकड़ा न जाए।',
        'दो या तीन खिलाड़ियों में 1 से 6 तक के अंक हैं, चार में 1 से 8, हर एक चार बार। हर किसी की 20 बारियों के बाद कम कार्ड वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
