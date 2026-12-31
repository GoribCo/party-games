import type { GameInfo } from '../types';

export const chorDakat = {
  slug: 'chor-dakat',
  name: 'Chor Dakat',
  bangla: 'চোর ডাকাত',
  players: { min: 2, max: 4 },
  kinds: ['fun'],
  level: 'easy',
  age: 6,
  computer: true,
  text: {
    en: {
      about: 'Take a secret paper, then the Police must find the Thief.',
      rules: [
        'Four folded papers lie on the table: Boss, Police, Robber and Thief. Pass the phone around. Each player takes one, looks in secret and hides it.',
        'The Boss and the Police show their papers. The Police must find the Thief in one round and the Robber in the next.',
        'The Boss gets 100 points, the Police 80, the Robber 60 and the Thief 40. Whoever the Police find gets 0. If the Police are wrong, they get 0 instead.',
        'After the last round, the most points wins. The computer plays any empty seats.',
      ],
    },
    bn: {
      about: 'চোর ডাকাত বাবু পুলিশ: লুকিয়ে একটা চিরকুট তুলুন, তারপর পুলিশকে চোর ধরতে হবে।',
      rules: [
        'চারটা ভাঁজ করা চিরকুট থাকে: বাবু, পুলিশ, ডাকাত আর চোর। ফোনটা হাতে হাতে ঘুরবে। সবাই একটা করে তুলে লুকিয়ে দেখে আবার ঢেকে রাখবে।',
        'বাবু আর পুলিশ নিজেদের চিরকুট দেখায়। পুলিশকে এক রাউন্ডে চোর, পরের রাউন্ডে ডাকাত খুঁজে বের করতে হয়।',
        'বাবু পায় ১০০ পয়েন্ট, পুলিশ ৮০, ডাকাত ৬০ আর চোর ৪০। পুলিশ যাকে ঠিকমতো ধরে, সে পায় ০। পুলিশ ভুল করলে পুলিশই পায় ০।',
        'শেষ রাউন্ডের পর যার পয়েন্ট বেশি, সে জেতে। খালি জায়গায় কম্পিউটার খেলে।',
      ],
    },
    es: {
      name: 'El ladrón',
      about: 'Toma un papelito en secreto; después, la Policía tiene que encontrar al Ladrón.',
      rules: [
        'Hay cuatro papelitos doblados: Señor, Policía, Bandido y Ladrón. El teléfono pasa de mano en mano: cada persona toma un papelito, lo mira en secreto y lo esconde.',
        'El Señor y la Policía enseñan su papelito. La Policía debe encontrar al Ladrón en una ronda y al Bandido en la siguiente.',
        'El Señor gana 100 puntos, la Policía 80, el Bandido 60 y el Ladrón 40. Si la Policía acierta, la persona descubierta se queda con 0. Si se equivoca, la Policía se queda con 0.',
        'Después de la última ronda, gana quien tiene más puntos. La máquina ocupa los sitios libres.',
      ],
    },
    pt: {
      name: 'O ladrão',
      about: 'Pegue um papelzinho em segredo; depois, a Polícia precisa encontrar o Ladrão.',
      rules: [
        'Há quatro papéis dobrados: Senhor, Polícia, Bandido e Ladrão. O telefone passa de mão em mão: cada pessoa pega um papel, olha em segredo e esconde.',
        'O Senhor e a Polícia mostram seus papéis. A Polícia precisa encontrar o Ladrão em uma rodada e o Bandido na seguinte.',
        'O Senhor ganha 100 pontos, a Polícia 80, o Bandido 60 e o Ladrão 40. Se a Polícia acertar, a pessoa descoberta fica com 0. Se errar, a Polícia fica com 0.',
        'Depois da última rodada, vence quem tem mais pontos. O computador ocupa os lugares vazios.',
      ],
    },
    hi: {
      name: 'चोर डाकू',
      about: 'चोर डाकू बाबू पुलिस: छिपकर एक पर्ची उठाएँ, फिर पुलिस को चोर ढूँढना है।',
      rules: [
        'चार मुड़ी हुई पर्चियाँ होती हैं: बाबू, पुलिस, डाकू और चोर। फ़ोन बारी-बारी से सबको दें। हर कोई एक पर्ची उठाए, छिपकर देखे और फिर ढक दे।',
        'बाबू और पुलिस अपनी पर्ची दिखाते हैं। पुलिस को एक राउंड में चोर और अगले में डाकू ढूँढना होता है।',
        'बाबू को 100 अंक, पुलिस को 80, डाकू को 60 और चोर को 40 मिलते हैं। जो पकड़ा जाए, उसे 0 मिलता है। पुलिस ग़लत हो तो पुलिस को 0 मिलता है।',
        'आख़िरी राउंड के बाद जिसके सबसे ज़्यादा अंक हों, वह जीतता है। ख़ाली जगहों पर कंप्यूटर खेलता है।',
      ],
    },
  },
} as const satisfies GameInfo;
