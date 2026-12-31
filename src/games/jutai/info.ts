import type { GameInfo } from '../types';

export const jutai = {
  slug: 'jutai',
  name: 'Jutai',
  bangla: 'জুতাই',
  players: { min: 1, max: 6 },
  kinds: ['skill', 'fun'],
  level: 'easy',
  age: 6,
  text: {
    en: {
      about: 'Someone spat out of the auto. Give them a slap with your sandal before they get away.',
      rules: [
        'Watch the driver and the passenger in front.',
        'When someone spits, tap them, tap the shoe button or press Space.',
        'Be quick: you get less and less time to react as the round goes on.',
        'Several players? Each plays a round in turn, and the highest score wins. In “Careful!”, some people only talk: leave them alone.',
      ],
    },
    bn: {
      about: 'অটো থেকে কেউ থুতু ফেলেছে। পালানোর আগেই স্যান্ডেল দিয়ে একটা দিন।',
      rules: [
        'সামনের চালক আর যাত্রীর দিকে নজর রাখুন।',
        'কেউ থুতু ফেললেই তাকে চাপুন, জুতার বোতামে চাপুন, অথবা Space চাপুন।',
        'তাড়াতাড়ি করুন: রাউন্ড যত এগোবে, সময় তত কমবে।',
        'কয়েকজন মিলে? পালা করে একেকজন এক রাউন্ড খেলুন, যার স্কোর বেশি সে জেতে। “সাবধান!” খেলায় কেউ কেউ শুধু কথা বলে, তাদের ছেড়ে দিন।',
      ],
    },
    es: {
      about: 'Alguien ha escupido desde el autorickshaw. Dale con la sandalia antes de que se escape.',
      rules: [
        'Vigila al conductor y al pasajero de delante.',
        'Cuando alguien escupa, tócalo, toca el botón del zapato o pulsa Espacio.',
        'Date prisa: a medida que avanza la ronda, tienes menos tiempo para reaccionar.',
        '¿Sois varios? Cada persona juega una ronda y gana la puntuación más alta. En «¡Cuidado!», hay quien solo habla: déjalo en paz.',
      ],
    },
    pt: {
      about: 'Alguém cuspiu para fora do autorriquixá. Dê uma chinelada antes que fuja.',
      rules: [
        'Fique de olho no motorista e no passageiro da frente.',
        'Quando alguém cuspir, toque na pessoa, toque no botão do sapato ou aperte Espaço.',
        'Seja rápido: conforme a rodada avança, você tem cada vez menos tempo para reagir.',
        'Vários jogadores? Cada um joga uma rodada e vence a maior pontuação. Em “Cuidado!”, alguns só estão conversando: deixe-os em paz.',
      ],
    },
    hi: {
      name: 'जूताई',
      about: 'किसी ने ऑटो से थूका है। भागने से पहले उसे चप्पल लगाएँ।',
      rules: [
        'सामने वाले ड्राइवर और सवारी पर नज़र रखें।',
        'कोई थूके, तो उस पर टैप करें, जूते वाला बटन दबाएँ या Space दबाएँ।',
        'जल्दी करें: राउंड जैसे-जैसे आगे बढ़ता है, आपके पास समय कम होता जाता है।',
        'कई खिलाड़ी हैं? बारी-बारी से सब एक-एक राउंड खेलें, सबसे ज़्यादा स्कोर वाला जीतता है। “सावधान!” में कुछ लोग बस बात करते हैं, उन्हें छोड़ दें।',
      ],
    },
  },
} as const satisfies GameInfo;
