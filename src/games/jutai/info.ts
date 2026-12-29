import type { GameInfo } from '../types';

export const jutai = {
  slug: 'jutai',
  name: 'Jutai',
  bangla: 'জুতাই',
  players: { min: 1, max: 1 },
  text: {
    en: {
      about: 'Someone spat out of the auto. Give them a slap with your sandal before they get away.',
      rules: [
        'Watch the driver and the passenger in front.',
        'When someone spits, tap them, tap the shoe button or press Space.',
        'Be quick: you get less and less time to react as the 60 seconds go on.',
      ],
    },
    bn: {
      about: 'অটো থেকে কেউ থুতু ফেলেছে। পালানোর আগেই স্যান্ডেল দিয়ে একটা দিন।',
      rules: [
        'সামনের চালক আর যাত্রীর দিকে নজর রাখুন।',
        'কেউ থুতু ফেললেই তাকে চাপুন, জুতার বোতামে চাপুন, অথবা Space চাপুন।',
        'তাড়াতাড়ি করুন: ৬০ সেকেন্ড যত এগোবে, সময় তত কমবে।',
      ],
    },
    es: {
      about: 'Alguien ha escupido desde el autorickshaw. Dale con la sandalia antes de que se escape.',
      rules: [
        'Vigila al conductor y al pasajero de delante.',
        'Cuando alguien escupa, tócalo, toca el botón del zapato o pulsa Espacio.',
        'Date prisa: a medida que pasan los 60 segundos, tienes menos tiempo para reaccionar.',
      ],
    },
    pt: {
      about: 'Alguém cuspiu para fora do autorriquixá. Dê uma chinelada antes que fuja.',
      rules: [
        'Fique de olho no motorista e no passageiro da frente.',
        'Quando alguém cuspir, toque na pessoa, toque no botão do sapato ou aperte Espaço.',
        'Seja rápido: conforme os 60 segundos passam, você tem cada vez menos tempo para reagir.',
      ],
    },
    hi: {
      about: 'किसी ने ऑटो से थूका है। भागने से पहले उसे चप्पल लगाएँ।',
      rules: [
        'सामने वाले ड्राइवर और सवारी पर नज़र रखें।',
        'कोई थूके, तो उस पर टैप करें, जूते वाला बटन दबाएँ या Space दबाएँ।',
        'जल्दी करें: 60 सेकंड जैसे-जैसे बीतते हैं, आपके पास समय कम होता जाता है।',
      ],
    },
  },
} as const satisfies GameInfo;
