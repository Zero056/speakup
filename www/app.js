(async function () {
  const { TOPICS, TALKS, PROMPTS, COURSE } = window.Content;
  const { Speech, Core } = window;
  const native = window.Capacitor.isNativePlatform();
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  /** Languages to learn, with the accents the phone can be asked for. */
  const LANGUAGES = {
    en: { name: 'الإنجليزية', accents: [['en-US', 'أمريكية'], ['en-GB', 'بريطانية']] },
    es: { name: 'الإسبانية', accents: [['es-ES', 'إسبانيا'], ['es-MX', 'المكسيك'], ['es-US', 'لاتينية']] },
    nl: { name: 'الهولندية', accents: [['nl-NL', 'هولندا'], ['nl-BE', 'بلجيكا']] },
    tr: { name: 'التركية', accents: [['tr-TR', 'تركيا']] },
  };

  // ---- Saved state ----
  const DEFAULTS = {
    lang: 'en', accent: Object.fromEntries(Object.entries(LANGUAGES).map(([id, l]) => [id, l.accents[0][0]])), rate: 0.9, goal: 10, memory: false,
    days: {},   // '2026-12-22': { said: 4, seconds: 60 }
    scores: {}, // 'en/food/3': latest score
    talks: {},  // 'en/cafe': true
    prompts: {}, // 'en/self': most words said in one answer
    courses: {}, // en: { start: '2026-12-22', exams: [{ day, total, parts, passed }] }
  };
  const prefs = native ? window.Capacitor.registerPlugin('Preferences') : null;
  async function load() {
    try {
      const raw = prefs ? (await prefs.get({ key: 'state' })).value : localStorage.getItem('speakup');
      const saved = JSON.parse(raw || '{}');
      // Progress saved by an older version has no accent for languages added since.
      return { ...DEFAULTS, ...saved, accent: { ...DEFAULTS.accent, ...saved.accent } };
    } catch { return structuredClone(DEFAULTS); }
  }
  function save() {
    const value = JSON.stringify(state);
    if (prefs) prefs.set({ key: 'state', value });
    else localStorage.setItem('speakup', value);
  }
  const state = await load();

  const txt = (line) => line[Core.column(state.lang)];
  const weekOf = (kind, item) => COURSE.find((w) => w[kind].includes(item.id));
  const passOf = (topic) => weekOf('topics', topic).pass;
  /** Is the text shown before speaking? Never in memory mode, nor in the weeks that are spoken from memory. */
  const textShown = (kind, item) => !state.memory && !weekOf(kind, item).hidden;
  const key = (topic, i) => `${state.lang}/${topic.id}/${i}`;
  const today = () => state.days[Core.dayKey(new Date())] || { said: 0, seconds: 0 };
  function logDay(change) {
    const d = { ...today() };
    for (const k in change) d[k] += change[k];
    state.days[Core.dayKey(new Date())] = d;
    save();
  }
  const isMastered = (t, i) => state.scores[key(t, i)] >= passOf(t);
  const mastered = (t) => t.lines.filter((_, i) => isMastered(t, i)).length;
  const talkDone = (t) => !!state.talks[`${state.lang}/${t.id}`];
  const goalOf = (p) => Core.wordGoal(weekOf('prompts', p).words, state.lang);
  const promptDone = (p) => state.prompts[`${state.lang}/${p.id}`] >= goalOf(p);
  const plural = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`);

  // ---- Icons ----
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    lines: svg('<path d="M4 5h16v11H10l-4 4v-4H4z"/>'),
    talks: svg('<path d="M3 4h12v8H8l-3 3v-3H3z"/><path d="M19 9h2v8h-2v3l-3-3h-6"/>'),
    plan: svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>'),
    free: svg('<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>'),
    me: svg('<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    stop: svg('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'),
    play: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6"/>'),
    slow: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    next: svg('<path d="M15 5l-7 7 7 7"/>'),
    eye: svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  };

  // ---- Notices ----
  let noticeTimer;
  function notice(text, label, action) {
    const box = $('#notice');
    box.innerHTML = `<span>${esc(text)}</span>${label ? `<button>${esc(label)}</button>` : ''}`;
    if (label) box.querySelector('button').onclick = () => { box.hidden = true; action(); };
    box.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { box.hidden = true; }, label ? 9000 : 4500);
  }
  const langName = () => LANGUAGES[state.lang].name;
  function explain(e) {
    switch (e?.code) {
      case 'NO_SPEECH': return notice('لم يُسمع أي كلام. قرّب الهاتف واضغط الميكروفون ثم تحدث.');
      case 'MIC_DENIED': return notice('التطبيق يحتاج إذن الميكروفون ليسمعك.', 'فتح الإعدادات', () => Speech.openAppSettings().catch(() => {}));
      case 'NETWORK': return notice('التعرف على الكلام يحتاج اتصالًا بالإنترنت. تحقق من الاتصال ثم حاول مجددًا.');
      case 'NO_RECOGNIZER': return notice('لا توجد خدمة تعرف على الكلام. ثبّت تطبيق Google أو فعّله ثم حاول مجددًا.');
      case 'LANG_UNAVAILABLE': return notice(LANGUAGES[state.lang].accents.length > 1
        ? `التعرف على ${langName()} غير متاح بهذه اللهجة. جرّب لهجة أخرى من صفحة تقدمي.`
        : `التعرف على ${langName()} غير متاح على هذا الهاتف. أضف اللغة من إعدادات الصوت في تطبيق Google.`);
      case 'NO_VOICE': case 'NO_TTS': return notice(`صوت ${langName()} غير مثبت على الهاتف.`, 'تثبيت الصوت', () => Speech.openVoiceSettings().catch(() => {}));
      case 'TTS_FAILED': return notice('تعذّر تشغيل الصوت. حاول مجددًا.');
      default: return notice('توقف التعرف على الكلام. اضغط الميكروفون وحاول مجددًا.');
    }
  }

  // ---- Speech helpers ----
  /** Resolves to whether the text could be played. */
  const say = (text, slow) =>
    Speech.speak({ text, lang: state.accent[state.lang], rate: slow ? 0.55 : Number(state.rate) })
      .then(() => true, (e) => { explain(e); return false; });
  const listen = () => Speech.listen({ lang: state.accent[state.lang] });
  let onPartial = null;
  Speech.addListener('partial', ({ text }) => onPartial?.(text));
  Speech.addListener('level', ({ level }) => $('.mic.on')?.style.setProperty('--level', level));
  function hush() {
    onPartial = null;
    Speech.cancelListening().catch(() => {});
    Speech.stopSpeaking().catch(() => {});
  }

  // ---- Main tabs ----
  let tab = 'lines';
  const TABS = { lines: 'الجمل', plan: 'خطتي', talks: 'المحادثات', free: 'كلام حر', me: 'تقدمي' };

  function upNext() {
    for (const id of COURSE.flatMap((w) => w.topics)) {
      const topic = TOPICS.find((t) => t.id === id);
      const i = topic.lines.findIndex((_, n) => !isMastered(topic, n));
      if (i >= 0) return { topic, i };
    }
    return { topic: TOPICS[0], i: 0 };
  }
  const langSwitch = () => `<select class="langs" data-set="lang" aria-label="اللغة التي تتعلمها">${Object.entries(LANGUAGES)
    .map(([id, l]) => `<option value="${id}" ${state.lang === id ? 'selected' : ''}>${l.name}</option>`).join('')}</select>`;
  const topBar = (title) => `<header class="bubble"><div class="bar"><h1>${title}</h1>${langSwitch()}</div></header>`;

  const topicRow = (t) => {
    const m = mastered(t);
    return `<li><button data-act="topic" data-v="${t.id}"><span><b>${t.name}</b><span class="f">${esc(txt(t.lines[0]))}</span></span>
      <span class="count ${m === t.lines.length ? 'done' : ''}" aria-label="أتقنت ${m} من ${t.lines.length}">${m}/${t.lines.length}</span></button></li>`;
  };
  const talkRow = (t) => `<li><button data-act="talk" data-v="${t.id}"><span><b>${t.name}</b><span class="f">${esc(txt(t.steps[0].say))}</span></span>
    ${talkDone(t) ? '<span class="count done">اكتملت</span>' : ''}</button></li>`;
  const promptRow = (p) => `<li><button data-act="prompt" data-v="${p.id}"><span><b>${p.q[0]}</b><span class="f">${esc(txt(p.q))}</span></span>
    <span class="count ${promptDone(p) ? 'done' : ''}" aria-label="أطول إجابة ${state.prompts[`${state.lang}/${p.id}`] || 0} من ${goalOf(p)} كلمة">${state.prompts[`${state.lang}/${p.id}`] || 0}/${goalOf(p)}</span></button></li>`;

  // ---- Course ----
  const inWeek = (week, kind, all) => all.filter((x) => week[kind].includes(x.id));
  /** Finished and total tasks of a week: topics, conversations and questions. */
  function weekTasks(week) {
    const done = [
      ...inWeek(week, 'topics', TOPICS).map((t) => mastered(t) === t.lines.length),
      ...inWeek(week, 'talks', TALKS).map(talkDone),
      ...inWeek(week, 'prompts', PROMPTS).map(promptDone),
    ];
    return { done: done.filter(Boolean).length, all: done.length };
  }
  const EXAM_WEEK = COURSE.length + 1;
  const PART_NAMES = { recall: 'من الذاكرة', listen: 'الاستماع والإعادة', reply: 'الرد في محادثة', free: 'الكلام الحر' };
  const longDate = (d) => d.toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });

  const SCREENS = {
    plan() {
      const course = state.courses[state.lang];
      const time = course && Core.courseTime(course.start, new Date(), EXAM_WEEK);
      const tasks = COURSE.map(weekTasks);
      const open = course && (time.week === EXAM_WEEK || tasks.every((t) => t.done === t.all));
      const last = course?.exams.at(-1);
      const opens = course && Core.addDays(new Date(), COURSE.length * 7 + 1 - time.day);
      return `${topBar('خطتي')}
      <div class="pad">
        ${course
          ? `<div class="today"><h2>الأسبوع ${time.week} من ${EXAM_WEEK}</h2><span class="soft">اليوم ${time.day}</span></div>
             <p class="soft">${time.week === EXAM_WEEK ? 'هذا أسبوع الامتحان. راجع ما تبقى ثم ابدأ.' : `الامتحان النهائي يوم ${longDate(opens)}، أو قبل ذلك إذا أنهيت كل المهام.`}</p>`
          : `<h2>أربعة أسابيع وتنتهي بامتحان</h2>
             <p class="soft">كل أسبوع أصعب من الذي قبله، وفي الأسبوع الأخير امتحان نطق في كل ما تعلمته في ${langName()}.</p>
             <button class="btn wide" data-act="begin">ابدأ الدورة اليوم</button>`}
        ${COURSE.map((w, n) => `<section class="${time?.week === n + 1 ? 'current' : ''}">
          <div class="today"><h2>الأسبوع ${n + 1}: ${w.name}</h2><span class="count ${tasks[n].done === tasks[n].all ? 'done' : ''}" aria-label="أنهيت ${tasks[n].done} من ${tasks[n].all}">${tasks[n].done}/${tasks[n].all}</span></div>
          <p class="soft">الجملة تُحسب من ${w.pass}%، والكلام الحر من ${Core.wordGoal(w.words, state.lang)} كلمة${w.hidden ? '، والنص مخفي' : ''}.</p>
          <ul class="rows">${inWeek(w, 'topics', TOPICS).map(topicRow).join('')}${inWeek(w, 'talks', TALKS).map(talkRow).join('')}${inWeek(w, 'prompts', PROMPTS).map(promptRow).join('')}</ul></section>`).join('')}
        <section class="${time?.week === EXAM_WEEK ? 'current' : ''}"><h2>الأسبوع ${EXAM_WEEK}: الامتحان النهائي</h2>
          <p class="soft">17 سؤالًا بصوتك، حوالي 10 دقائق: جمل من الذاكرة، واستماع، وردود، وكلام حر. لكل سؤال إجابة واحدة، والنجاح من ${Core.EXAM_PASS}%.</p>
          ${last ? `<div class="set"><span>آخر نتيجة</span><b>${last.total}% ${last.passed ? 'ناجح' : 'لم تنجح بعد'}</b></div>
            <div class="set"><span>أفضل نتيجة</span><b>${Math.max(...course.exams.map((e) => e.total))}%</b></div>` : ''}
          ${open ? `<button class="btn wide" data-act="exam">${last ? 'أعد الامتحان بأسئلة جديدة' : 'ابدأ الامتحان'}</button>` : ''}
        </section>
      </div>`;
    },
    lines() {
      const n = upNext(), line = n.topic.lines[n.i], said = today().said;
      const run = Core.streak(state.days, new Date());
      return `
        <header class="bubble">
          <div class="bar"><span class="brand">SpeakUp</span>${langSwitch()}</div>
          <p class="big f" lang="${state.lang}">${esc(txt(line))}</p>
          <p>${esc(line[0])}</p>
          <div class="actions">
            <button class="btn lit" data-act="topic" data-v="${n.topic.id}" data-i="${n.i}">${I.mic} انطق الجملة</button>
            <button class="btn line" data-act="say" data-v="${esc(txt(line))}">${I.play} استمع</button>
          </div>
        </header>
        <div class="pad">
          <div class="today"><h2>اليوم: ${said} من ${state.goal}</h2>
            <span class="soft">${run ? `${plural(run, 'يوم واحد', 'يومان', 'أيام', 'يومًا')} على التوالي` : 'ابدأ أول يوم لك'}</span></div>
          <div class="steps" aria-hidden="true">${Array.from({ length: +state.goal }, (_, i) => `<i class="${i < said ? 'on' : ''}"></i>`).join('')}</div>
          <h2>المواقف</h2>
          <ul class="rows">${TOPICS.map(topicRow).join('')}</ul>
        </div>`;
    },
    talks: () => `${topBar('المحادثات')}
      <div class="pad"><p class="soft">اسمع الطرف الآخر، ثم رد بصوتك. ردّك يغيّر مسار المحادثة.</p>
        <ul class="rows">${TALKS.map(talkRow).join('')}</ul></div>`,
    free: () => `${topBar('كلام حر')}
      <div class="pad"><p class="soft">اختر سؤالًا وتحدث بحرية. سترى كلامك مكتوبًا مع عدد كلماتك وسرعتك.</p>
        <ul class="rows">${PROMPTS.map(promptRow).join('')}</ul></div>`,
    me() {
      const now = new Date();
      const week = Array.from({ length: 7 }, (_, i) => Core.addDays(now, i - 6));
      const counts = week.map((d) => state.days[Core.dayKey(d)]?.said || 0);
      const max = Math.max(...counts, 1);
      const weak = weakLines().length;
      const minutes = Math.round(Object.values(state.days).reduce((a, d) => a + d.seconds, 0) / 60);
      const run = Core.streak(state.days, now);
      const opt = (name, cur, list) => `<select data-set="${name}" aria-label="${name}">${list.map(([v, l]) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
      return `${topBar('تقدمي')}
      <div class="pad">
        <h2>جمل نطقتها هذا الأسبوع</h2>
        <ul class="week">${week.map((d, i) => `<li class="${i === 6 ? 'now' : ''}"><span>${counts[i] || ''}</span><i style="height:${(counts[i] / max) * 110}px"></i><span>${d.toLocaleDateString('ar-EG', { weekday: 'short' })}</span></li>`).join('')}</ul>
        <div class="set"><span>أيام متتالية</span><b>${run}</b></div>
        <div class="set"><span>دقائق كلام حر</span><b>${minutes}</b></div>
        <div class="set"><span>جمل ${langName()} التي أتقنتها</span><b dir="ltr">${TOPICS.reduce((a, t) => a + mastered(t), 0)}/${TOPICS.reduce((a, t) => a + t.lines.length, 0)}</b></div>
        ${weak ? `<button class="btn" data-act="review" style="width:100%;margin-top:12px">راجع ${plural(weak, 'جملة واحدة', 'جملتين', 'جمل', 'جملة')} تحتاج تدريبًا</button>` : ''}
        <section><h2>الإعدادات</h2>
          <label class="set"><span>لهجة ${langName()}</span>${opt('accent', state.accent[state.lang], LANGUAGES[state.lang].accents)}</label>
          <label class="set"><span>سرعة الصوت</span>${opt('rate', state.rate, [[0.7, 'بطيئة'], [0.9, 'هادئة'], [1, 'عادية']])}</label>
          <label class="set"><span>الهدف اليومي</span>${opt('goal', state.goal, [5, 10, 20, 30].map((n) => [n, plural(n, '', '', 'جمل', 'جملة')]))}</label>
          <label class="set"><span>تحدث من الذاكرة<br><span class="soft">إخفاء النص وإظهار المعنى العربي فقط</span></span><input type="checkbox" data-set="memory" ${state.memory ? 'checked' : ''}></label>
          <button class="set" data-act="voices" style="width:100%"><span>أصوات الهاتف</span>${I.next}</button>
        </section>
      </div>`;
    },
  };
  function weakLines() {
    return TOPICS.flatMap((topic) => topic.lines.map((_, i) => ({ topic, i })))
      .filter(({ topic, i }) => state.scores[key(topic, i)] < passOf(topic));
  }
  function render(keepScroll) {
    document.body.dataset.lang = state.lang;
    $('#screen').innerHTML = SCREENS[tab]() + '<div class="zz"><img src="zerozoom.png" alt="ZeroZoom" width="400" height="88"></div>';
    if (!keepScroll) $('#screen').scrollTop = 0;
    $('#tabs').innerHTML = Object.entries(TABS).map(([id, name]) =>
      `<button data-act="tab" data-v="${id}" ${tab === id ? 'aria-current="page"' : ''}>${I[id]}<span>${name}</span></button>`).join('');
  }

  // ---- Overlays. `view` is the open one; async work checks it is still open before touching the page. ----
  let view = null;
  function open(v) {
    hush();
    view = v;
    const o = $('#overlay');
    o.className = v.light ? 'light' : '';
    o.hidden = false;
    v.draw();
    v.start?.();
  }
  function close() {
    view?.leave?.();
    view = null;
    hush();
    $('#overlay').hidden = true;
    $('#notice').hidden = true;
    render(true);
  }
  const head = (title) => `<div class="bar"><span>${title}</span><button class="icon" data-act="close" aria-label="إغلاق">${I.close}</button></div>`;
  const mic = (phase) => `<button class="mic ${phase === 'listening' ? 'on' : ''}" data-act="mic" ${phase === 'checking' ? 'disabled' : ''}
    aria-label="${phase === 'listening' ? 'إنهاء التسجيل' : 'ابدأ التحدث'}">${phase === 'listening' ? I.stop : I.mic}</button>`;

  /** Runs one turn at the microphone for a view. Returns the recognizer's guesses, or null. */
  async function turn(v, partial) {
    if (v.phase === 'listening') {
      v.phase = 'checking';
      v.draw();
      Speech.stopListening().catch(() => {});
      return null;
    }
    if (v.phase !== 'idle') return null;
    $('#notice').hidden = true;
    v.phase = 'listening';
    v.draw();
    onPartial = (t) => { if (view === v) partial?.(t); };
    try {
      const r = await listen();
      return view === v && !r.cancelled ? r.alternatives : null;
    } catch (e) {
      if (view === v) explain(e);
      return null;
    } finally {
      onPartial = null;
      v.phase = 'idle';
    }
  }

  // ---- Practice a list of sentences ----
  function practice(queue, pos, title) {
    const topic = () => queue[pos].topic;
    const v = { phase: 'idle', result: null, shown: textShown('topics', topic()) };
    const line = () => topic().lines[queue[pos].i];
    const tokenHtml = (tokens) => tokens.map((t) => `<button class="${t.mark || ''}" data-act="word" data-v="${esc(t.text)}">${esc(t.text)}</button>`).join(' ');
    const plain = () => txt(line()).split(' ').map((text) => ({ text }));

    v.draw = () => {
      const r = v.result, hidden = !v.shown && !r;
      const last = pos === queue.length - 1;
      $('#overlay').innerHTML = `
        ${head(`${title}، ${pos + 1} من ${queue.length}`)}
        <div class="mid">
          ${hidden ? `<p class="meaning lead">${esc(line()[0])}</p><div><button class="btn line" data-act="reveal">${I.eye} أظهر الجملة</button></div>`
            : `<p class="sentence f ${txt(line()).length > 34 ? 'long' : ''}" lang="${state.lang}">${tokenHtml(r ? r.tokens : plain())}</p>
               <p class="meaning">${esc(line()[0])}</p>`}
        </div>
        <div class="verdict" aria-live="polite">${r ? `
          <strong>${r.score}% ${r.score >= 95 ? 'نطق ممتاز' : r.score >= passOf(topic()) ? 'أحسنت، كلامك مفهوم' : r.score >= 80 ? `جيد، والمطلوب هنا ${passOf(topic())}%` : r.score >= 50 ? 'قريب، أعد الكلمات التي تحتها خط' : 'استمع ثم أعد المحاولة'}</strong>
          <p>ما سمعه الهاتف: <bdi class="f">${esc(r.heard)}</bdi></p>
          <div style="margin-top:8px"><button class="btn line" data-act="next">${last ? 'إنهاء' : 'الجملة التالية'}</button></div>`
          : `<p>${v.phase === 'listening' ? 'تحدث الآن…' : v.phase === 'checking' ? 'لحظة…' : hidden ? 'اضغط الميكروفون وقل الجملة من ذاكرتك.' : 'اضغط الميكروفون وانطق الجملة. اضغط أي كلمة لتسمعها.'}</p>`}</div>
        <div class="controls">
          <button class="side" data-act="hear">${I.play}<span>استمع</span></button>
          ${mic(v.phase)}
          <button class="side" data-act="slow">${I.slow}<span>ببطء</span></button>
        </div>`;
    };
    v.start = () => { if (v.shown) say(txt(line())); };
    v.acts = {
      word: (b) => v.phase === 'idle' && say(b.dataset.v.replace(/[¿?¡!.,]/g, ''), true),
      hear: () => v.phase === 'idle' && say(txt(line())),
      slow: () => v.phase === 'idle' && say(txt(line()), true),
      reveal: () => { v.shown = true; v.draw(); },
      next: () => {
        if (pos === queue.length - 1) return close();
        pos++;
        v.result = null;
        v.shown = textShown('topics', topic());
        hush();
        v.draw();
        v.start();
      },
      mic: async () => {
        if (v.phase === 'idle') v.result = null;
        const at = pos;
        const heard = await turn(v, (t) => {
          const el = $('.sentence');
          if (el) el.innerHTML = tokenHtml(Core.score(txt(line()), t, state.lang).tokens.map((k) => ({ ...k, mark: k.mark === 'good' ? 'good' : '' })));
        });
        if (heard && at === pos) {
          v.result = Core.bestScore(txt(line()), heard, state.lang);
          state.scores[key(queue[pos].topic, queue[pos].i)] = v.result.score;
          logDay({ said: 1 });
        }
        if (view === v && v.phase === 'idle') v.draw();
      },
    };
    open(v);
  }

  // ---- Conversation ----
  function talkView(talk) {
    const v = { phase: 'idle', light: true, step: 0, log: [], fails: 0, skipped: false, hint: '', shown: textShown('talks', talk) };
    const step = () => talk.steps[v.step];
    v.draw = () => {
      const replies = step().replies;
      $('#overlay').innerHTML = `
        ${head(talk.name)}
        <div class="log">${v.log.map((m) => `<div class="msg ${m.me ? 'me' : 'them'}">
          <p class="f" lang="${state.lang}">${esc(txt(m.line))}</p><p class="ar">${esc(m.line[0])}</p></div>`).join('')}</div>
        ${replies ? `<div class="replies"><div class="bar"><h2>${v.shown ? 'اختر ردًا وانطقه' : 'انطق أحد هذه المعاني'}</h2>
            ${v.shown ? '' : `<button class="soft" data-act="reveal" style="min-height:44px">أظهر النص</button>`}</div>
          <ul>${replies.map((r) => `<li><button data-act="say" data-v="${esc(txt(r.t))}"><span>${v.shown ? `<span class="f">${esc(txt(r.t))}</span>` : ''}<span class="soft">${esc(r.t[0])}</span></span>${I.play}</button></li>`).join('')}</ul></div>
          <p class="hint" aria-live="polite">${v.phase === 'listening' ? 'تحدث الآن…' : v.phase === 'checking' ? 'لحظة…' : v.hint}</p>
          <div class="controls"><button class="side" data-act="again">${I.play}<span>أعد السؤال</span></button>${mic(v.phase)}
            <button class="side" data-act="skip" ${v.fails < 2 ? 'style="visibility:hidden"' : ''}>${I.next}<span>تخطَّ</span></button></div>`
        : `<div class="replies"><h2>${v.skipped ? 'انتهت المحادثة' : 'اكتملت المحادثة'}</h2>
          ${v.skipped ? '<p class="soft">تخطيت ردًا، فأعدها بصوتك كاملة لتُحسب.</p>' : ''}
          <div style="display:flex;gap:12px;margin-top:12px"><button class="btn" data-act="restart">أعد المحادثة</button><button class="btn line" data-act="close">رجوع</button></div></div>`}`;
      const log = $('.log');
      log.scrollTop = log.scrollHeight;
    };
    const theySay = () => {
      v.log.push({ line: step().say });
      if (!step().replies && !v.skipped) { state.talks[`${state.lang}/${talk.id}`] = true; save(); }
      v.draw();
      say(txt(step().say));
    };
    const answer = (reply) => {
      v.log.push({ me: true, line: reply.t });
      v.step = Core.nextStep(talk, v.step, reply);
      v.fails = 0;
      v.hint = '';
      v.shown = textShown('talks', talk);
      theySay();
    };
    v.start = theySay;
    v.acts = {
      say: (b) => v.phase === 'idle' && say(b.dataset.v),
      again: () => v.phase === 'idle' && say(txt(step().say)),
      reveal: () => { v.shown = true; v.draw(); },
      skip: () => {
        if (v.phase !== 'idle') return;
        v.skipped = true;
        answer(step().replies[0]);
      },
      restart: () => talkView(talk),
      mic: async () => {
        const heard = await turn(v, (t) => { const h = $('.hint'); if (h) h.innerHTML = `<bdi class="f">${esc(t)}</bdi>`; });
        if (view !== v || v.phase !== 'idle') return;
        if (heard) {
          logDay({ said: 1 });
          const m = Core.matchReply(step().replies, heard, state.lang, weekOf('talks', talk).reply);
          if (m.accepted) return answer(step().replies[m.index]);
          v.fails++;
          v.hint = `سمع الهاتف: <bdi class="f">${esc(heard[0])}</bdi>. انطق أحد الردود.`;
        }
        v.draw();
      },
    };
    open(v);
  }

  // ---- Free speaking ----
  /** `exam` ({ title, leave, done }) makes it an exam question: no helpers and a single answer. */
  function freeView(prompt, exam) {
    const LIMIT = 180;
    const goal = goalOf(prompt);
    const v = { phase: 'idle', text: '', live: '', from: 0, result: null };
    let timer;
    const clock = () => { const s = Math.floor((Date.now() - v.from) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    v.draw = () => {
      const r = v.result;
      $('#overlay').innerHTML = `
        ${head(exam ? exam.title : 'كلام حر')}
        <div class="mid" style="justify-content:flex-start">
          <p class="sentence long f" lang="${state.lang}">${esc(txt(prompt.q))}</p><p class="meaning">${esc(prompt.q[0])}</p>
          ${r ? `<div class="stats"><div><b>${r.words}</b><span>كلمة</span></div><div><b>${r.unique}</b><span>كلمة مختلفة</span></div>${r.perMinute === null ? '' : `<div><b>${r.perMinute}</b><span>كلمة في الدقيقة</span></div>`}</div>` : ''}
          ${v.phase === 'idle' && !r && !exam ? `<ul class="helpers">${prompt.help.map((h) => `<li><span class="f">${esc(txt(h))}</span>${esc(h[0])}</li>`).join('')}</ul>` : ''}
          <p class="said f" id="said">${esc(`${v.text} ${v.live}`.trim())}</p>
        </div>
        <p class="hint" id="clock" aria-live="off">${v.phase === 'listening' ? clock() : v.phase === 'checking' ? 'لحظة…' : r ? (exam ? 'سُجّلت إجابتك.' : r.words >= goal ? `وصلت إلى هدف ${goal} كلمة. اضغط الميكروفون لتجرب مرة أخرى.` : `الهدف ${goal} كلمة. جرّب مرة أخرى وأضف تفاصيل أو مثالًا.`)
          : `تحدث ${goal} كلمة على الأقل${exam ? '، ولا تكرر نفس الكلام.' : '. ابدأ بإحدى هذه العبارات أو بكلامك أنت.'}`}</p>
        ${exam && r ? '<button class="btn lit wide" data-act="done">أظهر النتيجة</button>' : ''}
        <div class="controls"><button class="side" data-act="hear">${I.play}<span>اسمع السؤال</span></button>${mic(exam && r ? 'checking' : v.phase)}${exam && !r ? `<button class="side" data-act="skip">${I.next}<span>لا أعرف</span></button>` : '<span class="side"></span>'}</div>`;
    };
    const stop = () => {
      if (v.phase !== 'listening') return;
      v.phase = 'checking';
      v.to = Date.now();
      clearInterval(timer);
      Speech.stopListening().catch(() => {});
      if (view === v) v.draw();
    };
    v.leave = () => { clearInterval(timer); v.phase = 'closed'; };
    v.start = () => say(txt(prompt.q));
    v.acts = {
      ...(exam && { close: exam.leave, done: () => exam.done(v.result, v.text), skip: () => v.phase === 'idle' && exam.done(null, '') }),
      hear: () => v.phase === 'idle' && say(txt(prompt.q)),
      mic: async () => {
        if (v.phase === 'listening') return stop();
        if (v.phase !== 'idle' || (exam && v.result)) return;
        Object.assign(v, { phase: 'listening', text: '', live: '', result: null, from: Date.now(), to: 0 });
        $('#notice').hidden = true;
        v.draw();
        timer = setInterval(() => {
          if (Date.now() - v.from > LIMIT * 1000) return stop();
          const c = $('#clock');
          if (c) c.textContent = clock();
        }, 500);
        onPartial = (t) => { v.live = t; const s = $('#said'); if (s && view === v) { s.textContent = `${v.text} ${t}`; s.scrollIntoView({ block: 'end' }); } };
        // The recognizer stops at each pause, so keep reopening it until the learner is done.
        let silent = 0;
        while (v.phase === 'listening') {
          try {
            const r = await listen();
            if (r.cancelled) break;
            v.text = `${v.text} ${r.alternatives[0]}`.trim();
            silent = 0;
          } catch (e) {
            if (e.code !== 'NO_SPEECH') { if (view === v) explain(e); break; }
            if (++silent === 2) break;
          }
          v.live = '';
        }
        clearInterval(timer);
        if (view !== v) return;
        onPartial = null;
        v.phase = 'idle';
        const seconds = Math.round(((v.to || Date.now()) - v.from) / 1000);
        v.text = `${v.text} ${v.live}`.trim();
        v.live = '';
        if (v.text) {
          v.result = Core.speechStats(v.text, seconds);
          const id = `${state.lang}/${prompt.id}`;
          state.prompts[id] = Math.max(state.prompts[id] || 0, v.result.words);
          logDay({ seconds });
        } else if ($('#notice').hidden) explain({ code: 'NO_SPEECH' });
        v.draw();
      },
    };
    open(v);
  }

  // ---- Final exam ----
  function examView() {
    const items = Core.buildExam(window.Content);
    const answers = [];
    const leave = () => notice('إذا خرجت الآن فلن تُحسب النتيجة.', 'خروج', close);
    const title = () => `الامتحان، ${answers.length + 1} من ${items.length}`;
    const next = (score, heard) => {
      answers.push({ ...items[answers.length], score, heard });
      if (answers.length === items.length) examResult(answers);
      else ask();
    };
    function ask() {
      const q = items[answers.length];
      if (q.part === 'free')
        return freeView(q.prompt, { title: title(), leave, done: (stats, text) => next(stats ? Core.freeScore(stats, q.words, state.lang) : 0, text) });

      const line = q.topic ? q.topic.lines[q.i] : q.step.say;
      // plays: how many times it can still be heard. If the phone cannot play it, the text is shown instead.
      const v = { phase: 'idle', plays: q.part === 'recall' ? 0 : 2, unheard: false };
      const play = async () => {
        if (v.phase !== 'idle' || !v.plays) return;
        v.plays--;
        v.draw();
        if (!(await say(txt(line))) && view === v) { v.unheard = true; v.draw(); }
      };
      v.draw = () => {
        const task = { recall: 'قل هذه الجملة', listen: 'اسمع الجملة ثم أعدها كما هي', reply: `${q.talk?.name}: اسمع ${q.talk?.who} ثم رد بأحد هذه المعاني` }[q.part];
        $('#overlay').innerHTML = `
          ${head(title())}
          <div class="mid">
            <p>${task}</p>
            ${q.part === 'recall' ? `<p class="meaning lead">${esc(line[0])}</p>` : ''}
            ${v.unheard ? `<p class="sentence long f" lang="${state.lang}">${esc(txt(line))}</p>` : ''}
            ${q.part === 'reply' ? `<ul class="choices">${q.step.replies.map((r) => `<li>${esc(r.t[0])}</li>`).join('')}</ul>` : ''}
          </div>
          <p class="hint live" aria-live="polite">${v.phase === 'listening' ? 'تحدث الآن…' : v.phase === 'checking' ? 'لحظة…' : 'لك إجابة واحدة. اضغط الميكروفون عندما تكون جاهزًا.'}</p>
          <div class="controls">
            ${q.part === 'recall' ? '<span class="side"></span>' : `<button class="side" data-act="hear" ${v.plays ? '' : 'disabled'}>${I.play}<span>${v.plays ? 'اسمع مجددًا' : 'انتهى الاستماع'}</span></button>`}
            ${mic(v.phase)}
            <button class="side" data-act="skip">${I.next}<span>لا أعرف</span></button>
          </div>`;
      };
      v.start = play;
      v.acts = {
        close: leave,
        hear: play,
        skip: () => v.phase === 'idle' && next(0, ''),
        mic: async () => {
          const heard = await turn(v, (t) => { const h = $('.hint'); if (h) h.innerHTML = `<bdi class="f">${esc(t)}</bdi>`; });
          if (view !== v || v.phase !== 'idle') return;
          // Silence or a lost connection is not an answer, so the question stays.
          if (!heard) return v.draw();
          logDay({ said: 1 });
          if (q.topic) {
            const r = Core.bestScore(txt(line), heard, state.lang);
            return next(r.score, r.heard);
          }
          const m = Core.matchReply(q.step.replies, heard, state.lang);
          next(m.accepted ? m.score : 0, m.heard);
        },
      };
      open(v);
    }
    ask();
  }

  function examResult(answers) {
    const result = Core.gradeExam(answers);
    state.courses[state.lang].exams.push({ day: Core.dayKey(new Date()), ...result });
    // Exam answers count as practice, so missed sentences join the review list.
    for (const a of answers) if (a.topic) state.scores[key(a.topic, a.i)] = a.score;
    save();
    const missed = answers.filter((a) => a.topic && a.score < passOf(a.topic));
    const v = { phase: 'idle' };
    v.draw = () => {
      $('#overlay').innerHTML = `
        ${head('نتيجة الامتحان')}
        <div class="log">
          <div><p class="total">${result.total}%</p><h1>${result.passed ? 'مبروك، نجحت!' : `لم تنجح بعد، والنجاح من ${Core.EXAM_PASS}%`}</h1></div>
          <div>${Object.entries(result.parts).map(([p, s]) => `<div class="set"><span>${PART_NAMES[p]}</span><b>${s}%</b></div>`).join('')}</div>
          ${missed.length ? `<h2>جمل تحتاج تدريبًا</h2><ul class="rows">${missed.map((a) => `<li><button data-act="say" data-v="${esc(txt(a.topic.lines[a.i]))}"><span>
            <b class="f">${esc(txt(a.topic.lines[a.i]))}</b><span class="soft">${a.heard ? `ما سمعه الهاتف: <bdi class="f inline">${esc(a.heard)}</bdi>` : 'لم تُجب'}</span></span>
            <span class="count">${a.score}%</span></button></li>`).join('')}</ul>` : ''}
        </div>
        <div class="foot">${missed.length ? '<button class="btn" data-act="drill">تدرب على أخطائك</button>' : ''}<button class="btn line" data-act="close">رجوع</button></div>`;
    };
    v.light = true;
    v.acts = { drill: () => practice(missed, 0, 'أخطاء الامتحان') };
    open(v);
  }

  // ---- Input ----
  const actions = {
    tab: (b) => { hush(); tab = b.dataset.v; render(); },
    begin: () => { state.courses[state.lang] = { start: Core.dayKey(new Date()), exams: [] }; save(); render(); },
    exam: examView,
    say: (b) => say(b.dataset.v),
    topic: (b) => {
      const topic = TOPICS.find((t) => t.id === b.dataset.v);
      const first = topic.lines.findIndex((_, i) => !isMastered(topic, i));
      practice(topic.lines.map((_, i) => ({ topic, i })), b.dataset.i ? +b.dataset.i : Math.max(first, 0), topic.name);
    },
    review: () => practice(weakLines(), 0, 'مراجعة'),
    talk: (b) => talkView(TALKS.find((t) => t.id === b.dataset.v)),
    prompt: (b) => freeView(PROMPTS.find((p) => p.id === b.dataset.v)),
    voices: () => Speech.openVoiceSettings().catch(() => notice('افتح إعدادات الهاتف وابحث عن: تحويل النص إلى كلام.')),
    close,
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = view?.acts[b.dataset.act] || actions[b.dataset.act];
    act?.(b);
  });
  document.addEventListener('change', (e) => {
    const name = e.target.dataset.set;
    if (!name) return;
    if (name === 'memory') state.memory = e.target.checked;
    else if (name === 'lang') { hush(); state.lang = e.target.value; }
    else if (name === 'accent') state.accent[state.lang] = e.target.value;
    else state[name] = Number(e.target.value);
    save();
    render(true);
  });
  if (native) {
    const App = window.Capacitor.registerPlugin('App');
    App.addListener('backButton', () => {
      if (view) (view.acts.close || close)();
      else if (tab !== 'lines') { tab = 'lines'; render(); }
      else App.exitApp();
    });
  }

  render();
})();
