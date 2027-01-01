import type { GameInfo } from '../types';

export const oddOneOut = {
  slug: 'odd-one-out',
  name: 'Odd One Out',
  bangla: 'কে আলাদা?',
  players: { min: 3, max: 8 },
  kinds: ['fun', 'brain'],
  level: 'middle',
  age: 8,
  trains: ['words'],
  text: {
    en: {
      about: 'Everybody knows the secret word, except one. Give hints, listen well and find out who is bluffing!',
      rules: [
        'The phone goes round, and everybody looks at the secret word alone. One of you is the odd one.',
        '“Without a word”: the odd one learns only what kind of word it is. “Another word”: the odd one gets a similar word, and does not know about it.',
        'In turn, everybody says one word about it. Go round twice. Say too much and the odd one will guess it!',
        'Count to three and point at somebody, all together. Tap the player with most fingers. Equal? Talk once more.',
        'Not found: 2 points for the odd one. Found: 1 point for everybody else. In “Without a word” a found odd one may still choose the word out of six; if it is right, only they get 1 point.',
      ],
    },
    bn: {
      about: 'গোপন শব্দটা সবাই জানে, শুধু একজন বাদে। ইঙ্গিত দিন, মন দিয়ে শুনুন, আর ধরুন কে ভান করছে!',
      rules: [
        'ফোন হাতে হাতে ঘোরে, সবাই একা একা গোপন শব্দটা দেখে। একজন আলাদা।',
        '“শব্দ ছাড়া”: আলাদা জন শুধু জানে শব্দটা কী ধরনের। “অন্য শব্দ”: সে কাছাকাছি আরেকটা শব্দ পায়, আর তা জানে না।',
        'পালা করে সবাই এ নিয়ে একটা করে শব্দ বলে। দুবার ঘুরুন। বেশি বললে আলাদা জন ধরে ফেলবে!',
        'তিন গুনে সবাই একসাথে কারও দিকে আঙুল তুলুন। যার দিকে বেশি আঙুল, তাকে চাপুন। সমান হলে আরেকবার কথা বলুন।',
        'ধরা না পড়লে: আলাদা জনের ২ পয়েন্ট। ধরা পড়লে: বাকি সবার ১ পয়েন্ট। “শব্দ ছাড়া” নিয়মে ধরা পড়া জন ছয়টা থেকে শব্দটা বাছতে পারে; ঠিক হলে শুধু সে ১ পয়েন্ট পায়।',
      ],
    },
    es: {
      name: 'El intruso',
      about: 'Todos conocen la palabra secreta, menos uno. Da pistas, escucha bien y descubre quién disimula.',
      rules: [
        'El teléfono da la vuelta y cada persona mira a solas la palabra secreta. Una es el intruso.',
        '“Sin palabra”: el intruso solo sabe de qué tipo es. “Otra palabra”: recibe una palabra parecida y no lo sabe.',
        'Por turnos, cada persona dice una palabra sobre ella. Dad dos vueltas. Si dices demasiado, ¡el intruso la adivinará!',
        'Contad hasta tres y señalad a alguien a la vez. Toca a quien tenga más dedos. ¿Empate? Hablad una vez más.',
        'Sin descubrir: 2 puntos para el intruso. Descubierto: 1 punto para todos los demás. En “Sin palabra”, el intruso descubierto aún puede elegir la palabra entre seis; si acierta, solo él gana 1 punto.',
      ],
    },
    pt: {
      name: 'O intruso',
      about: 'Todos sabem a palavra secreta, menos um. Dê pistas, escute bem e descubra quem está fingindo!',
      rules: [
        'O telefone passa por todos, e cada um olha a palavra secreta sozinho. Um de vocês é o intruso.',
        '“Sem palavra”: o intruso só sabe de que tipo ela é. “Outra palavra”: ele recebe uma palavra parecida e não sabe disso.',
        'Um de cada vez, todos dizem uma palavra sobre ela. Deem duas voltas. Se falar demais, o intruso adivinha!',
        'Contem até três e apontem para alguém, todos juntos. Toque em quem tem mais dedos. Empatou? Falem mais uma vez.',
        'Não descoberto: 2 pontos para o intruso. Descoberto: 1 ponto para todos os outros. Em “Sem palavra”, o intruso descoberto ainda pode escolher a palavra entre seis; se acertar, só ele ganha 1 ponto.',
      ],
    },
    hi: {
      name: 'कौन अलग है?',
      about: 'राज़ का शब्द सब जानते हैं, बस एक को छोड़कर। इशारे दें, ध्यान से सुनें और पकड़ें कि कौन नाटक कर रहा है!',
      rules: [
        'फ़ोन घूमता है और हर कोई अकेले राज़ का शब्द देखता है। आप में से एक अलग है।',
        '“बिना शब्द”: अलग वाले को सिर्फ़ शब्द की क़िस्म पता होती है। “दूसरा शब्द”: उसे मिलता-जुलता शब्द मिलता है, और उसे यह पता नहीं होता।',
        'बारी-बारी से हर कोई उसके बारे में एक शब्द बोले। दो चक्कर लगाएँ। ज़्यादा बोला तो अलग वाला समझ जाएगा!',
        'तीन तक गिनें और सब एक साथ किसी की ओर उँगली करें। जिसकी ओर सबसे ज़्यादा उँगलियाँ हों उसे छुएँ। बराबर हों तो एक बार और बात करें।',
        'न पकड़ा गया: अलग वाले को 2 अंक। पकड़ा गया: बाक़ी सबको 1 अंक। “बिना शब्द” में पकड़ा गया खिलाड़ी छह में से शब्द चुन सकता है; सही हो तो सिर्फ़ उसे 1 अंक।',
      ],
    },
  },
} as const satisfies GameInfo;
