import type { GameInfo } from '../types';

export const sixLanes = {
  slug: 'six-lanes',
  name: 'Six Lanes',
  bangla: 'ছয় পথ',
  players: { min: 2, max: 2 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  text: {
    en: {
      about: 'Roll for a lane, step forward, and reach its star first.',
      rules: [
        'There are six lanes, one for each number on the die, with a star in the middle of each.',
        'One player comes from below, the other from above.',
        'On your turn, roll the die and take one step in that lane. With two dice you choose one of the two lanes.',
        'Whoever has made all steps first takes the star. That lane is done, and the dice show it no more.',
        'The first player starts with one roll; after that everybody rolls twice. The first with three stars wins.',
      ],
    },
    bn: {
      about: 'ছক্কা চেলে পথ পান, এগিয়ে যান, আর আগে তারায় পৌঁছান।',
      rules: [
        'ছয়টা পথ আছে, ছক্কার প্রতিটা সংখ্যার জন্য একটা, আর প্রতিটার মাঝখানে একটা তারা।',
        'একজন আসে নিচ থেকে, আরেকজন ওপর থেকে।',
        'নিজের পালায় ছক্কা চালুন, আর ওই পথে এক ধাপ এগোন। দুটো ছক্কা হলে দুই পথের একটা বেছে নিন।',
        'যে আগে সব ধাপ শেষ করে, তারা তার। ওই পথ শেষ, ছক্কায় সেটা আর আসে না।',
        'যে শুরু করে, সে প্রথমে একবার চালে; তারপর সবাই দুবার করে। যে আগে তিনটা তারা পায়, সে জেতে।',
      ],
    },
    es: {
      name: 'Seis carriles',
      about: 'Tira para saber el carril, avanza y llega antes a su estrella.',
      rules: [
        'Hay seis carriles, uno para cada número del dado, con una estrella en el medio de cada uno.',
        'Una persona viene desde abajo y la otra desde arriba.',
        'En tu turno, tira el dado y da un paso en ese carril. Con dos dados eliges uno de los dos carriles.',
        'Quien da antes todos los pasos se lleva la estrella. Ese carril termina, y los dados ya no lo muestran.',
        'Quien empieza tira una vez; después, todos tiran dos veces. Gana quien tenga antes tres estrellas.',
      ],
    },
    pt: {
      name: 'Seis pistas',
      about: 'Jogue para saber a pista, avance e chegue primeiro à estrela.',
      rules: [
        'Há seis pistas, uma para cada número do dado, com uma estrela no meio de cada uma.',
        'Uma pessoa vem de baixo e a outra de cima.',
        'Na sua vez, jogue o dado e dê um passo nessa pista. Com dois dados, você escolhe uma das duas pistas.',
        'Quem der todos os passos primeiro pega a estrela. Essa pista acaba, e os dados não a mostram mais.',
        'Quem começa joga uma vez; depois, todos jogam duas vezes. Vence quem tiver três estrelas primeiro.',
      ],
    },
    hi: {
      name: 'छह रास्ते',
      about: 'पासे से रास्ता पाएँ, आगे बढ़ें और उसके तारे तक पहले पहुँचें।',
      rules: [
        'छह रास्ते हैं, पासे के हर अंक के लिए एक, और हर एक के बीच में एक तारा।',
        'एक खिलाड़ी नीचे से आता है, दूसरा ऊपर से।',
        'अपनी बारी में पासा फेंकें और उस रास्ते में एक क़दम बढ़ें। दो पासों में आप दो में से एक रास्ता चुनते हैं।',
        'जो पहले सारे क़दम पूरे करे, तारा उसका। वह रास्ता ख़त्म, और पासे उसे फिर नहीं दिखाते।',
        'शुरू करने वाला पहले एक बार फेंकता है; उसके बाद सब दो-दो बार। जिसके पास पहले तीन तारे हों, वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
