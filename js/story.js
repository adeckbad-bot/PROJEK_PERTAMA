// =====================================================================
//  STORY AND QUIZ CONTENT
//  Change the words here to match your Zulaikha series.
//  Every text has two versions: ms = Bahasa Melayu, en = English.
//  {Z} becomes Zulaikha's name and {C} becomes the creature's name.
// =====================================================================

const HERO_NAME = 'Zulaikha';
const CREATURE_NAME = 'Lumi';   // <- change to your creature's name from the series

const UI = {
  title:    { ms: 'Zulaikha Pulang ke Rumah', en: "Zulaikha's Journey Home" },
  subtitle: { ms: 'Bantu Zulaikha pulang dengan menjawab soalan!', en: 'Help Zulaikha get home by answering questions!' },
  play:     { ms: 'Main', en: 'Play' },
  continue: { ms: 'Sambung', en: 'Continue' },
  restart:  { ms: 'Mula Semula', en: 'Start Again' },
  next:     { ms: 'Seterusnya', en: 'Next' },
  playAgain:{ ms: 'Main Lagi', en: 'Play Again' },
  mapHint:  { ms: 'Tekan tempat yang bersinar untuk teruskan perjalanan!', en: 'Tap the shining place to continue the journey!' },
  mapHome:  { ms: 'Tekan rumah untuk pulang!', en: 'Tap the house to go home!' },
  start:    { ms: 'Dunia Ajaib', en: 'Magic World' },
  home:     { ms: 'Rumah', en: 'Home' },
  congrats: { ms: 'Tahniah!', en: 'Congratulations!' },
  homeSafe: { ms: '{Z} selamat sampai di rumah!', en: '{Z} is safely home!' },
  correct: [
    { ms: 'Bagus!', en: 'Great job!' },
    { ms: 'Pandai!', en: 'Well done!' },
    { ms: 'Hebat!', en: 'Awesome!' },
    { ms: 'Betul!', en: "That's right!" },
  ],
  tryAgain: [
    { ms: 'Cuba lagi!', en: 'Try again!' },
    { ms: 'Hampir! Cuba lagi.', en: 'Almost! Try again.' },
  ],
};

// who: 'narrator', 'hero' (Zulaikha) or 'creature'
const PROLOGUE = [
  { who: 'narrator', ms: '{Z} telah pergi ke sebuah dunia ajaib yang sangat jauh.', en: '{Z} travelled to a magical world, very far away.' },
  { who: 'narrator', ms: 'Di sana, {Z} berjaya menyelamatkan {C}, makhluk misteri yang comel.', en: 'There, {Z} saved {C}, a cute and mysterious creature.' },
  { who: 'creature', ms: 'Terima kasih, {Z}! Sekarang saya akan tolong awak pulang ke rumah.', en: 'Thank you, {Z}! Now I will help you get back home.' },
  { who: 'hero', ms: 'Tapi jalan pulang sangat jauh. Kita perlu melalui lima tempat ajaib.', en: 'But the way home is very far. We must pass through five magical places.' },
  { who: 'narrator', ms: 'Jawab soalan dengan betul untuk membantu {Z} pulang. Jom!', en: "Answer the questions correctly to help {Z} get home. Let's go!" },
];

const WORLDS = [
  {
    id: 'forest', icon: '🍄', bg: 'bg-forest',
    name: { ms: 'Hutan Cendawan', en: 'Mushroom Forest' },
    decor: [['🌳', 4, 30, 6], ['🍄', 18, 72, 3], ['🌳', 82, 26, 7], ['🍄', 88, 74, 3.5], ['🦋', 70, 12, 2.5], ['🌿', 50, 82, 3]],
    quiz: { type: 'count', items: ['mushroom', 'butterfly', 'ladybird', 'flower'] },
    intro: [
      { who: 'narrator', ms: 'Tempat pertama: Hutan Cendawan!', en: 'First stop: the Mushroom Forest!' },
      { who: 'creature', ms: 'Cendawan ajaib menutup jalan. Kita perlu mengira dengan betul untuk membukanya!', en: 'Magic mushrooms are blocking the path. We must count correctly to open it!' },
    ],
    outro: [{ who: 'hero', ms: 'Jalan sudah terbuka! Terima kasih, kawan!', en: 'The path is open! Thank you, friend!' }],
  },
  {
    id: 'river', icon: '🌈', bg: 'bg-river',
    name: { ms: 'Sungai Pelangi', en: 'Rainbow River' },
    decor: [['🌈', 70, 6, 6], ['🐟', 20, 78, 2.5], ['🌊', 45, 84, 3], ['🐸', 86, 72, 3], ['☁️', 10, 10, 4]],
    quiz: { type: 'color' },
    intro: [
      { who: 'narrator', ms: 'Tempat kedua: Sungai Pelangi!', en: 'Second stop: the Rainbow River!' },
      { who: 'creature', ms: 'Untuk menyeberang, kita mesti pijak batu yang warnanya betul.', en: 'To cross, we must step on the stones with the right colour.' },
    ],
    outro: [{ who: 'hero', ms: 'Kita sudah menyeberang sungai! Hebatnya!', en: 'We crossed the river! Amazing!' }],
  },
  {
    id: 'mountain', icon: '⛰️', bg: 'bg-mountain',
    name: { ms: 'Gunung Bentuk', en: 'Shape Mountain' },
    decor: [['🏔️', 6, 20, 7], ['⛰️', 80, 22, 7], ['☁️', 40, 6, 4], ['🪨', 88, 78, 3], ['🦅', 60, 14, 2.5]],
    quiz: { type: 'shape' },
    intro: [
      { who: 'narrator', ms: 'Tempat ketiga: Gunung Bentuk!', en: 'Third stop: Shape Mountain!' },
      { who: 'creature', ms: 'Pintu gunung berkunci. Cari bentuk yang betul untuk membukanya!', en: 'The mountain doors are locked. Find the right shape to open them!' },
    ],
    outro: [{ who: 'hero', ms: 'Semua pintu terbuka! Kita sudah lalu gunung!', en: "All the doors are open! We're through the mountain!" }],
  },
  {
    id: 'garden', icon: '🌻', bg: 'bg-garden',
    name: { ms: 'Taman Huruf', en: 'Letter Garden' },
    decor: [['🌻', 6, 70, 4], ['🌷', 18, 80, 3], ['🌼', 84, 74, 3.5], ['🐝', 76, 14, 2.5], ['🌸', 92, 30, 3], ['🌺', 4, 24, 3]],
    quiz: { type: 'letter' },
    intro: [
      { who: 'narrator', ms: 'Tempat keempat: Taman Huruf!', en: 'Fourth stop: the Letter Garden!' },
      { who: 'creature', ms: 'Angin kuat telah menerbangkan huruf-huruf. Tolong cari huruf yang hilang!', en: 'A strong wind blew the letters away. Help find the missing letters!' },
    ],
    outro: [{ who: 'hero', ms: 'Taman ini cantik semula! Rumah sudah dekat!', en: 'The garden is beautiful again! Home is close now!' }],
  },
  {
    id: 'bridge', icon: '⭐', bg: 'bg-bridge',
    name: { ms: 'Jambatan Bintang', en: 'Star Bridge' },
    decor: [['🌙', 82, 8, 5], ['✨', 12, 14, 3], ['⭐', 30, 8, 2], ['✨', 64, 20, 2], ['⭐', 92, 60, 2.5], ['🌟', 6, 70, 3]],
    quiz: { type: 'add', items: ['star', 'moon', 'apple', 'fish'] },
    intro: [
      { who: 'narrator', ms: 'Tempat terakhir: Jambatan Bintang!', en: 'Last stop: the Star Bridge!' },
      { who: 'creature', ms: 'Jambatan ini dibina daripada bintang. Tambah dengan betul untuk menyiapkannya!', en: 'This bridge is made of stars. Add correctly to finish building it!' },
    ],
    outro: [{ who: 'hero', ms: 'Jambatan sudah siap! Saya nampak rumah saya!', en: 'The bridge is finished! I can see my home!' }],
  },
];

const EPILOGUE = [
  { who: 'narrator', ms: 'Akhirnya, {Z} sampai di rumah!', en: 'At last, {Z} arrived home!' },
  { who: 'narrator', ms: 'Keluarganya sangat gembira dan memeluknya erat-erat.', en: "{Z}'s family was so happy and gave {Z} a big hug." },
  { who: 'creature', ms: 'Selamat tinggal, {Z}! Saya akan datang melawat lagi!', en: 'Goodbye, {Z}! I will come and visit again!' },
  { who: 'hero', ms: 'Terima kasih kerana menolong saya pulang. Awak memang hebat!', en: 'Thank you for helping me get home. You are amazing!' },
];

// ---------------------------------------------------------------------
//  Quiz word lists
// ---------------------------------------------------------------------

const ITEMS = {
  mushroom:  { e: '🍄', ms: 'cendawan',  en: 'mushrooms' },
  butterfly: { e: '🦋', ms: 'rama-rama', en: 'butterflies' },
  ladybird:  { e: '🐞', ms: 'kumbang',   en: 'ladybirds' },
  flower:    { e: '🌸', ms: 'bunga',     en: 'flowers' },
  star:      { e: '⭐', ms: 'bintang',   en: 'stars' },
  moon:      { e: '🌙', ms: 'bulan',     en: 'moons' },
  apple:     { e: '🍎', ms: 'epal',      en: 'apples' },
  fish:      { e: '🐟', ms: 'ikan',      en: 'fish' },
};

const COLORS = [
  { id: 'red',    hex: '#e74c3c', ms: 'merah',  en: 'red' },
  { id: 'blue',   hex: '#3498db', ms: 'biru',   en: 'blue' },
  { id: 'yellow', hex: '#f1c40f', ms: 'kuning', en: 'yellow' },
  { id: 'green',  hex: '#2ecc71', ms: 'hijau',  en: 'green' },
  { id: 'orange', hex: '#e67e22', ms: 'oren',   en: 'orange' },
  { id: 'purple', hex: '#9b59b6', ms: 'ungu',   en: 'purple' },
  { id: 'pink',   hex: '#fd79a8', ms: 'merah jambu', en: 'pink' },
];

const SHAPES = [
  { id: 'circle',   ms: 'bulatan',         en: 'circle' },
  { id: 'square',   ms: 'segi empat sama', en: 'square' },
  { id: 'triangle', ms: 'segi tiga',       en: 'triangle' },
  { id: 'star',     ms: 'bintang',         en: 'star' },
  { id: 'heart',    ms: 'hati',            en: 'heart' },
];

const WORDS = [
  { e: '🍎', ms: 'Epal',     en: 'Apple' },
  { e: '🐱', ms: 'Kucing',   en: 'Cat' },
  { e: '🐟', ms: 'Ikan',     en: 'Fish' },
  { e: '⚽', ms: 'Bola',     en: 'Ball' },
  { e: '🐘', ms: 'Gajah',    en: 'Elephant' },
  { e: '🏠', ms: 'Rumah',    en: 'House' },
  { e: '🦆', ms: 'Itik',     en: 'Duck' },
  { e: '🐔', ms: 'Ayam',     en: 'Hen' },
  { e: '🌙', ms: 'Bulan',    en: 'Moon' },
  { e: '☀️', ms: 'Matahari', en: 'Sun' },
  { e: '🐄', ms: 'Lembu',    en: 'Cow' },
  { e: '🐒', ms: 'Monyet',   en: 'Monkey' },
  { e: '🚌', ms: 'Bas',      en: 'Bus' },
  { e: '🐸', ms: 'Katak',    en: 'Frog' },
];

const LETTERS = 'ABCDEFGHIJKLMNOPRSTUW';

// ---------------------------------------------------------------------
//  Quiz makers. Each returns a question in both languages, so switching
//  language in the middle of a question keeps the same question.
// ---------------------------------------------------------------------

function rnd(n) { return Math.floor(Math.random() * n); }
function pick(arr) { return arr[rnd(arr.length)]; }
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) { const j = rnd(i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
function numberChoices(answer, max = 6) {
  const set = new Set([answer]);
  while (set.size < 3) set.add(1 + rnd(max));
  return shuffle([...set]);
}
function repeatEmoji(e, n) { return Array.from({ length: n }, () => `<span>${e}</span>`).join(''); }
function both(fn) { return { ms: fn('ms'), en: fn('en') }; }

const QUIZ = {
  count(cfg) {
    const it = ITEMS[pick(cfg.items)];
    const n = 1 + rnd(5);
    const visual = `<div class="objects">${repeatEmoji(it.e, n)}</div>`;
    const choices = numberChoices(n).map(v => ({ html: `<span class="num">${v}</span>`, correct: v === n }));
    return {
      key: `count-${it.e}-${n}`,
      ms: { say: `Berapa banyak ${it.ms}?`, visual, choices },
      en: { say: `How many ${it.en}?`, visual, choices },
    };
  },

  color() {
    const opts = shuffle([...COLORS]).slice(0, 3);
    const target = pick(opts);
    const choices = opts.map(c => ({ html: `<span class="stone" style="--c:${c.hex}"></span>`, correct: c === target }));
    const pill = lang => `<span class="pill" style="--c:${target.hex}">${target[lang]}</span>`;
    return {
      key: `color-${target.id}`,
      ms: { say: `Tekan batu warna ${target.ms}.`, html: `Tekan batu warna ${pill('ms')}`, visual: '', choices },
      en: { say: `Tap the ${target.en} stone.`, html: `Tap the ${pill('en')} stone`, visual: '', choices },
    };
  },

  shape() {
    const opts = shuffle([...SHAPES]).slice(0, 3);
    const target = pick(opts);
    const colors = shuffle(['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#9b59b6']);
    const choices = opts.map((s, i) => ({ html: Art.shape(s.id, colors[i]), correct: s === target }));
    const visual = `<div class="door">${Art.shape(target.id, '#4a3b2a', 'keyhole')}</div>`;
    return {
      key: `shape-${target.id}`,
      ms: { say: `Cari bentuk ${target.ms} untuk buka pintu.`, html: `Cari bentuk <b>${target.ms}</b> untuk buka pintu`, visual, choices },
      en: { say: `Find the ${target.en} to open the door.`, html: `Find the <b>${target.en}</b> to open the door`, visual, choices },
    };
  },

  letter() {
    const w = pick(WORDS);
    const order = [0, 1, 2]; shuffle(order);
    const make = lang => {
      const word = w[lang];
      const answer = word[0].toUpperCase();
      const others = shuffle(LETTERS.split('').filter(l => l !== answer)).slice(0, 2);
      const letters = [answer, ...others];
      const choices = order.map(i => ({ html: `<span class="letter">${letters[i]}</span>`, correct: i === 0 }));
      const visual = `<div class="big-emoji">${w.e}</div><div class="word"><span class="blank">?</span>${word.slice(1)}</div>`;
      const say = lang === 'ms' ? `${word}. ${word} bermula dengan huruf apa?` : `${word}. Which letter does ${word} start with?`;
      return { say, html: say.split('. ').slice(1).join('. '), visual, choices };
    };
    return { key: `letter-${w.e}`, ...both(make) };
  },

  add(cfg) {
    const it = ITEMS[pick(cfg.items)];
    const a = 1 + rnd(3);
    const b = 1 + rnd(5 - a);
    const sum = a + b;
    const visual = `<div class="sum"><div class="objects small">${repeatEmoji(it.e, a)}</div><span class="op">+</span><div class="objects small">${repeatEmoji(it.e, b)}</div><span class="op">= ?</span></div>`;
    const choices = numberChoices(sum, 6).map(v => ({ html: `<span class="num">${v}</span>`, correct: v === sum }));
    return {
      key: `add-${a}-${b}`,
      ms: { say: `${a} tambah ${b}. Berapa semua ${it.ms}?`, visual, choices },
      en: { say: `${a} plus ${b}. How many ${it.en} altogether?`, visual, choices },
    };
  },
};
