// All salon content lives here. Prices: Altegio booking (Nov 2026). Reviews: Google Maps, quoted verbatim.
import hero from './assets/photos/hero.jpg';
import teamPhoto from './assets/photos/team.jpg';
import salon from './assets/photos/salon.jpg';
import nashi from './assets/photos/nashi.jpg';
import hair1 from './assets/photos/hair-1.jpg';
import hair2 from './assets/photos/hair-2.jpg';
import hair3 from './assets/photos/hair-3.jpg';
import hair4 from './assets/photos/hair-4.jpg';
import nails1 from './assets/photos/nails-1.jpg';
import nails2 from './assets/photos/nails-2.jpg';
import nails3 from './assets/photos/nails-3.jpg';
import nails4 from './assets/photos/nails-4.jpg';
import nails5 from './assets/photos/nails-5.jpg';
import nails6 from './assets/photos/nails-6.jpg';
import nails7 from './assets/photos/nails-7.jpg';
import pedi1 from './assets/photos/pedi-1.jpg';
import pedi2 from './assets/photos/pedi-2.jpg';
import pedi3 from './assets/photos/pedi-3.jpg';
import mu1 from './assets/photos/mu-1.jpg';
import mu2 from './assets/photos/mu-2.jpg';
import mu3 from './assets/photos/mu-3.jpg';
import brows from './assets/photos/brows.jpg';
import barber from './assets/photos/barber.jpg';
import olga from './assets/team/olga.png';
import lilia from './assets/team/lilia.png';
import elena from './assets/team/elena.png';
import irina from './assets/team/irina.png';
import ailine from './assets/team/ailine.png';
import diana from './assets/team/diana.png';
import alina from './assets/team/alina.png';
import gabriela from './assets/team/gabriela.png';
import eugen from './assets/team/eugen.png';
import valeria from './assets/team/valeria.png';

export type Lang = 'ro' | 'ru';

export const site = {
  // ponytail: demo stays out of Google until the salon buys it; set false at launch
  noindex: true,
  booking: 'https://n590497.alteg.io/?utm_source=website&utm_medium=landing',
  phone: '+37378200260',
  phoneLabel: '+373 78 200 260',
  instagram: 'https://www.instagram.com/happiness.beauty.salon/',
  facebook: 'https://www.facebook.com/happiness.beauty.md/',
  maps: 'https://maps.google.com/?cid=2019585465745704500',
  mapEmbed: 'https://maps.google.com/maps?q=HAPPINESS%20Beauty%20Salon%2C%20Strada%20Bogdan%20Voievod%201H%2C%20Chi%C8%99in%C4%83u&z=16&output=embed',
  geo: { lat: 47.0428482, lng: 28.8572769 },
  rating: 4.9,
  reviewCount: 1080,
};

export const photos = { hero, team: teamPhoto, salon, nashi, nails1 };

const nf = { ro: new Intl.NumberFormat('ro-RO'), ru: new Intl.NumberFormat('ru-RU') };
export const money = (lang: Lang, min: number, max?: number) =>
  `${nf[lang].format(min)}${max ? '–' + nf[lang].format(max) : ''} ${lang === 'ro' ? 'lei' : 'лей'}`;
export const num = (lang: Lang, n: number) => nf[lang].format(n);

const plural = { ro: new Intl.PluralRules('ro'), ru: new Intl.PluralRules('ru') };
const reviewWord: Record<Lang, Record<string, string>> = {
  ro: { one: 'recenzie', few: 'recenzii', other: 'de recenzii' },
  ru: { one: 'отзыв', few: 'отзыва', many: 'отзывов', other: 'отзыва' },
};
export const reviewsLabel = (lang: Lang, n: number) => `${num(lang, n)} ${reviewWord[lang][plural[lang].select(n)]}`;

// [ro, ru, min, max?]
type Item = [string, string, number, number?];
type Category = { id: string; ro: string; ru: string; items: Item[] };

export const prices: Category[] = [
  { id: 'hair', ro: 'Păr', ru: 'Волосы', items: [
    ['Aranjare express', 'Экспресс-укладка', 500, 600],
    ['Aranjarea părului (brushing)', 'Укладка волос (брашинг)', 600, 800],
    ['Tunsoare & aranjare express', 'Стрижка и экспресс-укладка', 600, 900],
    ['Tunsoare & aranjare brushing', 'Стрижка и укладка брашинг', 800, 1000],
    ['Tunsoare breton', 'Стрижка чёлки', 300, 600],
    ['Vopsirea rădăcinilor', 'Окрашивание корней', 1000, 1500],
    ['Tonarea părului', 'Тонирование волос', 1100, 2500],
    ['Vopsire clasică', 'Классическое окрашивание', 1500, 2500],
    ['Tunsoare + vopsirea rădăcinilor', 'Стрижка + окрашивание корней', 1500, 2200],
    ['Tunsoare + vopsire clasică', 'Стрижка + классическое окрашивание', 1800, 2800],
    ['Coafură', 'Причёска', 800, 2000],
  ] },
  { id: 'lab', ro: 'Hair Laboratory', ru: 'Hair Laboratory', items: [
    ['Nashi Filler Therapy', 'Nashi Filler Therapy', 800, 1000],
    ['Ritualuri SPA pentru păr', 'SPA-ритуалы для волос', 1000, 1300],
    ['Donatti Hair Treatment', 'Donatti Hair Treatment', 1500, 3000],
    ['Tunsoare + tratament', 'Стрижка + уход', 1500, 2000],
    ['Booster Refillers', 'Booster Refillers', 2500, 4500],
  ] },
  { id: 'nails', ro: 'Manichiură & pedichiură', ru: 'Маникюр и педикюр', items: [
    ['Manichiură igienică', 'Гигиенический маникюр', 400],
    ['Manichiură japoneză', 'Японский маникюр', 500],
    ['Manichiură igienică + lac simplu', 'Гигиенический маникюр + обычный лак', 500],
    ['Corecție manichiură (gel / semipermanent)', 'Коррекция маникюра (гель / гель-лак)', 600, 750],
    ['Manichiură bărbați', 'Мужской маникюр', 500],
    ['Pedichiură igienică', 'Гигиенический педикюр', 500, 600],
    ['Pedichiură igienică + ojă', 'Гигиенический педикюр + лак', 600, 700],
    ['Pedichiură complexă', 'Комплексный педикюр', 600, 700],
    ['Pedichiură bărbați', 'Мужской педикюр', 500, 600],
  ] },
  { id: 'brows', ro: 'Sprâncene & gene', ru: 'Брови и ресницы', items: [
    ['Vopsirea genelor', 'Окрашивание ресниц', 150],
    ['Pensarea sprâncenelor (pensetă, ață, ceară)', 'Коррекция бровей (пинцет, нить, воск)', 250],
    ['Pensare sprâncene bărbați', 'Коррекция бровей для мужчин', 300],
    ['Pensare și vopsire sprâncene', 'Коррекция и окрашивание бровей', 400],
    ['Decolorare și pensare sprâncene', 'Осветление и коррекция бровей', 400],
    ['Laminare și pensare sprâncene', 'Ламинирование и коррекция бровей', 500],
    ['Laminarea genelor', 'Ламинирование ресниц', 550],
    ['Laminare, pensare și vopsire sprâncene', 'Ламинирование, коррекция и окрашивание бровей', 600],
    ['Laminare și vopsire gene', 'Ламинирование и окрашивание ресниц', 600],
    ['Combo: laminare și vopsire sprâncene + gene', 'Комбо: ламинирование и окрашивание бровей + ресниц', 1200, 1300],
  ] },
  { id: 'cosmetology', ro: 'Cosmetologie', ru: 'Косметология', items: [
    ['RF-lifting Mantis', 'RF-лифтинг Mantis', 900],
    ['Mezoterapie virtuală', 'Виртуальная мезотерапия', 900],
    ['Peeling Institute BCN', 'Пилинг Institute BCN', 1300],
    ['Peeling Dermedics', 'Пилинг Dermedics', 1300],
    ['Curățare facială individuală', 'Индивидуальная чистка лица', 1400],
    ['Mezoterapie zona ochilor', 'Мезотерапия зоны глаз', 1400],
    ['Mezoterapie scalp (alopecie)', 'Мезотерапия кожи головы (алопеция)', 1500],
    ['Aquatight', 'Aquatight', 1700],
    ['BB Glow', 'BB Glow', 2200],
    ['Mezoterapie Dermapen', 'Мезотерапия Dermapen', 2700],
  ] },
  { id: 'barber', ro: 'Barber', ru: 'Барбер', items: [
    ['Aranjare păr bărbați', 'Мужская укладка', 200],
    ['Modelare barbă', 'Моделирование бороды', 300],
    ['Ras regal', 'Королевское бритьё', 350],
    ['Camuflare barbă', 'Камуфляж бороды', 400, 500],
    ['Tunsoare bărbați', 'Мужская стрижка', 450],
    ['Tunsoare clasică cu foarfeca', 'Классическая стрижка ножницами', 500],
    ['Tonare păr', 'Тонирование волос', 500, 1000],
    ['Complex: tunsoare + barbă', 'Комплекс: стрижка + борода', 650, 700],
  ] },
  { id: 'laser', ro: 'Epilare laser', ru: 'Лазерная эпиляция', items: [
    ['Femei · mustață', 'Женщины · усики', 200],
    ['Femei · axile', 'Женщины · подмышки', 400],
    ['Femei · bikini', 'Женщины · бикини', 700],
    ['Femei · bikini profund', 'Женщины · глубокое бикини', 1000],
    ['Femei · mâini în întregime', 'Женщины · руки полностью', 1000],
    ['Femei · axile + bikini profund', 'Женщины · подмышки + глубокое бикини', 1400],
    ['Femei · picioare în întregime', 'Женщины · ноги полностью', 2400],
    ['Femei · full body', 'Женщины · всё тело', 4800],
    ['Bărbați · mustață / perciuni', 'Мужчины · усы / виски', 300],
    ['Bărbați · fața în întregime', 'Мужчины · лицо полностью', 600],
    ['Bărbați · piept', 'Мужчины · грудь', 800],
    ['Bărbați · spate', 'Мужчины · спина', 2200, 4000],
  ] },
  { id: 'massage', ro: 'Masaj & remodelare corporală', ru: 'Массаж и коррекция фигуры', items: [
    ['Masaj clasic', 'Классический массаж', 800],
    ['Masaj cu uleiuri aromatice', 'Массаж с ароматическими маслами', 900],
    ['Mantis MR991 EVO · față', 'Mantis MR991 EVO · лицо', 1300],
    ['Mantis MR991 EVO · corp', 'Mantis MR991 EVO · тело', 1500],
  ] },
];

const minOf = (id: string) => Math.min(...prices.find((c) => c.id === id)!.items.map((i) => i[2]));

export const services = [
  { id: 'hair', img: hair1, from: minOf('hair'),
    ro: ['Păr', 'Tunsori, vopsire, tonare, coafuri și aranjări — pentru ea, pentru el și pentru copii.'],
    ru: ['Волосы', 'Стрижки, окрашивание, тонирование, причёски и укладки — для неё, для него и для детей.'] },
  { id: 'nails', img: nails1, from: minOf('nails'),
    ro: ['Manichiură & pedichiură', 'Igienică, japoneză, cu gel sau ojă semipermanentă. Pedichiură complexă cu îngrijirea pielii.'],
    ru: ['Маникюр и педикюр', 'Гигиенический, японский, с гелем или гель-лаком. Комплексный педикюр с уходом за кожей.'] },
  { id: 'brows', img: brows, from: minOf('brows'),
    ro: ['Sprâncene & gene', 'Pensare cu pensetă, ață sau ceară, vopsire, decolorare, laminare sprâncene și gene.'],
    ru: ['Брови и ресницы', 'Коррекция пинцетом, нитью или воском, окрашивание, осветление, ламинирование бровей и ресниц.'] },
  { id: 'cosmetology', img: mu3, from: minOf('cosmetology'),
    ro: ['Cosmetologie', 'Curățare facială, peelinguri, mezoterapie, BB Glow, Aquatight și RF-lifting Mantis.'],
    ru: ['Косметология', 'Чистка лица, пилинги, мезотерапия, BB Glow, Aquatight и RF-лифтинг Mantis.'] },
  { id: 'barber', from: minOf('barber'),
    ro: ['Barber', 'Tunsori bărbătești, modelare și camuflare barbă, ras regal.'],
    ru: ['Барбер', 'Мужские стрижки, моделирование и камуфляж бороды, королевское бритьё.'] },
  { id: 'laser', from: minOf('laser'),
    ro: ['Epilare laser', 'Pentru femei și bărbați — de la zone mici până la full body.'],
    ru: ['Лазерная эпиляция', 'Для женщин и мужчин — от небольших зон до всего тела.'] },
  { id: 'massage', from: 800,
    ro: ['Masaj', 'Clasic sau cu uleiuri aromatice, pentru relaxare profundă.'],
    ru: ['Массаж', 'Классический или с ароматическими маслами — для глубокого расслабления.'] },
  { id: 'body', from: 1300,
    ro: ['Remodelare corporală', 'Aparatul Mantis MR991 EVO pentru corp și față.'],
    ru: ['Коррекция фигуры', 'Аппарат Mantis MR991 EVO для тела и лица.'] },
];

// reviews = Altegio review counts per specialist
export const team = [
  { name: 'Olga', img: olga, reviews: 242, ro: 'Art Director · sprâncene', ru: 'Арт-директор · брови' },
  { name: 'Lilia', img: lilia, reviews: 150, ro: 'Hair stylist', ru: 'Стилист по волосам' },
  { name: 'Elena', img: elena, reviews: 115, ro: 'Specialist pedichiură', ru: 'Мастер педикюра' },
  { name: 'Irina', img: irina, reviews: 87, ro: 'Brow artist', ru: 'Бровист' },
  { name: 'Ailine', img: ailine, reviews: 30, ro: 'Nail technician', ru: 'Мастер маникюра' },
  { name: 'Diana', img: diana, reviews: 27, ro: 'Hair stylist', ru: 'Стилист по волосам' },
  { name: 'Alina', img: alina, reviews: 26, ro: 'Nail technician', ru: 'Мастер маникюра' },
  { name: 'Gabriela', img: gabriela, reviews: 20, ro: 'Nail technician', ru: 'Мастер маникюра' },
  { name: 'Eugen', img: eugen, reviews: 16, ro: 'Barber', ru: 'Барбер' },
  { name: 'Valeria', img: valeria, reviews: 12, ro: 'Nail technician', ru: 'Мастер маникюра' },
];

export const gallery = [
  { img: hair2, cat: 'hair', ro: 'Blond cenușiu cu valuri', ru: 'Пепельный блонд с волнами' },
  { img: nails4, cat: 'nails', ro: 'Manichiură neagră lucioasă', ru: 'Чёрный глянцевый маникюр' },
  { img: mu1, cat: 'face', ro: 'Coc lins și machiaj natural', ru: 'Гладкий пучок и натуральный макияж' },
  { img: nails5, cat: 'nails', ro: 'French clasic', ru: 'Классический френч' },
  { img: hair3, cat: 'hair', ro: 'Păr lung, brunet, cu bucle lejere', ru: 'Длинные тёмные волосы с лёгкими локонами' },
  { img: pedi1, cat: 'nails', ro: 'Pedichiură cu ojă neagră', ru: 'Педикюр с чёрным лаком' },
  { img: mu2, cat: 'face', ro: 'Laminarea genelor', ru: 'Ламинирование ресниц' },
  { img: hair1, cat: 'hair', ro: 'Blond luminos, aranjare cu volum', ru: 'Светлый блонд, объёмная укладка' },
  { img: nails2, cat: 'nails', ro: 'Manichiură nude', ru: 'Нюдовый маникюр' },
  { img: barber, cat: 'hair', ro: 'Tunsoare bărbați și modelare barbă', ru: 'Мужская стрижка и моделирование бороды' },
  { img: nails7, cat: 'nails', ro: 'Unghii scurte, roz pal', ru: 'Короткие ногти, бледно-розовый' },
  { img: hero, cat: 'face', ro: 'Sprâncene și machiaj de seară', ru: 'Брови и вечерний макияж' },
  { img: pedi2, cat: 'nails', ro: 'Pedichiură roșie', ru: 'Красный педикюр' },
  { img: hair4, cat: 'hair', ro: 'Vopsire în tehnică, specialist Lilia', ru: 'Сложное окрашивание, мастер Лилия' },
  { img: nails3, cat: 'nails', ro: 'Manichiură de toamnă', ru: 'Осенний маникюр' },
  { img: mu3, cat: 'face', ro: 'Ten luminos după îngrijire', ru: 'Сияющая кожа после ухода' },
  { img: nails6, cat: 'nails', ro: 'Manichiură roz', ru: 'Розовый маникюр' },
  { img: pedi3, cat: 'nails', ro: 'Pedichiură albastră', ru: 'Синий педикюр' },
];

// Verbatim from Google Maps (original language). Names shortened for privacy.
export const reviews = [
  { name: 'Victoria D.', lang: 'ro', text: 'Merg la acest salon de câțiva ani și pot spune cu toată încrederea că este locul unde revin mereu cu drag. […] Curățenia, sterilitatea, atmosfera plăcută și florile proaspete care sunt mereu schimbate creează o dispoziție minunată pentru toată ziua. […] Micile detalii chiar fac diferența.' },
  { name: 'Anastasia C.', lang: 'ro', text: 'O mențiune specială pentru Valeria, care mi-a făcut o manichiură foarte frumoasă, cu multă atenție la detalii și profesionalism. Mi-a plăcut foarte mult și ambianța salonului — este un loc plăcut, elegant și relaxant.' },
  { name: 'Ana A.', lang: 'en', text: 'The best eyebrows I have ever had thanks to Olga! She did an amazing art and she is so professional and knowledgeable. […] Also the lady from the reception was very kind and keen to help me, to find the best slots for the booking.' },
  { name: 'Natalița S.', lang: 'ro', text: 'Am făcut procedura de vopsire stilizare a sprâncenelor la Olga, iar rezultatele au fost exact pe placul meu. Olga este foarte atentă, profesionistă și se vede că pune suflet în ceea ce face.' },
  { name: 'Laura G.', lang: 'en', text: 'A beautiful salon with a peaceful and friendly atmosphere. Staff is polite and caring. Both the makeup artist and the hairdresser listened carefully to my needs and did a wonderful job, making sure I leave happy, which I did! This place is true to its name!' },
  { name: 'Ana I.', lang: 'ro', text: 'Mi-am făcut manichiura și pedichiura clasică la cel mai bun specialist Gabriela, iar rezultatul a fost impecabil. […] Salonul este curat, primitor și respectă toate normele de igienă.' },
  { name: 'AO D.', lang: 'en', text: 'I called with little notice that I needed a few services — hair correction, nails, hair treatment, etc. and they accommodated my requests right away. The hair came out exactly as I wanted even though it was a color correction.' },
  { name: 'Cătălina S.', lang: 'ro', text: 'Toți au fost super politicoși și tare amabili, mi-au explicat totul, mi-au răspuns la toate întrebările, calitatea serviciilor prestate e la nivel. Este prima mea vizită în acest salon, dar cu siguranță nu ultima 😘' },
];

export const t = {
  ro: {
    title: 'HAPPINESS Beauty Salon — salon de frumusețe în Chișinău',
    desc: 'Păr, unghii, sprâncene, cosmetologie, epilare laser și masaj în Complexul rezidențial OASIS, Chișinău. 4,9★ din 1.080 de recenzii Google. Programare online, zilnic 09–19.',
    nav: [['services', 'Servicii'], ['prices', 'Prețuri'], ['team', 'Echipa'], ['gallery', 'Galerie'], ['reviews', 'Recenzii'], ['contact', 'Contacte']],
    menu: 'Meniu', close: 'Închide',
    book: 'Programare online', bookShort: 'Programare', call: 'Sună',
    heroEyebrow: 'Salon de frumusețe în Chișinău',
    heroLead: 'Frumusețea pe care nu doar o vezi, ci o simți. Păr, unghii, sprâncene, cosmetologie și masaj — totul sub un singur acoperiș, în Complexul rezidențial OASIS.',
    onGoogle: 'pe Google',
    heroAlt: 'Machiaj și sprâncene realizate la Happiness',
    stats: [['4,9★', 'rating pe Google'], ['1.080+', 'recenzii reale'], ['19', 'specialiști în echipă'], ['7/7', 'zilnic, 09:00–19:00']],
    storyKicker: 'Filozofia noastră',
    storyTitle: 'Fericirea constă din lucruri mărunte.',
    storyText: 'De la floarea de pe masă până la întrebarea de la final — „V-a plăcut?” —, la Happiness fiecare vizită e gândită ca un mic moment doar pentru tine.',
    storyDetails: [
      ['Flori proaspete pe fiecare masă', 'Bujori, lalele sau margarete — schimbate mereu, ca să te întâmpine ceva viu.'],
      ['O băutură la alegere', 'Cafea, ceai sau apă, cât timp pregătim totul pentru tine.'],
      ['Programări „în 4 mâini”', 'Două proceduri în același timp, cu doi specialiști — ideal când ai puțin timp.'],
      ['Sterilitate și grijă', 'Instrumente sterilizate, spațiu curat și o întrebare sinceră la final: „V-a plăcut?”'],
    ],
    storyQuote: 'Micile detalii chiar fac diferența.',
    storyQuoteBy: 'Victoria D., clientă de câțiva ani',
    salonAlt: 'Interiorul salonului Happiness, cu oglinzi în arcadă',
    servicesKicker: 'Servicii',
    servicesTitle: 'Tot ce ține de frumusețe, într-un singur loc.',
    servicesLead: 'Prețurile sunt orientative — specialistul confirmă costul final în funcție de lungimea părului și complexitatea lucrării.',
    from: 'de la', seePrices: 'Vezi prețurile',
    labTitle: 'Un laborator pentru sănătatea părului tău.',
    labText: 'Începem cu o consultație: specialistul analizează tipul și starea părului și alege tratamentul potrivit. Apoi — spălare, ritual de îngrijire și aranjare la final.',
    labItems: ['Nashi Filler Therapy', 'Booster Refillers', 'Donatti Hair Treatment', 'Ritualuri SPA Dr. Sorbie'],
    labBrands: 'Lucrăm cu',
    labAlt: 'Produse Nashi Argan pentru tratamentul părului',
    pricesKicker: 'Prețuri', pricesTitle: 'Lista de prețuri',
    pricesLead: 'Prețuri din sistemul de programare online, în lei moldovenești. Procedurile de sprâncene la Art Director (Olga) costă cu 100 lei mai mult.',
    teamKicker: 'Echipa', teamTitle: '19 specialiști. O singură grijă — tu.',
    teamLead: 'Fiecare specialist are propriile recenzii în sistemul de programare — alege-ți meșterul preferat atunci când te programezi.',
    teamMore: '…și încă 9 colegi: stiliști, nail-tehnicieni, cosmetologi, maseuri și un make-up artist.',
    teamAlt: 'Echipa salonului Happiness',
    galleryKicker: 'Galerie', galleryTitle: 'Lucrări recente',
    filters: [['all', 'Toate'], ['hair', 'Păr'], ['nails', 'Unghii'], ['face', 'Make-up & sprâncene']],
    igMore: 'Mai multe pe Instagram', igFollowers: '11,1K urmăritori',
    reviewsKicker: 'Recenzii', reviewsTitle: 'Ce spun clienții noștri',
    reviewsLead: 'Recenzii reale de pe Google, citate în limba originală.',
    topics: [['atmosferă plăcută', 110], ['personal prietenos', 96], ['manichiură', 53], ['atenție la detalii', 31]],
    mentions: 'mențiuni',
    allReviews: 'Toate recenziile pe Google',
    visitKicker: 'Contacte', visitTitle: 'Te așteptăm.',
    addressLabel: 'Adresa', address: 'str. Bogdan Voievod 1H, Complexul rezidențial OASIS, Chișinău',
    near: 'La câțiva pași de Oasis Shopping Mall · parcare · intrare accesibilă',
    hoursLabel: 'Program', hours: 'Luni – Duminică, 09:00 – 19:00',
    phoneLabel: 'Telefon', socialLabel: 'Social', directions: 'Cum ajungi',
    mapTitle: 'Harta: Happiness Beauty Salon',
    ctaTitle: 'Fă-ți timp pentru tine.',
    ctaText: 'Alege serviciul, specialistul și ora — online, în câteva clicuri.',
    rights: 'Toate drepturile rezervate.',
    otherLang: 'Русский',
  },
  ru: {
    title: 'HAPPINESS Beauty Salon — салон красоты в Кишинёве',
    desc: 'Волосы, ногти, брови, косметология, лазерная эпиляция и массаж в жилом комплексе OASIS, Кишинёв. 4,9★ — 1 080 отзывов в Google. Онлайн-запись, ежедневно 09–19.',
    nav: [['services', 'Услуги'], ['prices', 'Цены'], ['team', 'Команда'], ['gallery', 'Галерея'], ['reviews', 'Отзывы'], ['contact', 'Контакты']],
    menu: 'Меню', close: 'Закрыть',
    book: 'Онлайн-запись', bookShort: 'Запись', call: 'Позвонить',
    heroEyebrow: 'Салон красоты в Кишинёве',
    heroLead: 'Красота, которую не только видишь, но и чувствуешь. Волосы, ногти, брови, косметология и массаж — всё под одной крышей, в жилом комплексе OASIS.',
    onGoogle: 'в Google',
    heroAlt: 'Брови и макияж, выполненные в Happiness',
    stats: [['4,9★', 'рейтинг в Google'], ['1 080+', 'реальных отзывов'], ['19', 'специалистов в команде'], ['7/7', 'ежедневно, 09:00–19:00']],
    storyKicker: 'Наша философия',
    storyTitle: 'Счастье состоит из мелочей.',
    storyText: 'От цветка на столике до вопроса в конце визита — «Вам понравилось?» — в Happiness каждый визит задуман как маленький момент только для вас.',
    storyDetails: [
      ['Свежие цветы на каждом столике', 'Пионы, тюльпаны или ромашки — всегда свежие, чтобы вас встречало что-то живое.'],
      ['Напиток на выбор', 'Кофе, чай или вода, пока мы всё готовим для вас.'],
      ['Запись «в 4 руки»', 'Две процедуры одновременно, с двумя мастерами — идеально, когда мало времени.'],
      ['Стерильность и забота', 'Стерильные инструменты, чистое пространство и искренний вопрос в конце: «Вам понравилось?»'],
    ],
    storyQuote: 'Мелочи действительно имеют значение.',
    storyQuoteBy: 'Виктория Д., клиентка уже несколько лет (перевод с румынского)',
    salonAlt: 'Интерьер салона Happiness с арочными зеркалами',
    servicesKicker: 'Услуги',
    servicesTitle: 'Всё для красоты — в одном месте.',
    servicesLead: 'Цены ориентировочные — мастер подтвердит итоговую стоимость с учётом длины волос и сложности работы.',
    from: 'от', seePrices: 'Смотреть цены',
    labTitle: 'Лаборатория здоровья ваших волос.',
    labText: 'Начинаем с консультации: мастер оценивает тип и состояние волос и подбирает подходящий уход. Затем — мытьё, уходовый ритуал и укладка.',
    labItems: ['Nashi Filler Therapy', 'Booster Refillers', 'Donatti Hair Treatment', 'SPA-ритуалы Dr. Sorbie'],
    labBrands: 'Работаем с',
    labAlt: 'Средства Nashi Argan для ухода за волосами',
    pricesKicker: 'Цены', pricesTitle: 'Прайс-лист',
    pricesLead: 'Цены из системы онлайн-записи, в молдавских леях. Процедуры для бровей у арт-директора (Ольга) — на 100 лей дороже.',
    teamKicker: 'Команда', teamTitle: '19 специалистов. Одна забота — вы.',
    teamLead: 'У каждого мастера свои отзывы в системе записи — выбирайте любимого мастера при бронировании.',
    teamMore: '…и ещё 9 коллег: стилисты, мастера ногтевого сервиса, косметологи, массажисты и визажист.',
    teamAlt: 'Команда салона Happiness',
    galleryKicker: 'Галерея', galleryTitle: 'Наши работы',
    filters: [['all', 'Все'], ['hair', 'Волосы'], ['nails', 'Ногти'], ['face', 'Макияж и брови']],
    igMore: 'Больше в Instagram', igFollowers: '11,1 тыс. подписчиков',
    reviewsKicker: 'Отзывы', reviewsTitle: 'Что говорят наши клиенты',
    reviewsLead: 'Реальные отзывы из Google — в оригинале, без перевода.',
    topics: [['приятная атмосфера', 110], ['дружелюбный персонал', 96], ['маникюр', 53], ['внимание к деталям', 31]],
    mentions: 'упоминаний',
    allReviews: 'Все отзывы в Google',
    visitKicker: 'Контакты', visitTitle: 'Ждём вас.',
    addressLabel: 'Адрес', address: 'ул. Богдан Воевод 1H, жилой комплекс OASIS, Кишинёв',
    near: 'В нескольких шагах от Oasis Shopping Mall · парковка · доступный вход',
    hoursLabel: 'Режим работы', hours: 'Понедельник – воскресенье, 09:00 – 19:00',
    phoneLabel: 'Телефон', socialLabel: 'Соцсети', directions: 'Как добраться',
    mapTitle: 'Карта: Happiness Beauty Salon',
    ctaTitle: 'Найдите время для себя.',
    ctaText: 'Выберите услугу, мастера и время — онлайн, в пару кликов.',
    rights: 'Все права защищены.',
    otherLang: 'Română',
  },
};
