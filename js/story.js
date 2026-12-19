// =====================================================================
//  STORY AND QUIZ CONTENT — based on the series
//  "Zulaikha: The Journey Between Worlds" (episodes 1–9).
//  Change the words here to match the series.
//  Every text has two versions: ms = Bahasa Melayu, en = English.
//  {Z} = Zulaikha, {C} = the creature, {F} = the Blue Fairy.
// =====================================================================

const HERO_NAME = 'Zulaikha';

// The creature's name. "Gebu" means soft and fluffy.
const CREATURE = { ms: 'Gebu', en: 'Gebu' };
const CREATURE_TAG = { ms: 'Gebu', en: 'Gebu' };
const FAIRY = { ms: 'Pari-Pari Biru', en: 'the Blue Fairy' };
const FAIRY_TAG = { ms: 'Pari-Pari Biru', en: 'Blue Fairy' };

const UI = {
  title:    { ms: 'Zulaikha Pulang ke Rumah', en: "Zulaikha's Journey Home" },
  subtitle: { ms: 'Bantu Zulaikha pulang dengan menjawab soalan!', en: 'Help Zulaikha get home by answering questions!' },
  play:     { ms: 'Main', en: 'Play' },
  continue: { ms: 'Sambung', en: 'Continue' },
  restart:  { ms: 'Mula Semula', en: 'Start Again' },
  next:     { ms: 'Seterusnya', en: 'Next' },
  replay:   { ms: 'Tonton lagi', en: 'Watch again' },
  playAgain:{ ms: 'Main Lagi', en: 'Play Again' },
  mapHint:  { ms: 'Tekan tempat yang bersinar untuk teruskan perjalanan!', en: 'Tap the shining place to continue the journey!' },
  mapHome:  { ms: 'Tekan rumah untuk pulang!', en: 'Tap the house to go home!' },
  start:    { ms: 'Mula', en: 'Start' },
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

// who: 'narrator', 'hero' (Zulaikha) or 'fairy' (the Blue Fairy).
// Gebu does not speak, as in the series: it shows its feelings instead.
// style (on each place): which look Zulaikha has there, like the episode's style.
// clip: the video clip for that line (see SKRIP_VIDEO.md). It only plays once its
// name is in VIDEOS_READY below; until then the drawn scene is shown instead.

// Video clips that are in the "videos" folder and ready to play.
const VIDEOS_READY = [
  '01-pembukaan-1', '01-pembukaan-2', '01-pembukaan-3', '01-pembukaan-4',
  '02-pulau-angin-1', '02-pulau-angin-2', '02-pulau-angin-3',
  '03-kampung-langit-1', '03-kampung-langit-2', '03-kampung-langit-3',
  '04-pulau-terapung-1', '04-pulau-terapung-2', '04-pulau-terapung-3',
  '05-pokok-purba-1', '05-pokok-purba-2', '05-pokok-purba-3',
  '06-hutan-ajaib-1', '06-hutan-ajaib-2', '06-hutan-ajaib-3',
  '07-pulang-1', '07-pulang-2', '07-pulang-3', '07-pulang-4', '07-pulang-5',
];

const PROLOGUE = [
  { clip: '01-pembukaan-1', who: 'narrator', ms: '{Z} telah mengembara jauh, melalui dunia-dunia ajaib yang bersambung.', en: '{Z} has travelled far, through a chain of connected magical worlds.' },
  { clip: '01-pembukaan-2', who: 'hero', ms: 'Saya rindu rumah... Boleh kita pulang sekarang?', en: 'I miss home... Can we go back now?' },
  { clip: '01-pembukaan-3', who: 'fairy', ms: 'Boleh! Tapi kita mesti melalui lima tempat ajaib. Setiap tempat ada cabarannya.', en: 'Yes! But we must pass through five magical places. Each place has a challenge.' },
  { clip: '01-pembukaan-4', who: 'fairy', ms: 'Kawan-kawan, mahu tolong {Z} pulang? Jom!', en: "Friends, will you help {Z} get home? Let's go!" },
];

const WORLDS = [
  {
    id: 'pulau-angin', icon: '🌬️', bg: 'bg-angin', style: 'storybook',
    name: { ms: 'Pulau Angin', en: 'Pulau Angin (Wind Island)' },
    decor: [['☁️', 4, 8, 5], ['🏝️', 80, 20, 5], ['🌸', 10, 78, 3], ['☁️', 62, 4, 4], ['🪁', 90, 64, 3], ['🌼', 86, 84, 2.5]],
    quiz: { type: 'count', items: ['cloud', 'flower', 'kite', 'bird'] },
    intro: [
      { clip: '02-pulau-angin-1', who: 'hero', ms: 'Cantiknya! Macam lukisan!', en: 'So beautiful! Like a painting!' },
      { clip: '02-pulau-angin-2', who: 'fairy', ms: 'Alamak! Kincir angin sudah berhenti. Kita tak boleh teruskan perjalanan.', en: "Oh no! The windmills have stopped. We can't continue our journey." },
      { clip: '02-pulau-angin-3', who: 'fairy', ms: 'Kalau kita kira dengan betul, kincir angin akan berpusing semula. Tolong kami kira, ya!', en: 'If we count correctly, the windmills will turn again. Please help us count!' },
    ],
    outro: [{ who: 'hero', ms: 'Kincir angin berpusing! Kita boleh teruskan perjalanan!', en: 'The windmills are turning! We can keep going!' }],
  },
  {
    id: 'sky-village', icon: '🗺️', bg: 'bg-village', style: 'anime',
    name: { ms: 'Kampung Langit', en: 'Sky Village' },
    decor: [['🏘️', 4, 22, 5], ['☁️', 40, 4, 4], ['🏡', 84, 24, 4], ['☁️', 88, 6, 3], ['🌿', 12, 82, 3], ['🕊️', 66, 14, 2.5]],
    quiz: { type: 'shape', visual: 'map' },
    intro: [
      { clip: '03-kampung-langit-1', who: 'narrator', ms: '{Z} sampai di Kampung Langit, tempat peta purba disimpan.', en: '{Z} arrives at the Sky Village, where the ancient map is kept.' },
      { clip: '03-kampung-langit-2', who: 'fairy', ms: 'Peta ini boleh tunjukkan jalan pulang... tapi bentuk-bentuknya sudah hilang!', en: 'This map can show the way home... but its shapes are missing!' },
      { clip: '03-kampung-langit-3', who: 'hero', ms: 'Kawan-kawan, tolong cari bentuk yang betul untuk peta ini!', en: 'Friends, please find the right shapes for this map!' },
    ],
    outro: [{ who: 'hero', ms: 'Peta itu bercahaya! Sekarang kita tahu jalan pulang!', en: 'The map is glowing! Now we know the way home!' }],
  },
  {
    id: 'floating-islands', icon: '🌉', bg: 'bg-islands', style: 'anime',
    name: { ms: 'Dunia Pulau Terapung', en: 'Floating Island World' },
    decor: [['🏞️', 6, 18, 5], ['🏰', 82, 10, 4], ['☁️', 44, 6, 4], ['🏝️', 88, 64, 4], ['🌊', 8, 80, 3]],
    quiz: { type: 'add', items: ['rock', 'star'] },
    intro: [
      { clip: '04-pulau-terapung-1', who: 'hero', ms: 'Oh tidak! Inilah jambatan yang runtuh dulu!', en: 'Oh no! This is the bridge that fell down!' },
      { clip: '04-pulau-terapung-2', who: 'fairy', ms: 'Jangan risau. Kita boleh bina semula jambatan ini dengan batu-batu ajaib.', en: "Don't worry. We can build this bridge again with magic stones." },
      { clip: '04-pulau-terapung-3', who: 'fairy', ms: 'Tolong kami tambah batu supaya jambatan jadi kuat semula!', en: 'Help us add stones so the bridge becomes strong again!' },
    ],
    outro: [{ who: 'hero', ms: 'Jambatan sudah kuat semula. Terima kasih, kawan-kawan!', en: 'The bridge is strong again. Thank you, friends!' }],
  },
  {
    id: 'ancient-tree', icon: '🌳', bg: 'bg-tree', style: '3d',
    name: { ms: 'Pokok Purba', en: 'The Ancient Tree' },
    decor: [['🌿', 30, 84, 3], ['🍃', 20, 80, 2.5], ['🌲', 84, 18, 6], ['✨', 60, 10, 2.5], ['🍄', 90, 80, 2.5]],
    quiz: { type: 'letter' },
    intro: [
      { clip: '05-pokok-purba-1', who: 'narrator', ms: 'Mereka kembali ke Pokok Purba, di dalam Hutan Tersembunyi.', en: 'They return to the Ancient Tree, in the Hidden Forest.' },
      { clip: '05-pokok-purba-2', who: 'hero', ms: 'Huruf-huruf pada ukiran ini sudah hilang!', en: 'The letters on this engraving are gone!' },
      { clip: '05-pokok-purba-3', who: 'fairy', ms: 'Tolong cari huruf yang hilang supaya laluan rahsia terbuka!', en: 'Please find the missing letters so the secret path opens!' },
    ],
    outro: [{ who: 'hero', ms: 'Simbol emas bercahaya! Laluan rahsia sudah terbuka!', en: 'The golden symbol is glowing! The secret path is open!' }],
  },
  {
    id: 'enchanted-forest', icon: '🦋', bg: 'bg-forest', style: '3d',
    name: { ms: 'Hutan Ajaib', en: 'The Enchanted Forest' },
    decor: [['🌳', 4, 26, 6], ['🦋', 70, 10, 2.5], ['🌳', 84, 24, 7], ['🍄', 18, 78, 3], ['🌸', 88, 78, 2.5], ['✨', 40, 8, 2]],
    quiz: { type: 'color' },
    intro: [
      { clip: '06-hutan-ajaib-1', who: 'narrator', ms: 'Inilah Hutan Ajaib, tempat pengembaraan {Z} bermula.', en: "This is the Enchanted Forest, where {Z}'s adventure began." },
      { clip: '06-hutan-ajaib-2', who: 'hero', ms: 'Hutan ini gelap. Rama-rama emas dan Lumi perlukan cahaya!', en: 'This forest is dark. The golden butterfly and Lumi need light!' },
      { clip: '06-hutan-ajaib-3', who: 'fairy', ms: 'Pilih cahaya warna yang betul untuk menerangi jalan pulang!', en: 'Choose the right coloured light to brighten the way home!' },
    ],
    outro: [{ who: 'hero', ms: 'Hutan terang semula! Saya nampak rumah saya!', en: 'The forest is bright again! I can see my home!' }],
  },
];

const EPILOGUE = [
  { clip: '07-pulang-1', who: 'narrator', ms: 'Akhirnya, {Z} sampai di rumah!', en: 'At last, {Z} arrived home!' },
  { clip: '07-pulang-2', who: 'narrator', ms: 'Keluarganya sangat gembira dan memeluknya erat-erat.', en: "{Z}'s family was so happy and gave {Z} a big hug." },
  { clip: '07-pulang-3', who: 'fairy', ms: 'Selamat tinggal, {Z}! Awak sangat berani dan baik hati.', en: 'Goodbye, {Z}! You are so brave and kind.' },
  { clip: '07-pulang-4', who: 'hero', ms: 'Terima kasih kerana menolong saya pulang. Awak memang hebat!', en: 'Thank you for helping me get home. You are amazing!' },
  { clip: '07-pulang-5', who: 'narrator', ms: 'Tapi {C} masih mencari keluarganya... BERSAMBUNG!', en: 'But {C} is still looking for his family... TO BE CONTINUED!' },
];

// ---------------------------------------------------------------------
//  Quiz word lists
// ---------------------------------------------------------------------

const ITEMS = {
  cloud:  { e: '☁️', ms: 'awan',          en: 'clouds' },
  flower: { e: '🌸', ms: 'bunga',         en: 'flowers' },
  kite:   { e: '🪁', ms: 'layang-layang', en: 'kites' },
  bird:   { e: '🐦', ms: 'burung',        en: 'birds' },
  rock:   { e: '🪨', ms: 'batu',          en: 'stones' },
  star:   { e: '⭐', ms: 'bintang',       en: 'stars' },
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
    const choices = opts.map(c => ({ html: `<span class="orb" style="--c:${c.hex}"></span>`, correct: c === target }));
    const pill = lang => `<span class="pill" style="--c:${target.hex}">${target[lang]}</span>`;
    return {
      key: `color-${target.id}`,
      ms: { say: `Tekan cahaya warna ${target.ms}.`, html: `Tekan cahaya warna ${pill('ms')}`, visual: '', choices },
      en: { say: `Tap the ${target.en} light.`, html: `Tap the ${pill('en')} light`, visual: '', choices },
    };
  },

  shape() {
    const opts = shuffle([...SHAPES]).slice(0, 3);
    const target = pick(opts);
    const colors = shuffle(['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#9b59b6']);
    const choices = opts.map((s, i) => ({ html: Art.shape(s.id, colors[i]), correct: s === target }));
    const visual = `<div class="map-slot">${Art.shape(target.id, '#7a5230', 'keyhole')}</div>`;
    return {
      key: `shape-${target.id}`,
      ms: { say: `Cari bentuk ${target.ms} untuk peta.`, html: `Cari bentuk <b>${target.ms}</b> untuk peta`, visual, choices },
      en: { say: `Find the ${target.en} for the map.`, html: `Find the <b>${target.en}</b> for the map`, visual, choices },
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
      const visual = `<div class="big-emoji">${w.e}</div><div class="word engraving"><span class="blank">?</span>${word.slice(1)}</div>`;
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
