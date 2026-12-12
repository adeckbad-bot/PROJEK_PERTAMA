// Drawings for the characters and shapes, made with SVG so the game needs no image files.
// To use your own pictures from the series instead, put them in an "images" folder and
// set the paths in IMAGES below (for example: zulaikha: 'images/zulaikha.png').

const IMAGES = {
  zulaikha: '',
  creature: '',
};

const Art = {
  zulaikha(mood = 'happy') {
    if (IMAGES.zulaikha) return `<img class="char zulaikha" src="${IMAGES.zulaikha}" alt="Zulaikha">`;
    const mouth = mood === 'worried'
      ? '<path d="M44 74 Q50 69 56 74" stroke="#7a3b2e" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : '<path d="M42 69 Q50 79 58 69 Z" fill="#c0392b" stroke="#7a3b2e" stroke-width="2" stroke-linejoin="round"/>';
    return `
    <svg class="char zulaikha" viewBox="0 0 100 165" aria-label="Zulaikha">
      <path d="M20 72 Q50 44 80 72 L90 150 Q50 162 10 150 Z" fill="#6c3483"/>
      <path d="M33 88 L67 88 L77 150 L23 150 Z" fill="#f6c443"/>
      <path d="M33 88 L67 88 L69 100 L31 100 Z" fill="#e67e22"/>
      <circle cx="50" cy="122" r="6" fill="#fff" opacity=".85"/>
      <path d="M50 116 l1.8 4 4.2.4-3.2 2.8 1 4.2-3.8-2.2-3.8 2.2 1-4.2-3.2-2.8 4.2-.4z" fill="#f39c12"/>
      <path d="M33 92 Q20 108 24 124" stroke="#f1c7a3" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M67 92 Q80 108 76 124" stroke="#f1c7a3" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="37" y="148" width="9" height="13" rx="4" fill="#5d3a1a"/>
      <rect x="54" y="148" width="9" height="13" rx="4" fill="#5d3a1a"/>
      <circle cx="50" cy="56" r="34" fill="#8e44ad"/>
      <circle cx="50" cy="62" r="24" fill="#f1c7a3"/>
      <path d="M23 62 Q24 28 50 26 Q76 28 77 62 Q72 42 50 40 Q28 42 23 62Z" fill="#7d3c98"/>
      <ellipse cx="41" cy="61" rx="4" ry="5" fill="#2d1b14"/>
      <ellipse cx="59" cy="61" rx="4" ry="5" fill="#2d1b14"/>
      <circle cx="42.5" cy="59" r="1.5" fill="#fff"/>
      <circle cx="60.5" cy="59" r="1.5" fill="#fff"/>
      <circle cx="34" cy="69" r="4" fill="#f5a3a3" opacity=".7"/>
      <circle cx="66" cy="69" r="4" fill="#f5a3a3" opacity=".7"/>
      ${mouth}
    </svg>`;
  },

  creature() {
    if (IMAGES.creature) return `<img class="char creature" src="${IMAGES.creature}" alt="${CREATURE_NAME}">`;
    return `
    <svg class="char creature" viewBox="0 0 100 110" aria-label="${CREATURE_NAME}">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fffbe6" stop-opacity=".9"/>
          <stop offset="100%" stop-color="#fffbe6" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="62" r="46" fill="url(#glow)"/>
      <path d="M16 58 Q2 40 12 30 Q22 44 28 50Z" fill="#a29bfe"/>
      <path d="M84 58 Q98 40 88 30 Q78 44 72 50Z" fill="#a29bfe"/>
      <path d="M50 30 Q47 16 54 8" stroke="#55efc4" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="54" cy="7" r="5" fill="#ffeaa7"/>
      <ellipse cx="50" cy="66" rx="34" ry="32" fill="#48c9b0"/>
      <ellipse cx="50" cy="74" rx="20" ry="17" fill="#a3e4d7"/>
      <ellipse cx="38" cy="58" rx="9" ry="11" fill="#fff"/>
      <ellipse cx="62" cy="58" rx="9" ry="11" fill="#fff"/>
      <circle cx="39" cy="60" r="5.5" fill="#1b2631"/>
      <circle cx="61" cy="60" r="5.5" fill="#1b2631"/>
      <circle cx="41" cy="57" r="2" fill="#fff"/>
      <circle cx="63" cy="57" r="2" fill="#fff"/>
      <path d="M44 74 Q50 80 56 74" stroke="#1b2631" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="36" cy="97" rx="8" ry="5" fill="#45b39d"/>
      <ellipse cx="64" cy="97" rx="8" ry="5" fill="#45b39d"/>
    </svg>`;
  },

  // Small head used on the journey bar at the top.
  zulaikhaHead() {
    if (IMAGES.zulaikha) return `<img src="${IMAGES.zulaikha}" alt="">`;
    return `
    <svg viewBox="14 20 72 72">
      <circle cx="50" cy="56" r="34" fill="#8e44ad"/>
      <circle cx="50" cy="62" r="24" fill="#f1c7a3"/>
      <path d="M23 62 Q24 28 50 26 Q76 28 77 62 Q72 42 50 40 Q28 42 23 62Z" fill="#7d3c98"/>
      <ellipse cx="41" cy="61" rx="4" ry="5" fill="#2d1b14"/>
      <ellipse cx="59" cy="61" rx="4" ry="5" fill="#2d1b14"/>
      <path d="M42 69 Q50 79 58 69 Z" fill="#c0392b"/>
    </svg>`;
  },

  shape(id, color, cls = '') {
    const paths = {
      circle: '<circle cx="50" cy="50" r="40"/>',
      square: '<rect x="12" y="12" width="76" height="76" rx="6"/>',
      triangle: '<path d="M50 8 L92 88 L8 88 Z" stroke-linejoin="round"/>',
      star: '<path d="M50 6 L62 38 L96 38 L68 58 L79 92 L50 71 L21 92 L32 58 L4 38 L38 38 Z" stroke-linejoin="round"/>',
      heart: '<path d="M50 88 C20 66 6 50 6 32 C6 18 17 8 30 8 C40 8 47 14 50 22 C53 14 60 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 88 Z"/>',
    };
    return `<svg class="shape ${cls}" viewBox="0 0 100 100" fill="${color}" stroke="rgba(0,0,0,.25)" stroke-width="3">${paths[id]}</svg>`;
  },
};
