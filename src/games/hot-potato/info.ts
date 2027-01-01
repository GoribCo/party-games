import type { GameInfo } from '../types';

export const hotPotato = {
  slug: 'hot-potato',
  name: 'Hot Potato',
  bangla: 'গরম আলু',
  players: { min: 2, max: 8 },
  kinds: ['fun', 'skill'],
  level: 'easy',
  age: 6,
  trains: ['words'],
  text: {
    en: {
      about: 'Say a word and get rid of the phone, quickly! Nobody knows when the potato goes bang.',
      rules: [
        'Sit in a circle. The phone shows a topic, such as “Animals”.',
        'Say one thing that fits, tap the screen and give the phone to the next player.',
        'Nothing may be said twice. The others decide whether a word counts.',
        'Somewhere between 15 and 45 seconds the potato goes bang. Whoever holds the phone then has lost the round.',
        '“Two hearts”: after two bangs you are out, and the last one left wins. “Everybody stays”: after eight bangs, fewest bangs win.',
      ],
    },
    bn: {
      about: 'একটা শব্দ বলুন আর চটপট ফোনটা দিয়ে দিন! আলু কখন ফাটবে কেউ জানে না।',
      rules: [
        'গোল হয়ে বসুন। ফোনে একটা বিষয় আসে, যেমন “পশু”।',
        'মানানসই একটা জিনিস বলুন, স্ক্রিনে চাপ দিন, আর পাশের জনকে ফোন দিন।',
        'একই জিনিস দুবার বলা যাবে না। শব্দটা চলবে কি না, অন্যরা ঠিক করবে।',
        '১৫ থেকে ৪৫ সেকেন্ডের মধ্যে কোনো এক সময় আলু ফাটে। তখন ফোন যার হাতে, রাউন্ডটা সে হারে।',
        '“দুটো হৃদয়”: দুবার ফাটলে বাদ, শেষ পর্যন্ত যে থাকে সে জেতে। “সবাই থাকে”: আটবার ফাটার পর, যার হাতে সবচেয়ে কম ফেটেছে সে জেতে।',
      ],
    },
    es: {
      name: 'Patata caliente',
      about: 'Di una palabra y pasa el teléfono, ¡rápido! Nadie sabe cuándo estalla la patata.',
      rules: [
        'Sentaos en círculo. El teléfono muestra un tema, como “Animales”.',
        'Di una cosa que encaje, toca la pantalla y dale el teléfono al siguiente.',
        'Nada se dice dos veces. Los demás deciden si una palabra vale.',
        'Entre los 15 y los 45 segundos la patata estalla. Quien tenga el teléfono pierde la ronda.',
        '“Dos corazones”: tras dos estallidos quedas fuera, y gana quien quede al final. “Nadie sale”: tras ocho estallidos gana quien tenga menos.',
      ],
    },
    pt: {
      name: 'Batata quente',
      about: 'Diga uma palavra e passe o telefone, rápido! Ninguém sabe quando a batata estoura.',
      rules: [
        'Sentem-se em roda. O telefone mostra um tema, como “Animais”.',
        'Diga uma coisa que combine, toque na tela e passe o telefone para o próximo.',
        'Nada pode ser dito duas vezes. Os outros decidem se a palavra vale.',
        'Entre 15 e 45 segundos a batata estoura. Quem estiver com o telefone perde a rodada.',
        '“Dois corações”: depois de dois estouros você sai, e vence quem ficar por último. “Ninguém sai”: depois de oito estouros, vence quem tem menos.',
      ],
    },
    hi: {
      name: 'गर्म आलू',
      about: 'एक शब्द बोलें और झट से फ़ोन आगे दें! आलू कब फटेगा, कोई नहीं जानता।',
      rules: [
        'गोल घेरे में बैठें। फ़ोन पर एक विषय आता है, जैसे “जानवर”।',
        'विषय की एक चीज़ बोलें, स्क्रीन छुएँ और फ़ोन अगले को दें।',
        'कोई चीज़ दो बार नहीं। शब्द चलेगा या नहीं, यह बाक़ी लोग तय करते हैं।',
        '15 से 45 सेकंड के बीच कभी भी आलू फटता है। तब फ़ोन जिसके हाथ में हो, वह राउंड हारता है।',
        '“दो दिल”: दो बार फटा तो बाहर, आख़िर तक बचने वाला जीतता है। “सब खेलते रहें”: आठ बार फटने के बाद, जिसके हाथ में सबसे कम फटा वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
