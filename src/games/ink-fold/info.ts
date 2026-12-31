import type { GameInfo } from '../types';

export const inkFold = {
  slug: 'ink-fold',
  name: 'Ink Fold',
  bangla: 'কালির ভাঁজ',
  players: { min: 2, max: 2 },
  kinds: ['skill', 'fun'],
  level: 'middle',
  age: 6,
  text: {
    en: {
      about: 'Drop ink on your half, fold the paper, and hit the figures on the other side.',
      rules: [
        'Each player has half of the paper with 3 or 5 figures on it.',
        'On your turn, drop ink on your own half. Then the paper is folded, and the ink lands on the mirrored place of the other half.',
        'A figure under the ink is out. Be careful: ink on your own figure counts too!',
        'Whoever puts out all the other figures wins. Both always get the same number of drops, so it can be a draw. After 12 drops each, more figures left wins.',
      ],
    },
    bn: {
      about: 'নিজের অর্ধেকে কালি ফেলুন, কাগজ ভাঁজ করুন, আর ওপাশের মানুষগুলোকে ধরুন।',
      rules: [
        'প্রত্যেকের কাগজের অর্ধেক, তাতে ৩ বা ৫টা মানুষ।',
        'নিজের পালায় নিজের অর্ধেকে কালি ফেলুন। তারপর কাগজ ভাঁজ হয়, আর কালির ছাপ পড়ে ওপাশের আয়নার মতো জায়গায়।',
        'যে মানুষের গায়ে কালি লাগে, সে বাদ। সাবধান: নিজের মানুষের গায়ে লাগলেও বাদ!',
        'যে ওপাশের সবাইকে বাদ দেয়, সে জেতে। দুজনই সমান বার কালি ফেলে, তাই ড্রও হতে পারে। ১২ বার করে ফেলার পর যার মানুষ বেশি, সে জেতে।',
      ],
    },
    es: {
      name: 'Tinta y pliegue',
      about: 'Deja caer tinta en tu mitad, dobla el papel y acierta a los muñecos del otro lado.',
      rules: [
        'Cada jugador tiene media hoja con 3 o 5 muñecos.',
        'En tu turno, deja caer tinta en tu propia mitad. Luego se dobla el papel y la tinta cae en el lugar reflejado de la otra mitad.',
        'Un muñeco bajo la tinta queda fuera. ¡Cuidado: la tinta sobre tu propio muñeco también cuenta!',
        'Gana quien elimina a todos los del otro. Los dos tienen siempre el mismo número de gotas, así que puede haber empate. Tras 12 gotas cada uno, gana quien tenga más muñecos.',
      ],
    },
    pt: {
      name: 'Tinta e dobra',
      about: 'Pingue tinta na sua metade, dobre o papel e acerte os bonecos do outro lado.',
      rules: [
        'Cada jogador tem meia folha com 3 ou 5 bonecos.',
        'Na sua vez, pingue tinta na sua própria metade. Depois o papel é dobrado e a tinta cai no lugar espelhado da outra metade.',
        'Um boneco sob a tinta está fora. Cuidado: tinta no seu próprio boneco também conta!',
        'Vence quem tirar todos os do outro. Os dois têm sempre o mesmo número de gotas, então pode dar empate. Depois de 12 gotas cada, vence quem tiver mais bonecos.',
      ],
    },
    hi: {
      name: 'स्याही और मोड़',
      about: 'अपने आधे पर स्याही टपकाएँ, काग़ज़ मोड़ें और उस पार के पुतलों पर निशाना लगाएँ।',
      rules: [
        'हर खिलाड़ी के पास आधा काग़ज़ है, जिस पर 3 या 5 पुतले हैं।',
        'अपनी बारी में अपने आधे पर स्याही टपकाएँ। फिर काग़ज़ मुड़ता है और स्याही दूसरे आधे पर आईने वाली जगह छपती है।',
        'जिस पुतले पर स्याही लगे, वह बाहर। ध्यान रहे: अपने पुतले पर लगी स्याही भी गिनी जाती है!',
        'जो दूसरे के सारे पुतले बाहर कर दे, वह जीतता है। दोनों को बराबर बूँदें मिलती हैं, इसलिए बराबरी भी हो सकती है। 12-12 बूँदों के बाद जिसके पुतले ज़्यादा, वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
