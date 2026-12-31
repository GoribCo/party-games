import type { GameInfo } from '../types';

export const swapSides = {
  slug: 'swap-sides',
  name: 'Swap Sides',
  bangla: 'অদলবদল',
  players: { min: 2, max: 2 },
  kinds: ['brain'],
  level: 'hard',
  age: 8,
  computer: true,
  text: {
    en: {
      about: 'Two players, one on each side. Jump past each other and be the first to reach the other side.',
      rules: [
        'Each player has three pieces on one side, or four on the “Ladders” board. Bring all of them to the other player’s side.',
        'Take turns moving one piece along a line to the next empty place. Pieces in between are jumped over, yours or the other player’s.',
        'Pieces never move back. On “Three rows”, “Ladders” and “Two rectangles” they can also slide up and down in the middle.',
        'If you cannot move, the other player goes again.',
        'The first with all pieces across wins. If nobody can move any more, more pieces across wins, then being closer.',
      ],
    },
    bn: {
      about: 'দুজন খেলোয়াড়, দুই পাশে। একে অন্যকে টপকে যে আগে ওপারে পৌঁছাবে, সে জিতবে।',
      rules: [
        'দুই পাশে দুজনের তিনটা করে গুটি থাকে, “মই” বোর্ডে চারটা করে। নিজের সব গুটি অন্যজনের পাশে নিয়ে যেতে হবে।',
        'পালা করে একটা গুটি দাগ ধরে পরের খালি ঘরে সরান। মাঝখানে গুটি থাকলে টপকে যাবে, নিজের হোক বা অন্যের।',
        'গুটি কখনও পেছনে যায় না। “তিন সারি”, “মই” আর “দুই আয়তক্ষেত্র” বোর্ডে মাঝখানে ওপর-নিচেও সরানো যায়।',
        'আপনার কোনো চাল না থাকলে অন্যজন আবার চালবে।',
        'যার সব গুটি আগে ওপারে পৌঁছাবে, সে জিতবে। কেউ আর চালতে না পারলে যার বেশি গুটি ওপারে সে জেতে, সমান হলে যে বেশি কাছে।',
      ],
    },
    es: {
      name: 'Cambio de lado',
      about: 'Dos jugadores, uno a cada lado. Saltad unas sobre otras: gana quien llega primero al otro lado.',
      rules: [
        'Cada jugador tiene tres fichas en un lado, o cuatro en el tablero «Escaleras». El objetivo es llevarlas todas al lado del otro.',
        'Por turnos, moved una ficha por una línea hasta el siguiente lugar vacío. Las fichas que haya en medio se saltan, propias o ajenas.',
        'Las fichas nunca retroceden. En «Tres filas», «Escaleras» y «Dos rectángulos» también pueden subir y bajar por el centro.',
        'Si no puedes mover, el otro jugador juega otra vez.',
        'Gana quien pasa primero todas sus fichas. Si nadie puede mover más, gana quien tenga más fichas al otro lado y, si hay empate, quien esté más cerca.',
      ],
    },
    pt: {
      name: 'Troca de lado',
      about: 'Dois jogadores, um de cada lado. Pulem uns sobre os outros: vence quem chegar primeiro ao outro lado.',
      rules: [
        'Cada jogador tem três peças de um lado, ou quatro no tabuleiro “Escadas”. O objetivo é levar todas para o lado do outro.',
        'Na sua vez, mova uma peça por uma linha até o próximo lugar vazio. As peças no meio são puladas, suas ou do outro.',
        'As peças nunca voltam. Em “Três fileiras”, “Escadas” e “Dois retângulos” elas também podem subir e descer no meio.',
        'Se você não puder mover, o outro jogador joga de novo.',
        'Vence quem atravessar primeiro com todas as peças. Se ninguém puder mais mover, vence quem tiver mais peças do outro lado e, em caso de empate, quem estiver mais perto.',
      ],
    },
    hi: {
      name: 'अदला-बदली',
      about: 'दो खिलाड़ी, दोनों तरफ़ एक-एक। एक-दूसरे को लाँघकर जो पहले उस पार पहुँचे, वह जीतता है।',
      rules: [
        'दोनों खिलाड़ियों की तीन-तीन गोटियाँ अपनी-अपनी तरफ़ होती हैं, “सीढ़ियाँ” बोर्ड पर चार-चार। अपनी सारी गोटियाँ दूसरे की तरफ़ पहुँचानी हैं।',
        'बारी-बारी से एक गोटी को रेखा पर अगली ख़ाली जगह तक ले जाएँ। बीच की गोटियाँ लाँघ ली जाती हैं, अपनी हों या दूसरे की।',
        'गोटी कभी पीछे नहीं जाती। “तीन कतारें”, “सीढ़ियाँ” और “दो आयत” पर बीच में ऊपर-नीचे भी खिसका सकते हैं।',
        'आप चल न सकें, तो दूसरा खिलाड़ी फिर से चलता है।',
        'जिसकी सारी गोटियाँ पहले उस पार पहुँचें, वह जीतता है। कोई भी चल न सके, तो जिसकी ज़्यादा गोटियाँ उस पार हों वह जीतता है, और बराबरी पर जो ज़्यादा पास हो।',
      ],
    },
  },
} as const satisfies GameInfo;
