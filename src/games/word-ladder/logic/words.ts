import type { Lang } from '@/i18n/strings';

/**
 * Everyday words for the ladder: four letters each, and two signs with their vowel marks in Bangla and Hindi.
 * No names, nothing rude, and no words that differ only by an accent.
 */
export const WORDS: Record<Lang, string> = {
  en: `
    back bake bald ball band bank bark barn base bead beak beam bean bear beat bell belt bend best bike bill bite blow boat bold bolt bone book boot bore
    born boss bull burn cage cake call calm cane cape card care cart case cash cast cave chat chin chip clap clay clip coal coat code coin cold come cook
    cool cope copy cord core corn cost crop crow cube cute dare dark date dawn deal dear deep deer dice dine dish dive dock done door down drop duck earn
    east easy face fact fair fall fame farm fast fear feed feel feet fell file fill film find fine fire firm fish five flow foal fold folk fond food fool
    foot ford fork form fort four fuel full fund game gate gear gift give glow goal goat gold golf good gown grow half hall hand hang hard hare harm hate
    have head heal heap hear heat heel help herd here hide hike hill hint hire hold hole holy home hood hook hoop hope horn host hour hunt hurt jail join
    keep kick kind king kite knot know lace lake land lane last late lawn lead leaf lean left lend life lift like lime line link list live load loaf loan
    lock long look lose loud love luck lung made mail main make male mall mark mask mast mate meal mean meat meet melt mice mild mile milk mill mind mine
    mint miss mist mole more moss most move mule nail name near neat need nest nice nine none nose note pace pack page pain pair pale palm park part pass
    past peak pear peel pick pile pine pink pipe plan play pole pond pony pool poor pork port pose post pour pull pure race rack rail rain rank rate read
    real rent rest rice rich ride ring rise road roar robe rock role roll roof room root rope rose rude rule safe sail same sand save seal seat seed seek
    sell send shed ship shoe shop show sick side silk sing sink site size slip slow snow soap sock soft soil sold sole song sore sort soup sour stem step
    stop sung sure tail take tale talk tall tank tape task team tear tell tent test tide tidy tile time tiny tire toad told tone tool torn tour town tube
    tune turn vase vast vest vine vote wage wait wake walk wall want ward warm warn wash wave weak wear week well went west wide wife wild will wind wine
    wing wipe wire wise wish wolf wood wool word work worm yard yarn year`,
  es: `
    baja bajo bala bata beso boca boda bola bolo bota bote cabo cada caja cama cana capa cara caro casa caso cava cena cera cero codo cojo cola coma como
    copa coro cosa cubo cuna cura dado dama dato dedo dejo dona duro fama faro fila fina fino foca foco foto gafa gala gama gana gato gira giro goma gota
    hada hija hijo hilo hoja hola hora lado lago lana lata lava lazo lema leña liga lima lino lira lisa liso lobo loca loco lodo lomo lona loro losa loza
    luna lupa mala malo mano mapa masa mata mayo mesa meta mina mira misa moda modo mono mora mota moto moza mozo mudo mula muro nada nata nido niña niño
    nota nudo pala palo papa paro pasa paso pata pato pavo pela pelo pena pera peso pico pila pino pipa pisa piso poca poco polo poro poso pozo puro raja
    rama rana rapa rara raro rata rato raya rayo remo reno reto rica rico rima risa rizo roca roja rojo ropa rosa rota roto rudo ruta saco saga sala sana
    sano sapo seda sede sepa seta siga silo soda sofa soga sola solo sopa taco tala tapa taza tela tema temo tipo tira tiro toca todo toma tomo tono topo
    toro tubo tuna tuyo vago vaso vela velo vena vera vida vino visa vota voto yema yoga zona`,
  pt: `
    bala beco bico bobo boca boia bola bolo bota bote cabo cada cama cana cano capa cara caro casa caso cedo cena cera coco cola colo copa copo coro cubo
    cuia cura dado dama data dedo dela dele dica doca doce dona dono dose duna dura duro faca fada fala fama faro fato feia feio fera fila filo fina fino
    fita foca foco fogo fora foto fumo furo gado gago gala galo gama gato gelo gema giro gola gota gula hora jaca jogo joia juro lado lago lama lata lava
    leia lema leme leva leve lima lira lisa liso lixa lixo lobo logo loja lona lote luta luto luva luxo maca mago mala malo mapa mata mato medo meia meio
    mesa meta mico mimo mina mira moda modo mola mole mora moto muda mudo muro nabo nada nata nave neta neto neve nono nota nova nove novo paca pano papa
    papo para pare pata pato pavo peca pele pena pera peso pico pipa piso poda pode polo pomo poro pose pote povo pulo puro raia raio rara raro raso rata
    rato rede remo reta reto rica rico rima ripa riso roda rolo rosa rota roxa roxo saco sala sapo seca seco seda sede sela selo sete silo sino soco soda
    sola solo soma sono sopa suco taco tala taxa tela tema tipo tira tiro toca toda todo toma tomo topo toro tubo tudo vaca vaga vago vala vaso vela velo
    vida vila viva vivo voto zona`,
  bn: `
    আগে আটা আদা আয়া আলু আলো আশা কচু কড়া কথা কবি কলা কাকা কাকি কাটা কাদা কালি কালো খাতা খালা খালি খুকি খেলা খোকা খোলা গরু গলা গলি গাড়ি গাধা গুটি গুড়া
    গোটা গোলা ঘড়ি ঘুড়ি ঘোড়া ঘোরা ঘোলা চড়া চাকা চাকু চাচা চাচি চাবি চাষি চিঠি চিনি চুড়ি চুরি চুলা ছড়া ছবি ছাতা ছাতু ছায়া ছুটি ছুরি ছেলে ছোটা ছোলা
    জবা জমি জাতি জাদু জানা জামা জিরা জুতা জেলা জেলে জোড়া ঝরা ঝুড়ি ঝোলা টাকা টানা টিকা টিয়া ডাকা ডাকু ডানা ডালা ডালি ডোবা ঢাকা ঢাকি ঢালা তাজা তাড়া তারা
    তালা তালি তালু তুলা তুলি তোতা তোলা থলে থাবা থামা থালা থালি দড়ি দলা দাড়ি দাদা দাদি দাদু দানা দাবা দামি দিদি দেখা দেনা দেরি দোলা ধনী ধরা ধারা ধুলা
    ধোয়া নাচা নাড়া নাতি নানা নানি নাভি নালা নেতা নোনা পাকা পাখা পাখি পাটি পাড়া পাতা পানি পালা পিঠা পিতা পুলি পেটি পোকা পোড়া ফালি ফিতা ফেনা ফোলা বলা
    বাঁশি বাকি বাছা বাজি বাটা বাটি বাড়ি বাতি বাধা বাবা বালা বালি বাসা বুড়া বুড়ি বেটা বেলা বেলি বেশি বোকা বোঝা বোবা ভাঙা ভাজা ভাজি ভাড়া ভাবি ভালো ভাষা
    ভেজা ভেলা ভোলা মধু মশা মাকু মাখা মাছি মাঝি মাটি মাথা মাপা মামা মামি মালা মাসি মিঠা মুড়ি মেয়ে মেলা মোজা মোটা রাখা রাখি রাজা রাজি রানি রুটি রোগা রোজা
    লতা লাঠি লিচু লুচি লেখা লেবু লোটা লোনা লোহা শসা শাখা শাড়ি শিলা শিশু শেখা শোনা শোয়া সাদা সারা সারি সুখী সুজি সুতা সেতু সেবা সেরা সোজা সোনা হাঁটা
    হাঁড়ি হাতা হাতি হাসা হাসি হীরা`,
  hi: `
    आँधी आटा आधा आरी आलू आशा कड़ा कड़ी कथा कमी कला कवि काका काकी काटा काला काली खाता खाना खारा खाली खोटा खोया गधा गला गली गाड़ी गाना गीला गोरा गोरी गोला
    गोली घड़ा घड़ी घना घेरा घोड़ा घोड़ी चना चाचा चाची चाबी चारा चीता चीनी चूड़ी चूना चूहा चोटी चोरी चौड़ा छड़ी छाता छाती छाया छुरी छूना छोटा छोटी जाड़ा
    जाति जादू जाना जाला जाली जीरा जूता जूती जोड़ा जोड़ी झूठा झूला झोला टीका टीला टोपी टोली ठेला डाकू डाली डेरा डोरी डोली ढाबा ढीला तना तवा ताजा तारा ताला
    ताली तीखा तीली तेरा तोता थाना थाली थैला थैली थोड़ा दवा दही दादा दादी दाना दीदी दीया दूरी देना देरी धागा धारा धीमा धोती धोना धोबी नदी नमी नया नाता नाना
    नानी नारा नाला नाली नीला नीली नेता पता पति पाना पानी पापा पीना पीला पीली पूजा पूरा पूरी पोता पोती पौधा फीका फीता फेरा बड़ा बड़ी बहू बाकी बाजा बाजी
    बाबा बारी बाला बाली बीमा बूढ़ा बूढ़ी बेटा बेटी बेला बोरा बोरी बोली भला भाभी भारी भाला भालू भाषा भूखा भूरा भोला माता माथा मामा मामी माला माली मीठा मीठी
    मूली मेरा मेरी मेला मैना मैला मोची मोजा मोटा मोटी मोड़ा मोती मौका मौसी राखी राजा राजी रानी राही रीता रोटी रोना लड़ी लता लाना लाली लीची लेना लोटा लोरी
    लोहा शादी शाला शीशा शीशी सखी सभा साड़ी साथी सादा सारा सारी सीटी सीढ़ी सीधा सीधी सीमा सूखा सूची सूजी सेना सेवा सोता सोना हँसी हरा हरी हवा हाथी हीरा
    होना होली`,
};
