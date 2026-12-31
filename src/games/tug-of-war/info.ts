import type { GameInfo } from '../types';

export const tugOfWar = {
  slug: 'tug-of-war',
  name: 'Tug of War',
  bangla: 'টানাটানি',
  players: { min: 2, max: 2 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'One candy, two players. Pull it to your end of the road!',
      rules: [
        'The candy lies near the middle of the road, and each player has one end.',
        'Roll the die in turn. The candy moves that many steps toward you.',
        'Whoever starts has the candy a little farther away, which makes up for the first roll.',
        'The candy at your end: you win! If nobody has it after 40 rolls, whoever is closer gets it.',
      ],
    },
    bn: {
      about: 'একটা লজেন্স, দুজন খেলোয়াড়। নিজের মাথায় টেনে আনুন!',
      rules: [
        'লজেন্স থাকে রাস্তার মাঝামাঝি, আর দুজনের দুই মাথা।',
        'পালা করে ছক্কা চালুন। যত উঠবে, লজেন্স তত ধাপ আপনার দিকে আসবে।',
        'যে শুরু করে, তার থেকে লজেন্স একটু দূরে থাকে, কারণ সে আগে চালে।',
        'লজেন্স আপনার মাথায় পৌঁছালে আপনি জিতলেন! ৪০ বার চালার পরেও কেউ না পেলে, যার কাছে বেশি কাছে, সে পায়।',
      ],
    },
    es: {
      name: 'Tira y afloja',
      about: 'Un caramelo y dos jugadores. ¡Llévalo a tu extremo!',
      rules: [
        'El caramelo está cerca del centro del camino, y cada jugador tiene un extremo.',
        'Tirad el dado por turnos. El caramelo avanza hacia ti tantos pasos.',
        'Quien empieza tiene el caramelo un poco más lejos, para compensar la primera tirada.',
        'Si el caramelo llega a tu extremo, ¡ganas! Si nadie lo tiene después de 40 tiradas, es de quien está más cerca.',
      ],
    },
    pt: {
      name: 'Cabo de guerra',
      about: 'Uma bala, dois jogadores. Puxe para a sua ponta!',
      rules: [
        'A bala fica perto do meio do caminho, e cada jogador tem uma ponta.',
        'Joguem o dado um de cada vez. A bala anda esse número de passos na sua direção.',
        'Para quem começa, a bala fica um pouco mais longe, para compensar a primeira jogada.',
        'A bala chegou à sua ponta: você vence! Se ninguém a tem depois de 40 jogadas, fica com quem está mais perto.',
      ],
    },
    hi: {
      name: 'खींचातानी',
      about: 'एक टॉफ़ी, दो खिलाड़ी। अपने सिरे तक खींचें!',
      rules: [
        'टॉफ़ी रास्ते के लगभग बीच में है, और हर खिलाड़ी का एक सिरा है।',
        'बारी-बारी से पासा फेंकें। टॉफ़ी उतने क़दम आपकी ओर आती है।',
        'जो शुरू करता है, उससे टॉफ़ी थोड़ी दूर होती है, ताकि पहली बारी का फ़ायदा न मिले।',
        'टॉफ़ी आपके सिरे पर पहुँची तो आप जीते! 40 बार फेंकने के बाद भी किसी को न मिले, तो जिसके ज़्यादा पास है, उसकी।',
      ],
    },
  },
} as const satisfies GameInfo;
