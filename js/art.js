// Character pictures.
// The Blue Fairy and the creature are cut out from the series' character sheets.
// Zulaikha comes from frames of the series videos (one picture per style).
// The drawing below is only used if a picture is missing. It shows her series outfit (navy hijab with a red flower clip,
// striped top, red skirt, white leggings, pink shoes). To use a picture of Zulaikha
// from the series instead, put it in the images folder and set its path here,
// for example: zulaikha: 'images/zulaikha.webp'.

const IMAGES = {
  zulaikha: '',
  // Zulaikha in each art style, cut out from frames of the series videos.
  zulaikhaStyles: {
    '3d': 'images/zulaikha-3d.webp',
    anime: 'images/zulaikha-anime.webp',
    storybook: 'images/zulaikha-storybook.webp',
  },
  creature: 'images/creature.webp',
  creatureFront: 'images/creature-front.webp',
  fairy: 'images/fairy.webp',
};

const Art = {
  style: 'storybook', // the style used for the current screen

  zulaikha(style = Art.style) {
    const src = IMAGES.zulaikhaStyles[style] || IMAGES.zulaikha;
    if (src) return `<img class="char zulaikha" src="${src}" alt="Zulaikha">`;
    return `
    <svg class="char zulaikha" viewBox="0 0 100 166" aria-label="Zulaikha">
      <defs>
        <pattern id="zStripes" width="8" height="16" patternUnits="userSpaceOnUse">
          <rect width="8" height="4" fill="#e63946"/>
          <rect y="4" width="8" height="4" fill="#ffffff"/>
          <rect y="8" width="8" height="4" fill="#2f6fd6"/>
          <rect y="12" width="8" height="4" fill="#f4c430"/>
        </pattern>
      </defs>
      <!-- legs and shoes -->
      <rect x="38" y="144" width="9" height="14" rx="3" fill="#fafafa" stroke="#ddd"/>
      <rect x="53" y="144" width="9" height="14" rx="3" fill="#fafafa" stroke="#ddd"/>
      <ellipse cx="42" cy="160" rx="7" ry="4.5" fill="#ff6fae"/>
      <ellipse cx="58" cy="160" rx="7" ry="4.5" fill="#ff6fae"/>
      <!-- striped top and sleeves -->
      <path d="M31 86 L69 86 L72 120 L28 120 Z" fill="url(#zStripes)"/>
      <path d="M33 90 Q19 104 22 122" stroke="url(#zStripes)" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M67 90 Q81 104 78 122" stroke="url(#zStripes)" stroke-width="11" fill="none" stroke-linecap="round"/>
      <circle cx="22" cy="126" r="5" fill="#d9a074"/>
      <circle cx="78" cy="126" r="5" fill="#d9a074"/>
      <!-- red skirt -->
      <path d="M28 116 L72 116 L84 146 Q50 154 16 146 Z" fill="#d62839"/>
      <path d="M18 142 Q26 148 34 143 Q42 149 50 144 Q58 149 66 143 Q74 148 82 142" stroke="#a61c2c" stroke-width="2" fill="none"/>
      <!-- navy hijab -->
      <path d="M17 58 Q17 16 50 14 Q83 16 83 58 L80 98 Q50 110 20 98 Z" fill="#1d3461"/>
      <ellipse cx="50" cy="57" rx="21" ry="23" fill="#d9a074"/>
      <path d="M26 52 Q28 28 50 27 Q72 28 74 52 Q66 38 50 37 Q34 38 26 52Z" fill="#1d3461"/>
      <path d="M26 70 Q50 92 74 70 L80 98 Q50 110 20 98 Z" fill="#24407a"/>
      <!-- red flower clip -->
      <g transform="translate(70 34)">
        <circle cx="0" cy="-4" r="3.6" fill="#e63946"/><circle cx="3.8" cy="-1.2" r="3.6" fill="#e63946"/>
        <circle cx="2.4" cy="3.3" r="3.6" fill="#e63946"/><circle cx="-2.4" cy="3.3" r="3.6" fill="#e63946"/>
        <circle cx="-3.8" cy="-1.2" r="3.6" fill="#e63946"/><circle r="2.2" fill="#ffd166"/>
      </g>
      <!-- face -->
      <path d="M37 50 Q42 47 46 50" stroke="#3b2314" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M54 50 Q58 47 63 50" stroke="#3b2314" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="42" cy="58" rx="4.6" ry="5.8" fill="#2a160c"/>
      <ellipse cx="58" cy="58" rx="4.6" ry="5.8" fill="#2a160c"/>
      <circle cx="43.6" cy="55.8" r="1.8" fill="#fff"/>
      <circle cx="59.6" cy="55.8" r="1.8" fill="#fff"/>
      <circle cx="35" cy="66" r="3.6" fill="#f08f8f" opacity=".55"/>
      <circle cx="65" cy="66" r="3.6" fill="#f08f8f" opacity=".55"/>
      <path d="M44 69 Q50 75 56 69" stroke="#7a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`;
  },

  creature() {
    return `<img class="char creature" src="${IMAGES.creature}" alt="">`;
  },

  creatureFront() {
    return `<img class="char creature-front" src="${IMAGES.creatureFront}" alt="">`;
  },

  fairy() {
    return `<img class="char fairy" src="${IMAGES.fairy}" alt="">`;
  },

  // Small head used on the journey bar at the top.
  zulaikhaHead() {
    const src = IMAGES.zulaikhaStyles.storybook || IMAGES.zulaikha;
    if (src) return `<img class="head-img" src="${src}" alt="">`;
    return `
    <svg viewBox="15 12 70 70">
      <path d="M17 58 Q17 16 50 14 Q83 16 83 58 L80 82 Q50 90 20 82 Z" fill="#1d3461"/>
      <ellipse cx="50" cy="57" rx="21" ry="23" fill="#d9a074"/>
      <path d="M26 52 Q28 28 50 27 Q72 28 74 52 Q66 38 50 37 Q34 38 26 52Z" fill="#1d3461"/>
      <path d="M26 70 Q50 92 74 70 L78 82 Q50 92 22 82 Z" fill="#24407a"/>
      <circle cx="70" cy="34" r="5" fill="#e63946"/><circle cx="70" cy="34" r="2" fill="#ffd166"/>
      <ellipse cx="42" cy="58" rx="4.6" ry="5.8" fill="#2a160c"/>
      <ellipse cx="58" cy="58" rx="4.6" ry="5.8" fill="#2a160c"/>
      <circle cx="43.6" cy="55.8" r="1.8" fill="#fff"/><circle cx="59.6" cy="55.8" r="1.8" fill="#fff"/>
      <path d="M44 69 Q50 75 56 69" stroke="#7a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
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
