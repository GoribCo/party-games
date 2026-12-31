import type { GameInfo } from '../types';

export const emptyYourHand = {
  slug: 'empty-your-hand',
  name: 'Empty Your Hand',
  bangla: 'হাত খালি',
  players: { min: 2, max: 6 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Everybody has number cards. Roll the die, throw away that number, and be the first without cards.',
      rules: [
        'Each player starts with 5, 7 or 9 cards with the numbers 1 to 6. All cards are open, so everybody can watch.',
        'On your turn, roll the die. Throw away every card with that number, even three or four at once.',
        'If you have no such card, you draw a new one. A hand never has more than 12 cards.',
        'In the short game you draw nothing: your turn is simply over.',
        'The first player without cards wins. The others follow by how many cards they have left.',
      ],
    },
    bn: {
      about: 'সবার হাতে সংখ্যার কার্ড। ছক্কা মারুন, সেই সংখ্যার কার্ড ফেলে দিন, আর সবার আগে হাত খালি করুন।',
      rules: [
        'প্রত্যেকে ৫, ৭ বা ৯টা কার্ড নিয়ে শুরু করেন, সংখ্যা ১ থেকে ৬। সব কার্ড খোলা, সবাই দেখতে পান।',
        'নিজের পালায় ছক্কা মারুন। সেই সংখ্যার সব কার্ড ফেলে দিন, একসাথে তিন-চারটা হলেও।',
        'সেই সংখ্যার কার্ড না থাকলে একটা নতুন কার্ড তুলতে হবে। হাতে কখনও ১২টার বেশি কার্ড থাকে না।',
        'ছোট খেলায় কার্ড তুলতে হয় না, শুধু পালা শেষ হয়।',
        'যার হাত আগে খালি হবে, সে জিতবে। বাকিদের স্থান হবে হাতে কয়টা কার্ড রইল তা দিয়ে।',
      ],
    },
    es: {
      name: 'Mano vacía',
      about: 'Todos tienen cartas con números. Tira el dado, descarta ese número y quédate sin cartas antes que nadie.',
      rules: [
        'Cada persona empieza con 5, 7 o 9 cartas del 1 al 6. Todas están a la vista, así que todos pueden seguir el juego.',
        'En tu turno, tira el dado. Descarta todas las cartas con ese número, aunque sean tres o cuatro a la vez.',
        'Si no tienes ninguna, robas una carta nueva. Una mano nunca pasa de 12 cartas.',
        'En la partida corta no robas nada: simplemente termina tu turno.',
        'Gana quien se queda antes sin cartas. Los demás se ordenan por las cartas que les quedan.',
      ],
    },
    pt: {
      name: 'Mão vazia',
      about: 'Todos têm cartas com números. Jogue o dado, descarte esse número e fique sem cartas antes dos outros.',
      rules: [
        'Cada pessoa começa com 5, 7 ou 9 cartas de 1 a 6. Todas ficam à mostra, para todos acompanharem.',
        'Na sua vez, jogue o dado. Descarte todas as cartas com esse número, mesmo três ou quatro de uma vez.',
        'Se não tiver nenhuma, você compra uma carta nova. A mão nunca passa de 12 cartas.',
        'No jogo curto você não compra nada: a sua vez apenas termina.',
        'Vence quem ficar primeiro sem cartas. Os outros são ordenados pelas cartas que sobraram.',
      ],
    },
    hi: {
      name: 'हाथ ख़ाली',
      about: 'सबके पास अंकों के कार्ड हैं। पासा फेंकें, वह अंक हटाएँ और सबसे पहले हाथ ख़ाली करें।',
      rules: [
        'हर खिलाड़ी 1 से 6 अंकों वाले 5, 7 या 9 कार्डों से शुरू करता है। सारे कार्ड खुले हैं, ताकि सब देख सकें।',
        'अपनी बारी में पासा फेंकें। उस अंक के सारे कार्ड हटा दें, चाहे तीन-चार एक साथ हों।',
        'वह अंक न हो, तो एक नया कार्ड उठाना पड़ता है। हाथ में कभी 12 से ज़्यादा कार्ड नहीं होते।',
        'छोटे खेल में कुछ नहीं उठाते, बस बारी ख़त्म हो जाती है।',
        'जिसका हाथ पहले ख़ाली हो, वह जीतता है। बाक़ी का स्थान बचे कार्डों से तय होता है।',
      ],
    },
  },
} as const satisfies GameInfo;
