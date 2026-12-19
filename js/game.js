// =====================================================================
//  GAME ENGINE: screens, speech, sounds and saving progress.
//  The story and questions live in story.js.
// =====================================================================
(() => {
  const $ = sel => document.querySelector(sel);
  const screen = $('#screen');
  const SAVE_KEY = 'zulaikha-journey-v1';
  const Q_PER_WORLD = 3;
  const TOTAL_STEPS = WORLDS.length * Q_PER_WORLD;

  const state = {
    lang: 'ms',
    done: 0,          // how many worlds are finished
    started: false,   // has the player seen the opening story?
    answered: 0,      // correct answers in the current world
    render: null,     // draws the current screen (used when the language changes)
    speakFn: null,    // reads the current screen aloud (used by the 🔊 button)
  };

  // ---------- saving ----------
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
      if (s.lang === 'ms' || s.lang === 'en') state.lang = s.lang;
      if (Number.isInteger(s.done)) state.done = Math.max(0, Math.min(WORLDS.length, s.done));
      state.started = !!s.started;
    } catch (e) { /* ignore broken saves */ }
  }
  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ lang: state.lang, done: state.done, started: state.started }));
    } catch (e) { /* storage may be blocked */ }
  }

  // ---------- text helpers ----------
  function fill(text) {
    return text.replace(/\{Z\}/g, HERO_NAME)
      .replace(/\{C\}/g, CREATURE[state.lang])
      .replace(/\{F\}/g, FAIRY[state.lang]);
  }
  function t(obj) { return fill(obj[state.lang]); }

  // ---------- speech (reads text aloud for children who cannot read yet) ----------
  let voices = [];
  const canSpeak = 'speechSynthesis' in window;
  if (canSpeak) {
    voices = speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => { voices = speechSynthesis.getVoices(); };
  }
  function findVoice(lang) {
    const prefs = lang === 'ms' ? [/^ms/i, /^id/i] : [/^en-GB/i, /^en-AU/i, /^en/i];
    for (const re of prefs) {
      const v = voices.find(x => re.test(x.lang));
      if (v) return v;
    }
    return null;
  }
  // Recorded voice: plays audio/ms/... when the sentence has a recording (see js/voice.js).
  let voiceAudio = null;
  function stopSpeech() {
    if (voiceAudio) { voiceAudio.pause(); voiceAudio = null; }
    if (canSpeak) speechSynthesis.cancel();
  }
  function speak(text, pitch = 1.1) {
    if (!text) return;
    stopSpeech();
    const clean = text.replace(/<[^>]+>/g, '');
    const file = state.lang === 'ms' && typeof VOICE_MS !== 'undefined' && VOICE_MS[clean];
    if (file) {
      const a = new Audio('audio/ms/' + file);
      voiceAudio = a;
      // If the file can't play, fall back to the device's voice.
      // (If the browser blocks sound before the first tap, just stay quiet.)
      a.play().catch(err => { if (voiceAudio === a && err.name === 'NotSupportedError') { voiceAudio = null; speakTTS(clean, pitch); } });
      a.onerror = () => { if (voiceAudio === a) { voiceAudio = null; speakTTS(clean, pitch); } };
      return;
    }
    speakTTS(clean, pitch);
  }
  function speakTTS(text, pitch) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = findVoice(state.lang);
    if (v) u.voice = v;
    u.lang = v ? v.lang : (state.lang === 'ms' ? 'ms-MY' : 'en-GB');
    u.rate = 0.85;
    u.pitch = pitch;
    speechSynthesis.speak(u);
  }
  const PITCH = { narrator: 1.0, hero: 1.25, fairy: 1.45 };

  // ---------- sound effects ----------
  let actx = null;
  function tone(freq, dur, type = 'triangle', delay = 0, vol = 0.18) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = actx.currentTime + delay;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(actx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) { /* no audio available */ }
  }
  const sfx = {
    tap() { tone(700, 0.08); },
    good() { tone(523, 0.15, 'triangle', 0); tone(659, 0.15, 'triangle', 0.1); tone(784, 0.3, 'triangle', 0.2); },
    bad() { tone(260, 0.2, 'sine', 0, 0.12); tone(220, 0.25, 'sine', 0.15, 0.1); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.22, 'triangle', i * 0.14)); },
  };

  // ---------- screen helpers ----------
  function setView(render, speakFn) {
    state.render = render;
    state.speakFn = speakFn;
    render();
    updateTopbar();
    if (speakFn) speakFn();
  }
  function decor(list) {
    return (list || []).map(([e, x, y, size]) =>
      `<span class="decor" style="left:${x}%;top:${y}%;font-size:${size}rem">${e}</span>`).join('');
  }
  const SPARKLES = [['✨', 8, 12, 2], ['⭐', 88, 10, 1.8], ['✨', 80, 70, 2.2], ['🌟', 14, 74, 2], ['✨', 50, 6, 1.6], ['🌀', 90, 40, 3]];

  function updateTopbar() {
    $('#btn-lang').textContent = state.lang === 'ms' ? 'BM' : 'EN';
    const inQuiz = state.render === renderQuiz;
    const steps = state.done * Q_PER_WORLD + (inQuiz ? state.answered : 0);
    const pct = Math.min(1, steps / TOTAL_STEPS) * 100;
    $('#journey-fill').style.width = pct + '%';
    $('#journey-walker').style.left = `calc(${pct}% - ${pct / 100 * 2.6}rem)`;
  }

  // ---------- TITLE ----------
  function showTitle() {
    Art.style = 'storybook';
    setView(renderTitle, () => speak(t(UI.title)));
  }
  function renderTitle() {
    const midway = state.started;
    screen.innerHTML = `
      <section class="scene bg-magic">
        ${decor(SPARKLES)}
        <div class="title-wrap">
          <h1 class="title">${t(UI.title)}</h1>
          <p class="subtitle">${t(UI.subtitle)}</p>
          <div class="title-chars bob">${Art.zulaikha()}${Art.creatureFront()}<span class="fairy-float">${Art.fairy()}</span></div>
          <div class="btn-row">
            ${midway ? `<button class="big-btn" data-act="continue">▶ ${t(UI.continue)}</button>` : ''}
            <button class="big-btn ${midway ? 'secondary' : ''}" data-act="new">${midway ? '↺ ' + t(UI.restart) : '▶ ' + t(UI.play)}</button>
          </div>
        </div>
      </section>`;
    screen.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
      sfx.tap();
      if (b.dataset.act === 'continue') return showMap();
      state.done = 0; state.started = true; save();
      showStory(PROLOGUE, 'bg-magic', SPARKLES, () => showMap());
    }));
  }

  // ---------- STORY ----------
  function hasVideo(line) { return !!line.clip && VIDEOS_READY.includes(line.clip) && !line.clipFailed; }

  function showStory(lines, bg, decorList, onDone) {
    let i = 0;
    const render = () => {
      const line = lines[i];
      const who = line.who;
      const nameTag = who === 'hero' ? HERO_NAME : who === 'fairy' ? t(FAIRY_TAG) : '';
      const video = hasVideo(line);
      const stage = video
        ? `<div class="stage video-stage">
             <div class="video-frame">
               <video src="videos/${line.clip}.mp4" playsinline preload="auto"></video>
               <button class="play-overlay" hidden aria-label="Main video">▶</button>
               <button class="replay-btn" hidden>↺ ${t(UI.replay)}</button>
             </div>
           </div>`
        : `<div class="stage">
             <div class="actor fairy-actor ${who === 'fairy' ? 'talking' : 'hover'}">${Art.fairy()}</div>
             <div class="actor ${who === 'hero' ? 'talking' : ''}">${Art.zulaikha()}</div>
             <div class="actor creature-actor">${Art.creature()}</div>
           </div>`;
      screen.innerHTML = `
        <section class="scene ${bg}">
          ${decor(decorList)}
          ${stage}
          <div class="bubble ${who} ${video ? 'has-video' : ''}">
            ${nameTag ? `<div class="name-tag">${nameTag}</div>` : ''}
            <p>${t(line)}</p>
            <div class="bubble-foot">
              <span class="page">${i + 1} / ${lines.length}</span>
              <button class="big-btn next-btn">${t(UI.next)} ▶</button>
            </div>
          </div>
        </section>`;
      if (video) {
        const v = screen.querySelector('video');
        const replay = screen.querySelector('.replay-btn');
        const overlay = screen.querySelector('.play-overlay');
        v.addEventListener('ended', () => {
          replay.hidden = false;
          screen.querySelector('.next-btn').classList.add('ready');
        });
        // If the clip can't load, show the drawn scene for this line instead.
        v.addEventListener('error', () => { line.clipFailed = true; state.render(); state.speakFn(); });
        replay.addEventListener('click', () => { sfx.tap(); playStoryVideo(); });
        overlay.addEventListener('click', () => playStoryVideo());
      }
      screen.querySelector('.next-btn').addEventListener('click', () => {
        sfx.tap();
        if (i < lines.length - 1) { i++; state.render(); state.speakFn(); }
        else onDone();
      });
    };
    const speakLine = () => {
      if (hasVideo(lines[i])) playStoryVideo();
      else speak(t(lines[i]), PITCH[lines[i].who]);
    };
    setView(render, speakLine);
  }

  // Plays the clip on the story screen from the start, with its own sound.
  function playStoryVideo() {
    const v = screen.querySelector('.video-frame video');
    if (!v) return;
    stopSpeech();
    screen.querySelector('.replay-btn').hidden = true;
    const overlay = screen.querySelector('.play-overlay');
    overlay.hidden = true;
    v.currentTime = 0;
    const p = v.play();
    // Some browsers only play video with sound after a tap: show a big play button then.
    if (p && p.catch) p.catch(() => { overlay.hidden = false; });
  }

  // ---------- MAP ----------
  const MAP_POINTS = [[8, 72], [22, 38], [36, 68], [50, 34], [64, 66], [78, 32], [91, 62]];
  let walkFrom = null;

  function showMap() {
    Art.style = 'storybook';
    const atHomeDoor = state.done >= WORLDS.length;
    setView(renderMap, () => speak(t(atHomeDoor ? UI.mapHome : UI.mapHint)));
  }
  function renderMap() {
    const cur = state.done; // Zulaikha stands on point "cur"
    const path = MAP_POINTS.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
    const nodes = MAP_POINTS.map((p, i) => {
      let icon, label, cls = '';
      if (i === 0) { icon = '🌀'; label = t(UI.start); }
      else if (i === MAP_POINTS.length - 1) { icon = '🏠'; label = t(UI.home); }
      else { icon = WORLDS[i - 1].icon; label = t(WORLDS[i - 1].name); }
      if (i <= cur && i > 0) cls = 'done';
      if (i === cur + 1) cls = 'next';
      if (i > cur + 1) cls = 'locked';
      return `<button class="node ${cls}" data-i="${i}" style="left:${p[0]}%;top:${p[1]}%" ${cls === 'next' ? '' : 'tabindex="-1"'}>
          <span class="node-icon">${icon}</span>
          ${cls === 'done' ? '<span class="node-star">⭐</span>' : ''}
          <span class="node-label">${label}</span>
        </button>`;
    }).join('');
    const from = walkFrom != null ? walkFrom : cur;
    screen.innerHTML = `
      <section class="scene bg-map">
        <svg class="map-path" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="${path}" />
        </svg>
        ${nodes}
        <div class="map-hero" style="left:${MAP_POINTS[from][0]}%;top:${MAP_POINTS[from][1]}%">${Art.zulaikha()}</div>
        <p class="map-hint">${t(state.done >= WORLDS.length ? UI.mapHome : UI.mapHint)}</p>
      </section>`;
    if (walkFrom != null && walkFrom !== cur) {
      const hero = screen.querySelector('.map-hero');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        hero.style.left = MAP_POINTS[cur][0] + '%';
        hero.style.top = MAP_POINTS[cur][1] + '%';
      }));
    }
    walkFrom = null;
    const next = screen.querySelector('.node.next');
    if (next) next.addEventListener('click', () => {
      sfx.tap();
      const i = Number(next.dataset.i);
      if (i === MAP_POINTS.length - 1) return showEnding();
      enterWorld(i - 1);
    });
  }

  // ---------- WORLD + QUIZ ----------
  let quiz = null;

  function enterWorld(w) {
    const world = WORLDS[w];
    Art.style = world.style;
    showStory(world.intro, world.bg, world.decor, () => startQuiz(w));
  }

  function makeQuestions(world) {
    const qs = [];
    const keys = new Set();
    let tries = 0;
    while (qs.length < Q_PER_WORLD && tries < 50) {
      tries++;
      const q = QUIZ[world.quiz.type](world.quiz);
      if (keys.has(q.key)) continue;
      keys.add(q.key); qs.push(q);
    }
    return qs;
  }

  function startQuiz(w) {
    quiz = { w, qs: makeQuestions(WORLDS[w]), qi: 0, wrong: new Set(), locked: false };
    state.answered = 0;
    setView(renderQuiz, speakQuestion);
  }
  function speakQuestion() { speak(quiz.qs[quiz.qi][state.lang].say); }

  function renderQuiz() {
    const world = WORLDS[quiz.w];
    const q = quiz.qs[quiz.qi][state.lang];
    const dots = Array.from({ length: Q_PER_WORLD }, (_, i) =>
      `<span class="dot ${i < quiz.qi ? 'on' : ''} ${i === quiz.qi ? 'cur' : ''}"></span>`).join('');
    screen.innerHTML = `
      <section class="scene ${world.bg}">
        ${decor(world.decor)}
        <div class="quiz-layout">
          <div class="quiz-chars">
            <div class="actor hero-quiz">${Art.zulaikha()}</div>
            <div class="actor small">${Art.creatureFront()}</div>
            <div class="quiz-fairy hover">${Art.fairy()}</div>
          </div>
          <div class="quiz-card">
            <div class="quiz-head"><span class="world-name">${world.icon} ${t(world.name)}</span><span class="dots">${dots}</span></div>
            <h2 class="prompt">${q.html || q.say}</h2>
            ${q.visual ? `<div class="visual">${q.visual}</div>` : ''}
            <div class="choices">
              ${q.choices.map((c, i) => `<button class="choice ${quiz.wrong.has(i) ? 'wrong' : ''}" data-i="${i}" ${quiz.wrong.has(i) ? 'disabled' : ''}>${c.html}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="praise" hidden></div>
      </section>`;
    screen.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => answer(Number(b.dataset.i), b)));
  }

  function answer(i, btn) {
    if (quiz.locked) return;
    const q = quiz.qs[quiz.qi][state.lang];
    if (q.choices[i].correct) {
      quiz.locked = true;
      btn.classList.add('right');
      screen.querySelectorAll('.choice').forEach(b => { if (b !== btn) b.classList.add('fade'); });
      sfx.good();
      const msg = pick(UI.correct);
      showPraise('🌟 ' + t(msg));
      speak(t(msg), 1.3);
      screen.querySelector('.hero-quiz').classList.add('hop');
      state.answered++;
      updateTopbar();
      setTimeout(() => {
        quiz.qi++; quiz.wrong = new Set(); quiz.locked = false;
        if (quiz.qi < quiz.qs.length) { state.render(); speakQuestion(); }
        else finishWorld();
      }, 1700);
    } else {
      quiz.wrong.add(i);
      btn.classList.add('wrong', 'shake');
      btn.disabled = true;
      sfx.bad();
      const msg = pick(UI.tryAgain);
      showPraise(t(msg), true);
      speak(t(msg), 1.2);
    }
  }

  function showPraise(text, soft = false) {
    const el = screen.querySelector('.praise');
    el.textContent = text;
    el.className = 'praise' + (soft ? ' soft' : '');
    el.hidden = false;
    void el.offsetWidth; // restart the animation
    el.classList.add('pop');
  }

  function finishWorld() {
    const world = WORLDS[quiz.w];
    walkFrom = state.done;
    state.done = Math.max(state.done, quiz.w + 1);
    state.answered = 0;
    save();
    showStory(world.outro, world.bg, world.decor, () => showMap());
  }

  // ---------- ENDING ----------
  function showEnding() {
    Art.style = 'storybook';
    showStory(EPILOGUE, 'bg-home', HOME_DECOR, () => {
      sfx.win();
      setView(renderCelebrate, () => speak(t(UI.congrats) + ' ' + t(UI.homeSafe)));
    });
  }
  const HOME_DECOR = [['🏡', 78, 16, 8], ['🌳', 4, 22, 6], ['🌷', 14, 78, 3], ['🌻', 90, 76, 3], ['☀️', 8, 4, 4], ['🎈', 64, 8, 3]];
  function renderCelebrate() {
    const confetti = Array.from({ length: 28 }, (_, i) =>
      `<span class="confetti" style="left:${(i * 37) % 100}%;animation-delay:${(i % 7) * 0.35}s;animation-duration:${3 + (i % 5) * 0.6}s">${['🎉', '⭐', '🎊', '💜', '✨', '🌈'][i % 6]}</span>`).join('');
    screen.innerHTML = `
      <section class="scene bg-home">
        ${decor(HOME_DECOR)}
        ${confetti}
        <div class="title-wrap">
          <h1 class="title">${t(UI.congrats)}</h1>
          <p class="subtitle">${t(UI.homeSafe)}</p>
          <div class="stars-row">${'⭐'.repeat(WORLDS.length)}</div>
          <div class="title-chars bob">${Art.zulaikha()}${Art.creatureFront()}<span class="fairy-float">${Art.fairy()}</span></div>
          <div class="btn-row"><button class="big-btn" data-act="again">↺ ${t(UI.playAgain)}</button></div>
        </div>
      </section>`;
    screen.querySelector('[data-act="again"]').addEventListener('click', () => {
      sfx.tap();
      state.done = 0; state.started = false; save();
      showTitle();
    });
  }

  // ---------- top bar buttons ----------
  $('#btn-lang').addEventListener('click', () => {
    sfx.tap();
    state.lang = state.lang === 'ms' ? 'en' : 'ms';
    document.documentElement.lang = state.lang;
    save();
    if (state.render) { state.render(); updateTopbar(); }
    if (state.speakFn) state.speakFn();
  });
  $('#btn-speak').addEventListener('click', () => { if (state.speakFn) state.speakFn(); });
  $('#btn-map').addEventListener('click', () => {
    sfx.tap();
    if (state.started) showMap(); else showTitle();
  });

  // ---------- start ----------
  load();
  document.documentElement.lang = state.lang;
  $('#journey-walker').innerHTML = Art.zulaikhaHead();
  showTitle();
})();
