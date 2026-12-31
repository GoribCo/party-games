import type { GameInfo } from '../types';

export const goFish = {
  slug: 'go-fish',
  name: 'Go Fish',
  bangla: 'মাছ ধরো',
  players: { min: 2, max: 4 },
  kinds: ['brain', 'luck'],
  level: 'easy',
  age: 6,
  trains: ['memory', 'numbers'],
  text: {
    en: {
      about: 'Ask for the numbers you need, and collect sets of four.',
      rules: [
        'Everybody has five cards. Every number is in the game four times.',
        'On your turn, ask one player for a number that you have yourself.',
        'If they have it, they give you all of them, and you ask again. If not, you draw a card from the pile, and your turn is over.',
        'All four cards of a number are laid down at once.',
        'The next player is told what was asked: listen well! When all sets are laid down, most sets wins.',
      ],
    },
    bn: {
      about: 'যে সংখ্যা দরকার সেটা চান, আর চারটা করে মেলান।',
      rules: [
        'সবার হাতে পাঁচটা কার্ড। প্রতিটা সংখ্যা খেলায় চারবার আছে।',
        'নিজের পালায় একজনের কাছে এমন সংখ্যা চান, যা আপনার হাতেও আছে।',
        'তার কাছে থাকলে সবগুলো দিয়ে দেয়, আর আপনি আবার চান। না থাকলে গাদা থেকে একটা কার্ড তুলুন, পালা শেষ।',
        'এক সংখ্যার চারটা কার্ড হলেই সেগুলো নামানো হয়।',
        'কী চাওয়া হয়েছিল, পরের জন তা জানতে পারে: মন দিয়ে শুনুন! সব সেট নামানো হলে যার বেশি সেট, সে জেতে।',
      ],
    },
    es: {
      name: 'A pescar',
      about: 'Pide los números que necesitas y reúne grupos de cuatro.',
      rules: [
        'Cada persona tiene cinco cartas. Cada número está cuatro veces en el juego.',
        'En tu turno, pide a alguien un número que tú también tengas.',
        'Si lo tiene, te da todas sus cartas de ese número y vuelves a pedir. Si no, robas una carta del mazo y termina tu turno.',
        'Las cuatro cartas de un número se ponen en la mesa enseguida.',
        'La siguiente persona se entera de lo que se ha pedido: ¡escucha bien! Cuando todos los grupos están en la mesa, gana quien tiene más.',
      ],
    },
    pt: {
      name: 'Vá pescar',
      about: 'Peça os números de que precisa e junte grupos de quatro.',
      rules: [
        'Cada pessoa tem cinco cartas. Cada número está quatro vezes no jogo.',
        'Na sua vez, peça a alguém um número que você também tem.',
        'Se a pessoa tiver, ela dá todas, e você pede de novo. Se não, você compra uma carta do monte, e a sua vez acaba.',
        'As quatro cartas de um número vão logo para a mesa.',
        'A próxima pessoa fica sabendo o que foi pedido: escute bem! Quando todos os grupos estão na mesa, vence quem tiver mais.',
      ],
    },
    hi: {
      name: 'मछली पकड़ो',
      about: 'ज़रूरी अंक माँगें और चार-चार के सेट बनाएँ।',
      rules: [
        'सबके पास पाँच कार्ड हैं। हर अंक खेल में चार बार है।',
        'अपनी बारी में किसी एक से वह अंक माँगें जो आपके पास भी हो।',
        'उसके पास हो तो वह सारे दे देता है, और आप फिर माँगते हैं। न हो तो गड्डी से एक कार्ड निकालें, और बारी ख़त्म।',
        'एक अंक के चारों कार्ड तुरंत नीचे रखे जाते हैं।',
        'अगले खिलाड़ी को बताया जाता है कि क्या माँगा गया था: ध्यान से सुनें! सारे सेट रखे जाने पर ज़्यादा सेट वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
