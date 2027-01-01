import type { GameInfo } from '../types';

export const stopOrRoll = {
  slug: 'stop-or-roll',
  name: 'Stop or Roll',
  bangla: 'থামো না চালো',
  players: { min: 2, max: 6 },
  kinds: ['luck', 'brain', 'fun'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Roll as often as you dare. Stop in time and the points are yours; roll a 1 and they are gone!',
      rules: [
        'On your turn, roll as often as you like. Every number is added to your pot.',
        'Stop, and the pot is safe. Roll a 1, and the pot is lost and your turn is over.',
        'With two dice, one 1 loses the pot. Two 1s lose everything you have ever put away!',
        'When somebody reaches the goal, the round is finished. Everybody who reaches it in that round wins. After 30 rounds most points win.',
      ],
    },
    bn: {
      about: 'যতবার সাহস হয় ছক্কা চালুন। সময়মতো থামলে পয়েন্ট আপনার, ১ উঠলে সব শেষ!',
      rules: [
        'নিজের পালায় যতবার খুশি ছক্কা চালুন। প্রতিটা সংখ্যা আপনার থলিতে জমে।',
        'থামলে থলির পয়েন্ট নিরাপদ। ১ উঠলে থলি খালি, আর আপনার পালা শেষ।',
        'দুই ছক্কায় একটা ১ উঠলে থলি যায়। দুটোই ১ হলে আগের জমানো সবও যায়!',
        'কেউ লক্ষ্যে পৌঁছালে রাউন্ডটা শেষ করা হয়। সেই রাউন্ডে যারা পৌঁছায়, সবাই জেতে। ৩০ রাউন্ড পর যার পয়েন্ট বেশি, সে জেতে।',
      ],
    },
    es: {
      name: 'Parar o tirar',
      about: 'Tira cuantas veces te atrevas. Si paras a tiempo, los puntos son tuyos; si sale un 1, ¡adiós!',
      rules: [
        'En tu turno, tira cuantas veces quieras. Cada número se suma a tu bote.',
        'Si paras, el bote queda a salvo. Si sale un 1, lo pierdes y se acaba tu turno.',
        'Con dos dados, un 1 pierde el bote. Dos unos pierden también todo lo guardado.',
        'Cuando alguien llega a la meta, se termina la ronda. Ganan todos los que lleguen en esa ronda. Tras 30 rondas gana quien tenga más puntos.',
      ],
    },
    pt: {
      name: 'Parar ou jogar',
      about: 'Jogue quantas vezes tiver coragem. Parou a tempo, os pontos são seus; saiu 1, acabou!',
      rules: [
        'Na sua vez, jogue quantas vezes quiser. Cada número vai para o seu pote.',
        'Se parar, o pote está a salvo. Se sair 1, você perde o pote e a vez acaba.',
        'Com dois dados, um 1 perde o pote. Dois 1 perdem também tudo o que você já guardou!',
        'Quando alguém chega à meta, a rodada é terminada. Vence quem chegar nessa rodada. Depois de 30 rodadas, vence quem tem mais pontos.',
      ],
    },
    hi: {
      name: 'रुको या फेंको',
      about: 'जितनी हिम्मत हो उतनी बार पासा फेंकें। समय पर रुके तो अंक आपके, 1 आया तो सब गए!',
      rules: [
        'अपनी बारी में जितनी बार चाहें पासा फेंकें। हर अंक आपकी थैली में जुड़ता है।',
        'रुकें तो थैली सुरक्षित। 1 आए तो थैली ख़ाली और बारी ख़त्म।',
        'दो पासों में एक 1 से थैली जाती है। दोनों 1 हों तो पहले का जमा भी सब गया!',
        'कोई लक्ष्य तक पहुँचे तो राउंड पूरा किया जाता है। उस राउंड में पहुँचने वाले सब जीतते हैं। 30 राउंड के बाद ज़्यादा अंक वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
