import type { GameInfo } from '../types';

export const biskutBox = {
  slug: 'biskut-box',
  name: 'Biskut Box',
  bangla: 'বিস্কুট বক্স',
  players: { min: 2, max: 4 },
  kinds: ['brain'],
  level: 'middle',
  age: 6,
  computer: true,
  text: {
    en: {
      about: 'A card says how many lines you draw. Close a box to win its cookie.',
      rules: [
        'Flip a card, from 1 to 6, and draw exactly that many lines between dots.',
        'Close a box to win its cookie. One line can close two boxes.',
        'Your turn ends when the card is used up, even if you just closed a box.',
        'When every box is closed, the most cookies wins. Choose a small, medium or large board.',
        'You can also play without cards: one line in a turn, and another one whenever you close a box. And there is a board of triangles, where three lines close a box.',
        'A die can take the place of the cards. Near the end it gives you the lines that are left. And with small triangles, every box has three dots of its own: whoever draws the third line gets the cookie.',
      ],
    },
    bn: {
      about: 'কয়টা দাগ টানবেন, তা কার্ড বলে দেবে। বাক্স বন্ধ করলেই বিস্কুট আপনার।',
      rules: [
        'একটা কার্ড উল্টান, ১ থেকে ৬, আর বিন্দুর মাঝে ঠিক ততগুলো দাগ টানুন।',
        'বাক্স বন্ধ করলে তার বিস্কুট আপনার। এক দাগে দুইটা বাক্সও বন্ধ হতে পারে।',
        'কার্ডের দাগ শেষ হলে আপনার পালা শেষ, এইমাত্র বাক্স বন্ধ করলেও।',
        'সব বাক্স বন্ধ হলে যার বিস্কুট বেশি, সে জেতে। ছোট, মাঝারি বা বড় বোর্ড বেছে নিন।',
        'কার্ড ছাড়াও খেলা যায়: এক পালায় এক দাগ, আর বাক্স বন্ধ করলে আরেকটা। ত্রিভুজের বোর্ডও আছে, সেখানে তিন দাগেই বাক্স বন্ধ।',
        'কার্ডের বদলে ছক্কা দিয়েও খেলা যায়। শেষের দিকে যে কয়টা দাগ বাকি, সেগুলোই পাবেন। আর ছোট ত্রিভুজে প্রতি ঘরে নিজের তিনটা বিন্দু থাকে: যে তৃতীয় দাগ টানে, বিস্কুট তার।',
      ],
    },
    es: {
      about: 'Una carta dice cuántas líneas dibujas. Cierra una caja y gana su galleta.',
      rules: [
        'Da la vuelta a una carta, del 1 al 6, y dibuja exactamente ese número de líneas entre los puntos.',
        'Cierra una caja para ganar su galleta. Una línea puede cerrar dos cajas.',
        'Tu turno termina cuando usas toda la carta, aunque acabes de cerrar una caja.',
        'Cuando todas las cajas están cerradas, gana quien tiene más galletas. Elige un tablero pequeño, mediano o grande.',
        'También se puede jugar sin cartas: una línea por turno y otra más cada vez que cierras una caja. Y hay un tablero de triángulos, donde tres líneas cierran una caja.',
        'Un dado puede sustituir a las cartas. Cerca del final te da las líneas que quedan. Y con triángulos pequeños, cada casilla tiene sus tres puntos: quien traza la tercera línea gana la galleta.',
      ],
    },
    pt: {
      about: 'Uma carta diz quantas linhas você desenha. Feche uma caixa e ganhe o biscoito.',
      rules: [
        'Vire uma carta, de 1 a 6, e desenhe exatamente esse número de linhas entre os pontos.',
        'Feche uma caixa para ganhar o biscoito dela. Uma linha pode fechar duas caixas.',
        'Sua vez termina quando a carta acaba, mesmo que você tenha acabado de fechar uma caixa.',
        'Quando todas as caixas estão fechadas, vence quem tem mais biscoitos. Escolha um tabuleiro pequeno, médio ou grande.',
        'Também dá para jogar sem cartas: uma linha por vez e mais uma sempre que você fecha uma caixa. E há um tabuleiro de triângulos, em que três linhas fecham uma caixa.',
        'Um dado pode substituir as cartas. Perto do fim ele dá as linhas que restam. E com triângulos pequenos, cada casa tem três pontos próprios: quem traça a terceira linha ganha o biscoito.',
      ],
    },
    hi: {
      name: 'बिस्कुट बॉक्स',
      about: 'कार्ड बताता है कि कितनी लकीरें खींचनी हैं। डिब्बा बंद करें और बिस्कुट जीतें।',
      rules: [
        '1 से 6 तक का एक कार्ड पलटें और बिंदुओं के बीच ठीक उतनी ही लकीरें खींचें।',
        'डिब्बा बंद करने पर उसका बिस्कुट आपका। एक लकीर से दो डिब्बे भी बंद हो सकते हैं।',
        'कार्ड की लकीरें पूरी होते ही आपकी बारी ख़त्म, चाहे आपने अभी डिब्बा बंद किया हो।',
        'सारे डिब्बे बंद होने पर जिसके पास सबसे ज़्यादा बिस्कुट हों, वह जीतता है। छोटा, मध्यम या बड़ा बोर्ड चुनें।',
        'बिना कार्ड भी खेल सकते हैं: एक बारी में एक लकीर, और डिब्बा बंद करने पर एक और। त्रिकोण वाला बोर्ड भी है, जहाँ तीन लकीरों से डिब्बा बंद होता है।',
        'कार्ड की जगह पासा भी चल सकता है। आख़िर में जितनी रेखाएँ बची हों, उतनी ही मिलती हैं। और छोटे त्रिभुजों में हर ख़ाने के अपने तीन बिंदु होते हैं: जो तीसरी रेखा खींचे, बिस्कुट उसका।',
      ],
    },
  },
} as const satisfies GameInfo;
