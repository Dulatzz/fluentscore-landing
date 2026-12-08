'use strict';

/** Address of the app. While it is empty, the "Sign in" button is hidden. */
const APP_URL = '';

// Russian is written in the pages; English and Kazakh are here.
const TEXT = {
  en: {
    title: 'FluentScore Open: free IELTS practice out loud', theme: 'Theme', menu: 'Menu', wave: 'Voice trace', listen: 'Play', answer: 'Answer',
    nav_try: 'Try it', nav_inside: 'What is inside', nav_open: 'Open project', nav_about: 'About', nav_news: 'News', login: 'Sign in',
    h1: 'Practise IELTS out loud', lead: 'Answer the questions, listen back and see what to fix. Speaking, Listening, Reading and Writing in the exam format.',
    cta: 'Try a few tasks', cta2: 'Source code', hero_note: 'The recorder on this page is real. The recording stays in your browser and is not sent anywhere.',
    card: 'Another card', share: 'Speech in the recording', pauses: 'Pauses over 1 second',
    try_h: 'Three tasks, no sign-up', try_p: 'This is what exercises look like inside. Answers are checked at once.',
    why_reading: 'FALSE. The text says that males were killed for their horns.', listen_note: 'A 12-second extract. In the exam a recording is played once.', check: 'Check',
    spot: 'Tap the part that should be changed', spot_note: 'Articles and countable nouns: one of the topics in Study.', why_writing: 'Equipment is uncountable: more equipment.',
    in_h: 'What is inside', in_speaking: 'Three exam parts, a minute to prepare, a live voice trace, pauses and pace.', in_listening: 'Conversations and lectures in four parts. The text of the recording opens after checking.',
    in_reading: 'Ten texts with highlighting. Every answer is explained.', in_writing: 'Task 1 with charts and Task 2, a word count, a timer and a plan.', study: 'Study', in_study: 'Rules with exercises, texts and stories with meanings at a tap.', progress: 'Progress', in_home: 'All attempts on the 0 to 9 scale, with your target on it.',
    sm_h: 'What an analysis looks like', sm_p: 'An example. Tap the underlined words to see the correction.', c1: 'Fluency and coherence', c2: 'Vocabulary', c3: 'Grammar', c4: 'Pronunciation',
    sm_note: 'The band is given by a Google Gemini model that follows the IELTS criteria. It is a guide for practice, not an official result. A recording goes to Google only if you allow the analysis, and it is not stored.',
    op_h: 'Free and open', op_p: 'FluentScore Open is a digital public good for UN Sustainable Development Goal 4, Quality Education. No payment, no adverts, no tracking.',
    op1_h: 'Free for everyone', op1_a: 'All tasks, the full exam and Study', op1_b: 'No adverts and no paid access',
    op2_h: 'AI only with your consent', op2_a: 'You switch on speech and essay analysis yourself', op2_b: 'Voice recordings are not stored', op2_c: 'An explanation and a "The band looks wrong" button under every band',
    op3_h: 'Your data stays yours', op3_a: 'Download everything as one file', op3_b: 'Delete your account in one step', op3_c: 'Interface in Kazakh, Russian and English',
    op_code: 'Source code on GitHub', op_privacy: 'Privacy notice', op_lic: 'The code is open under AGPL-3.0 and the learning materials under CC BY-SA 4.0. Any school or university can run its own copy.',
    code_short: 'Source code', licence: 'Code: AGPL-3.0. Learning materials: CC BY-SA 4.0.',
    ab_h: 'Who makes it', founder: 'Ashirali-Dulat Kopbergen', role: 'Founder and developer', ab_p: 'FluentScore started in Almaty in February 2025 as a Speaking trainer. Now it covers all four parts of the exam, and since December 2026 it is open source as FluentScore Open.', ab_link: 'History of the project and slides',
    ct_h: 'Write to us', f_name: 'Name', f_text: 'Message', f_send: 'Open an email', f_note: 'Your mail app will open with the message ready.', city: 'Almaty',
    legal: 'FluentScore is not affiliated with the owners of IELTS: the British Council, IDP and Cambridge University Press & Assessment. The voice in the Listening example is synthetic (Piper, VCTK corpus, CC BY 4.0).',
    news_h: 'News', pres: 'Project slides, 2025', video: 'Video of the first version', prev: 'Back', next: 'Next'
  },
  kk: {
    title: 'FluentScore Open: IELTS-ке тегін дауыстап дайындық', theme: 'Тақырып', menu: 'Мәзір', wave: 'Дауыс жолағы', listen: 'Тыңдау', answer: 'Жауап',
    nav_try: 'Байқап көру', nav_inside: 'Ішінде не бар', nav_open: 'Ашық жоба', nav_about: 'Жоба туралы', nav_news: 'Жаңалықтар', login: 'Кіру',
    h1: 'IELTS-ке дауыстап дайындал', lead: 'Сұрақтарға жауап бер, өзіңді тыңда, нені түзету керегін көр. Speaking, Listening, Reading және Writing емтихан форматында.',
    cta: 'Бірнеше тапсырма шешу', cta2: 'Бастапқы код', hero_note: 'Бұл беттегі диктофон нағыз жұмыс істейді. Жазба браузеріңде қалады, ешқайда жіберілмейді.',
    card: 'Басқа карточка', share: 'Жазбадағы сөйлеу', pauses: '1 секундтан ұзақ кідіріс',
    try_h: 'Тіркелусіз үш тапсырма', try_p: 'Ішіндегі жаттығулар осындай. Жауап бірден тексеріледі.',
    why_reading: 'FALSE. Мәтінде мүйізі үшін аталықтары өлтірілгені айтылған.', listen_note: '12 секундтық үзінді. Емтиханда жазба бір рет ойнайды.', check: 'Тексеру',
    spot: 'Түзету керек бөлігін бас', spot_note: 'Артикльдер және саналатын зат есімдер: «Дайындық» тақырыптарының бірі.', why_writing: 'Equipment саналмайды: more equipment.',
    in_h: 'Ішінде не бар', in_speaking: 'Емтиханның үш бөлімі, дайындыққа бір минут, дауыс толқыны, кідірістер мен қарқын.', in_listening: 'Төрт бөлімдегі диалогтар мен дәрістер. Тексергеннен кейін жазба мәтіні ашылады.',
    in_reading: 'Белгілеуге болатын он мәтін. Әр жауап түсіндіріледі.', in_writing: 'Графиктері бар Task 1 және Task 2, сөз санағышы, таймер, жоспар.', study: 'Дайындық', in_study: 'Жаттығулары бар ережелер, сөзін басып аударуға болатын мәтіндер мен әңгімелер.', progress: 'Прогресс', in_home: '0-ден 9-ға дейінгі шкаладағы барлық әрекет және мақсатың.',
    sm_h: 'Жауап талдауы қандай болады', sm_p: 'Мысал. Түзетуін көру үшін асты сызылған сөздерді бас.', c1: 'Еркіндік және байланыс', c2: 'Сөздік қор', c3: 'Грамматика', c4: 'Айтылым',
    sm_note: 'Баллды IELTS критерийлеріне сүйеніп Google Gemini моделі қояды. Бұл ресми нәтиже емес, дайындыққа арналған бағдар. Жазба Google-ға талдауға өзің рұқсат берсең ғана жіберіледі және сақталмайды.',
    op_h: 'Тегін әрі ашық', op_p: 'FluentScore Open — БҰҰ-ның 4-тұрақты даму мақсатына («Сапалы білім») арналған цифрлық қоғамдық игілік. Төлемсіз, жарнамасыз, бақылаусыз.',
    op1_h: 'Барлығына тегін', op1_a: 'Барлық тапсырма, толық емтихан және «Дайындық»', op1_b: 'Жарнама да, ақылы қолжетімділік те жоқ',
    op2_h: 'AI тек сенің келісіміңмен', op2_a: 'Сөйлеу мен эссе талдауын өзің қосасың', op2_b: 'Дауыс жазбалары сақталмайды', op2_c: 'Әр балдың астында түсініктеме және «Баға қате сияқты» батырмасы',
    op3_h: 'Деректерің өзіңде', op3_a: 'Бәрін бір файлмен жүктеп алу', op3_b: 'Аккаунтты бір қадаммен жою', op3_c: 'Қазақ, орыс және ағылшын тіліндегі интерфейс',
    op_code: 'GitHub-тағы бастапқы код', op_privacy: 'Құпиялылық саясаты', op_lic: 'Код AGPL-3.0, оқу материалдары CC BY-SA 4.0 лицензиясымен ашық. Кез келген мектеп немесе университет өз көшірмесін іске қоса алады.',
    code_short: 'Бастапқы код', licence: 'Код: AGPL-3.0. Оқу материалдары: CC BY-SA 4.0.',
    ab_h: 'Мұны кім жасайды', founder: 'Әшірәлі-Дулат Көпберген', role: 'Негізін қалаушы және әзірлеуші', ab_p: 'FluentScore 2025 жылдың ақпанында Алматыда Speaking тренажёры ретінде басталды. Енді онда емтиханның төрт бөлімі де бар, ал 2026 жылдың желтоқсанынан бастап ол FluentScore Open ретінде ашық.', ab_link: 'Жоба тарихы және слайдтар',
    ct_h: 'Бізге жазу', f_name: 'Аты', f_text: 'Хабарлама', f_send: 'Хатты ашу', f_note: 'Дайын хатпен поштаң ашылады.', city: 'Алматы',
    legal: 'FluentScore IELTS емтиханының иелерімен байланысты емес: British Council, IDP және Cambridge University Press & Assessment. Listening мысалындағы дауыс синтезделген (Piper, VCTK корпусы, CC BY 4.0).',
    news_h: 'Жаңалықтар', pres: 'Жоба слайдтары, 2025', video: 'Бірінші нұсқаның видеосы', prev: 'Артқа', next: 'Келесі'
  }
};
// Strings that appear only from the script, in all three languages.
const UI = {
  ready: ['Готов записывать', 'Ready to record', 'Жазуға дайын'], live: ['Идёт запись', 'Recording', 'Жазылып жатыр'], take: ['Твоя запись', 'Your recording', 'Сенің жазбаң'],
  go: ['Записать полминуты', 'Record half a minute', 'Жарты минут жазу'], stop: ['Стоп', 'Stop', 'Тоқтату'], again: ['Записать заново', 'Record again', 'Қайта жазу'], play: ['Послушать себя', 'Listen back', 'Өзіңді тыңдау'], pause: ['Пауза', 'Pause', 'Кідірту'],
  denied: ['Нет доступа к микрофону. Разреши его в адресной строке.', 'No access to the microphone. Allow it in the address bar.', 'Микрофонға рұқсат жоқ. Мекенжай жолағында рұқсат бер.'],
  missing: ['Микрофон не найден.', 'No microphone found.', 'Микрофон табылмады.'], unsupported: ['Этот браузер не умеет записывать звук.', 'This browser cannot record audio.', 'Бұл браузер дыбыс жаза алмайды.'],
  silent: ['Звука почти нет. Проверь микрофон.', 'There is almost no sound. Check the microphone.', 'Дыбыс жоқтың қасы. Микрофонды тексер.'],
  gapOk: ['Верно. Сначала он говорит «шесть», потом исправляется.', 'Right. First he says six, then he corrects himself.', 'Дұрыс. Алдымен «алты» дейді, кейін түзетеді.'], gapNo: ['Послушай ещё раз: он меняет решение.', 'Listen again: he changes his mind.', 'Қайта тыңда: ол шешімін өзгертеді.'],
  fix0: ['Действие закончилось, нужно прошедшее время.', 'The action is finished, so use the past.', 'Әрекет аяқталған, өткен шақ керек.'], fix1: ['Деревьев много: there are.', 'There are many trees: there are.', 'Ағаш көп: there are.'], fix2: ['Everybody требует глагола в единственном числе.', 'Everybody takes a singular verb.', 'Everybody жекеше етістікті қажет етеді.']
};
const FIX = [['I grow up on', 'I grew up on'], ['there is old trees', 'there are old trees'], ['everybody come out', 'everybody comes out']];
const CARDS = [
  ['Describe a street you know very well.', ['where it is', 'what it looks like at different times of day', 'who you usually meet there'], 'and explain why this street means something to you.'],
  ['Describe a time you fixed something yourself.', ['what was broken', 'how you found out what to do', 'how long it took'], 'and explain how you felt when it worked again.'],
  ['Describe a meal you will remember for a long time.', ['where and when it happened', 'who was at the table', 'what you ate'], 'and explain why you still remember it.'],
  ['Describe a sound that brings back a memory.', ['what the sound is', 'where you first heard it', 'how often you hear it now'], 'and explain what memory it brings back.']
];
const ICON = {
  play: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5Z"/></svg>',
  pause: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>',
  sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2.5V5M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/></svg>',
  moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/></svg>'
};

const $ = (id) => document.getElementById(id);
const all = (sel, root = document) => [...root.querySelectorAll(sel)];
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* Language */
const russian = {};
all('[data-i18n]').forEach((el) => { russian[el.dataset.i18n] ??= el.textContent; });
all('[data-i18n-label]').forEach((el) => { russian[el.dataset.i18nLabel] ??= el.getAttribute('aria-label'); });
russian.title = document.title;
let lang = 'ru';
const ui = (key) => UI[key][{ ru: 0, en: 1, kk: 2 }[lang]];
const repaint = [];

function setLang(next) {
  lang = ['ru', 'en', 'kk'].includes(next) ? next : 'ru';
  const t = (key) => (lang === 'ru' ? russian[key] : TEXT[lang][key]) ?? russian[key];
  document.documentElement.lang = lang;
  all('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  all('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nLabel)); });
  const h1 = document.querySelector('h1');
  document.title = document.body.dataset.page ? `${h1.textContent} · FluentScore` : t('title');
  all('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  repaint.forEach((f) => f());
  store.set('language', lang);
}
all('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* Header */
const themeBtn = $('theme');
const paintTheme = () => { themeBtn.innerHTML = document.documentElement.dataset.theme === 'dark' ? ICON.sun : ICON.moon; };
themeBtn?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store.set('theme', next);
  paintTheme();
});
if (themeBtn) paintTheme();
const menu = (open) => { $('nav').classList.toggle('open', open); $('burger').setAttribute('aria-expanded', String(open)); };
$('burger')?.addEventListener('click', () => menu(!$('nav').classList.contains('open')));
all('#nav a').forEach((a) => a.addEventListener('click', () => menu(false)));
all('[data-app]').forEach((a) => { if (APP_URL) { a.href = APP_URL; a.hidden = false; } });
if ($('year')) $('year').textContent = String(new Date().getFullYear());

/* Recorder: everything stays in the browser */
if ($('rec')) recorder();
function recorder() {
  const LIMIT = 30, RATE = 20, SILENCE = 0.06;
  const audio = $('recAudio'), canvas = $('wave');
  let state = 'ready', card = Math.floor(Math.random() * CARDS.length), levels = [], seconds = 0, problem = null;
  let stream = null, ctx = null, media = null, timer = null, url = '';

  function drawCard() {
    const [task, points, last] = CARDS[card];
    const el = $('cue');
    el.replaceChildren();
    const add = (tag, text, parent = el) => { const n = document.createElement(tag); n.textContent = text; parent.append(n); return n; };
    add('b', task);
    add('span', 'You should say:');
    const ul = add('ul', '');
    points.forEach((p) => add('li', p, ul));
    add('span', last);
  }
  function paint() {
    $('recState').textContent = ui(state === 'rec' ? 'live' : state === 'done' ? 'take' : 'ready');
    $('recState').className = state === 'rec' ? 'live' : '';
    $('recGo').textContent = ui(state === 'rec' ? 'stop' : state === 'done' ? 'again' : 'go');
    $('recPlay').hidden = state !== 'done';
    $('recPlay').textContent = ui(audio.paused ? 'play' : 'pause');
    $('recCard').hidden = state === 'rec';
    $('trace').classList.toggle('done', state === 'done');
    const m = state === 'done' ? measure() : null;
    $('facts').hidden = !m;
    if (m) { $('fShare').textContent = m.share + '%'; $('fPauses').textContent = m.pauses; }
    const warn = problem || (state === 'done' && !m ? 'silent' : null);
    $('recWarn').hidden = !warn;
    if (warn) $('recWarn').textContent = ui(warn);
    time();
  }
  const time = () => { $('recTime').textContent = state === 'rec' ? clock(seconds) : state === 'done' ? clock(audio.paused && !audio.currentTime ? seconds : Math.min(audio.currentTime, seconds)) : clock(LIMIT); };
  function measure() {
    const first = levels.findIndex((v) => v > SILENCE);
    if (first < 0) return null;
    const last = levels.length - 1 - [...levels].reverse().findIndex((v) => v > SILENCE);
    let voiced = 0, run = 0, pauses = 0;
    for (let i = first; i <= last; i++) { if (levels[i] > SILENCE) { voiced++; if (run >= RATE) pauses++; run = 0; } else run++; }
    return { share: Math.round((voiced / levels.length) * 100), pauses };
  }
  function draw() {
    const r = devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight, g = canvas.getContext('2d');
    if (!w) return;
    canvas.width = Math.round(w * r); canvas.height = Math.round(h * r);
    g.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.floor(w / 5), k = state === 'done' && seconds ? audio.currentTime / seconds : 0;
    for (let i = 0; i < n; i++) {
      let v = 0;
      if (state === 'done') for (let j = Math.floor(i / n * levels.length), e = Math.max(j + 1, Math.floor((i + 1) / n * levels.length)); j < e; j++) v = Math.max(v, levels[j] ?? 0);
      else v = levels[levels.length - n + i] ?? 0;
      const half = Math.max(1, v * (h / 2 - 4));
      g.fillStyle = state === 'done' ? (i / n <= k ? '#f0b429' : '#5b7590') : v ? '#f0b429' : '#5b7590';
      g.fillRect(i * 5, h / 2 - half, 3, half * 2);
    }
  }
  async function start() {
    problem = null;
    audio.pause();
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { problem = 'unsupported'; state = 'ready'; paint(); return; }
    $('recGo').disabled = true;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { problem = e.name === 'NotFoundError' ? 'missing' : 'denied'; state = 'ready'; levels = []; paint(); draw(); return; } finally { $('recGo').disabled = false; }
    ctx = new AudioContext();
    const node = ctx.createAnalyser(), buf = new Float32Array(1024), chunks = [];
    node.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(node);
    media = new MediaRecorder(stream);
    media.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    media.onstop = () => {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(new Blob(chunks, { type: media.mimeType || 'audio/webm' }));
      audio.src = url;
      state = 'done';
      paint(); draw();
    };
    levels = []; seconds = 0; state = 'rec';
    media.start();
    const t0 = performance.now();
    timer = setInterval(() => {
      node.getFloatTimeDomainData(buf);
      levels.push(Math.min(1, Math.sqrt(buf.reduce((s, v) => s + v * v, 0) / buf.length) * 5));
      seconds = Math.min(LIMIT, (performance.now() - t0) / 1000);
      time(); draw();
      if (seconds >= LIMIT) stop();
    }, 1000 / RATE);
    paint();
  }
  function stop() {
    clearInterval(timer);
    if (media?.state === 'recording') media.stop();
    stream?.getTracks().forEach((t) => t.stop());
    ctx?.close().catch(() => {});
  }
  $('recGo').addEventListener('click', () => (state === 'rec' ? stop() : start()));
  $('recPlay').addEventListener('click', () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
  for (const e of ['play', 'pause', 'ended']) audio.addEventListener(e, () => { paint(); draw(); });
  audio.addEventListener('timeupdate', () => { time(); draw(); });
  // Recorded WebM has no duration until the player is pushed past the end once.
  audio.addEventListener('loadedmetadata', () => { if (!Number.isFinite(audio.duration)) { audio.addEventListener('timeupdate', () => { audio.currentTime = 0; }, { once: true }); audio.currentTime = 1e7; } });
  canvas.addEventListener('click', (e) => { if (state !== 'done') return; const b = canvas.getBoundingClientRect(); audio.currentTime = Math.min(seconds - 0.05, Math.max(0, (e.clientX - b.left) / b.width * seconds)); });
  $('recCard').addEventListener('click', () => { $('cue').classList.add('turn'); setTimeout(() => { card = (card + 1) % CARDS.length; drawCard(); $('cue').classList.remove('turn'); }, 150); });
  new ResizeObserver(draw).observe(canvas);
  drawCard();
  repaint.push(paint);
}

/* Try it */
const tabs = all('[role=tab]');
function openTab(tab, focus) {
  tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $(t.getAttribute('aria-controls')).hidden = !on; });
  $('sample')?.pause();
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => openTab(t));
  t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); openTab(tabs[(i + d + tabs.length) % tabs.length], true); } });
});
all('[data-choice], [data-spot]').forEach((box) => {
  const right = Number(box.dataset.choice ?? box.dataset.spot), list = all('button', box), why = box.querySelector('.why');
  list.forEach((b, i) => b.addEventListener('click', () => {
    list.forEach((x, k) => { x.disabled = true; x.classList.toggle('right', k === right); x.classList.toggle('wrong', k === i && i !== right); });
    why.classList.add(i === right ? 'good' : 'no');
    why.hidden = false;
  }));
});
if ($('sample')) {
  const a = $('sample'), b = $('play');
  const paint = () => { b.innerHTML = a.paused ? ICON.play : ICON.pause; };
  b.addEventListener('click', () => (a.paused ? a.play().catch(() => {}) : a.pause()));
  for (const e of ['play', 'pause', 'ended']) a.addEventListener(e, paint);
  a.addEventListener('timeupdate', () => { $('playAt').style.width = a.duration ? a.currentTime / a.duration * 100 + '%' : '0'; $('playTime').textContent = clock(a.currentTime); });
  paint();
  const form = $('gap'), why = form.querySelector('.why');
  let last = null;
  const show = () => { why.hidden = last === null; why.className = 'why ' + (last ? 'good' : 'no'); if (last !== null) why.textContent = ui(last ? 'gapOk' : 'gapNo'); };
  form.addEventListener('submit', (e) => { e.preventDefault(); const v = form.querySelector('input').value.trim().toLowerCase(); if (!v) return; last = ['5', 'five', '5 days', 'five days'].includes(v); show(); });
  repaint.push(show);
}

/* Screens of the app */
if ($('shot')) {
  const buttons = all('#list button');
  let current = 'speaking';
  const show = () => { const b = buttons.find((x) => x.dataset.shot === current); $('shot').src = `images/app/${lang}/${current}.webp`; $('shot').alt = b.querySelector('b').textContent; };
  buttons.forEach((b) => {
    b.addEventListener('click', () => { current = b.dataset.shot; buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); show(); });
    b.addEventListener('pointerenter', () => { new Image().src = `images/app/${lang}/${b.dataset.shot}.webp`; }, { once: true });
  });
  repaint.push(show);
}

/* Sample analysis */
if ($('say')) {
  const buttons = all('#say button');
  let current = 0;
  const show = () => {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
    const p = document.createElement('p'), s = document.createElement('s'), strong = document.createElement('strong'), why = document.createElement('p');
    s.textContent = FIX[current][0]; strong.textContent = FIX[current][1]; s.lang = strong.lang = 'en';
    p.append(s, ' → ', strong);
    why.textContent = ui('fix' + current);
    $('fix').replaceChildren(p, why);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => { current = i; show(); }));
  repaint.push(show);
}

/* Letter */
$('mail')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:dulatkopbergen@gmail.com?subject=${encodeURIComponent('FluentScore: ' + f.get('name'))}&body=${encodeURIComponent(f.get('text'))}`;
});

/* Slides on the news page */
if ($('slide')) {
  let i = 1;
  const show = () => { $('slide').src = `images/slides/${i}.webp`; $('slide').alt = `${i} / 10`; $('slideNo').textContent = `${i} / 10`; };
  $('prev').addEventListener('click', () => { i = i === 1 ? 10 : i - 1; show(); });
  $('next').addEventListener('click', () => { i = i === 10 ? 1 : i + 1; show(); });
}

setLang(store.get('language') || (['kk', 'en', 'ru'].find((l) => navigator.language.startsWith(l)) ?? 'ru'));
