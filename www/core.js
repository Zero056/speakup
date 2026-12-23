/* Pure logic: comparing speech with a target sentence, conversations, dates. No DOM here. */
(function (root) {
  /** Languages in the order of the columns in content.js, after the Arabic one. */
  const LANGS = ['en', 'es', 'nl', 'tr'];
  const column = (lang) => LANGS.indexOf(lang) + 1;

  const CONTRACTIONS = {
    "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
    "we're": 'we are', "they're": 'they are', "that's": 'that is', "what's": 'what is',
    "where's": 'where is', "who's": 'who is', "how's": 'how is', "there's": 'there is', "here's": 'here is',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
    "i'd": 'i would', "you'd": 'you would', "we'd": 'we would',
    "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "it'll": 'it will', "that'll": 'that will',
    "can't": 'can not', "won't": 'will not', "n't": ' not',
    cannot: 'can not', wanna: 'want to', gonna: 'going to',
  };
  const NUMBERS = {
    en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    es: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'],
    nl: ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien'],
    // Without Turkish letters, because digits are replaced after those are simplified.
    tr: ['sifir', 'bir', 'iki', 'uc', 'dort', 'bes', 'alti', 'yedi', 'sekiz', 'dokuz', 'on'],
  };
  // Spoken Dutch short forms that recognizers write either way.
  const DUTCH = { "'t": 'het', "'n": 'een', "'k": 'ik', "m'n": 'mijn', "z'n": 'zijn', "d'r": 'haar', "zo'n": 'zo een' };
  // Different spellings of the same sound or word, so a correct speaker is not marked wrong.
  const SAME = { 'wi fi': 'wifi', 'wi-fi': 'wifi', 'colour': 'color', 'favourite': 'favorite', 'centre': 'center', 'okay': 'ok' };

  function words(text, lang) {
    let s = String(text).toLowerCase().replace(/[’‘`]/g, "'");
    for (const k in SAME) s = s.split(k).join(SAME[k]);
    if (lang === 'en') {
      s = s.replace(/[a-z']+/g, (w) => {
        if (CONTRACTIONS[w]) return CONTRACTIONS[w];
        return w.endsWith("n't") ? w.slice(0, -3) + ' not' : w;
      });
    }
    if (lang === 'nl') s = s.replace(/[a-z']+/g, (w) => DUTCH[w] || w);
    // The Turkish dotless i is a letter of its own, not an accent, so it needs its own rule.
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0131/g, 'i');
    s = s.replace(/\b(\d{1,2})[:.]00\b/g, '$1').replace(/\b\d+\b/g, (d) => NUMBERS[lang][+d] || d);
    return s.replace(/'/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  }

  function similarity(a, b) {
    if (a === b) return 1;
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diag = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const up = row[j];
        row[j] = Math.min(up + 1, row[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
        diag = up;
      }
    }
    return 1 - row[b.length] / Math.max(a.length, b.length);
  }

  // Exact counts 1, a close sound counts half, anything else nothing.
  function credit(a, b) {
    const s = similarity(a, b);
    return s === 1 ? 1 : s >= 0.6 ? 0.5 : 0;
  }

  /** Best in-order match of heard words to target words: credit for each target word, and extra words said. */
  function align(target, heard) {
    const n = target.length, m = heard.length;
    const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++)
      for (let j = 1; j <= m; j++)
        t[i][j] = Math.max(t[i - 1][j], t[i][j - 1], t[i - 1][j - 1] + credit(target[i - 1], heard[j - 1]));
    const marks = new Array(n).fill(0);
    let used = 0;
    for (let i = n, j = m; i > 0 && j > 0; ) {
      const c = credit(target[i - 1], heard[j - 1]);
      if (c && t[i][j] === t[i - 1][j - 1] + c) { marks[i - 1] = c; used++; i--; j--; }
      else if (t[i][j] === t[i - 1][j]) i--;
      else j--;
    }
    return { marks, extra: m - used };
  }

  /**
   * Scores one transcript against a sentence. `tokens` are the words as displayed,
   * each marked 'good', 'near' or 'miss'.
   */
  function score(sentence, transcript, lang) {
    const tokens = [], target = [];
    for (const text of sentence.split(/\s+/).filter(Boolean)) {
      const parts = words(text, lang);
      tokens.push({ text, from: target.length, count: parts.length });
      target.push(...parts);
    }
    const { marks, extra } = align(target, words(transcript, lang));
    const total = marks.reduce((a, b) => a + b, 0);
    // Extra words cost a little, so reading out a whole paragraph is not a perfect answer.
    const value = target.length ? total / (target.length + Math.max(0, extra - 1) * 0.5) : 0;
    return {
      score: Math.round(value * 100),
      heard: transcript,
      tokens: tokens.map(({ text, from, count }) => {
        const m = marks.slice(from, from + count);
        const avg = count ? m.reduce((a, b) => a + b, 0) / count : 1;
        return { text, mark: avg === 1 ? 'good' : avg > 0 ? 'near' : 'miss' };
      }),
    };
  }

  /** The recognizer offers a few guesses; keep the one closest to the sentence. */
  function bestScore(sentence, alternatives, lang) {
    return alternatives.map((a) => score(sentence, a, lang)).reduce((a, b) => (b.score > a.score ? b : a));
  }

  const REPLY_PASS = 55;

  /** Which suggested reply did the learner say? */
  function matchReply(replies, alternatives, lang, pass = REPLY_PASS) {
    const col = column(lang);
    let best = null;
    replies.forEach((r, index) => {
      const s = bestScore(r.t[col], alternatives, lang);
      if (!best || s.score > best.score) best = { index, ...s };
    });
    return { ...best, accepted: best.score >= pass };
  }

  function nextStep(talk, stepIndex, reply) {
    return reply.to ? talk.steps.findIndex((s) => s.id === reply.to) : stepIndex + 1;
  }

  function dayKey(date) {
    const p = (x) => String(x).padStart(2, '0');
    return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
  }
  function addDays(date, n) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
  }

  /** Days in a row with any speaking. Today not being done yet does not break it. */
  function streak(days, today) {
    let d = days[dayKey(today)] ? today : addDays(today, -1);
    let n = 0;
    while (days[dayKey(d)]) { n++; d = addDays(d, -1); }
    return n;
  }

  // ---- Course and exam ----

  const EXAM_PASS = 75;
  /** How much each part of the exam counts. */
  const EXAM_PARTS = { recall: 0.4, listen: 0.2, reply: 0.2, free: 0.2 };

  /** Turkish says in one word what the others need several for, so its word goals are lower. */
  const wordGoal = (words, lang) => (lang === 'tr' ? Math.round(words * 0.75) : words);

  /** Day and week of a course that began on `start` ('2026-12-22'). It stays in the last week afterwards. */
  function courseTime(start, today, weeks) {
    const [y, m, d] = start.split('-').map(Number);
    const noon = addDays(today, 0);
    const day = Math.max(1, Math.round((noon - new Date(y, m - 1, d, 12)) / 864e5) + 1);
    return { day, week: Math.min(weeks, Math.ceil(day / 7)) };
  }

  function pick(list, n, random) {
    const rest = [...list];
    return Array.from({ length: Math.min(n, rest.length) }, () => rest.splice(Math.floor(random() * rest.length), 1)[0]);
  }

  /**
   * A new exam: sentences from memory, sentences by ear, conversation replies and one free answer.
   * It covers every week, with half of each part taken from the hardest one.
   */
  function buildExam({ TOPICS, TALKS, PROMPTS, COURSE }, random = Math.random) {
    const recall = [], listen = [], reply = [];
    COURSE.forEach((week, w) => {
      const hardest = w === COURSE.length - 1;
      const lines = TOPICS.filter((t) => week.topics.includes(t.id)).flatMap((topic) => topic.lines.map((_, i) => ({ topic, i })));
      const chosen = pick(lines, hardest ? 6 : 3, random);
      const spoken = hardest ? 4 : 2;
      recall.push(...chosen.slice(0, spoken).map((q) => ({ part: 'recall', ...q })));
      listen.push(...chosen.slice(spoken).map((q) => ({ part: 'listen', ...q })));
      const steps = TALKS.filter((t) => week.talks.includes(t.id)).flatMap((talk) => talk.steps.filter((s) => s.replies).map((step) => ({ talk, step })));
      reply.push(...pick(steps, hardest ? 2 : 1, random).map((q) => ({ part: 'reply', ...q })));
    });
    const last = COURSE.at(-1);
    const [prompt] = pick(PROMPTS.filter((p) => last.prompts.includes(p.id)), 1, random);
    return [...recall, ...listen, ...reply, { part: 'free', prompt, words: last.words }];
  }

  /** A free answer is graded on length and on variety, so repeating one phrase does not pass. */
  function freeScore(stats, words, lang) {
    const goal = wordGoal(words, lang);
    return Math.round(100 * Math.min(1, stats.words / goal, stats.unique / (goal * 0.55)));
  }

  /** `answers` are { part, score }. */
  function gradeExam(answers) {
    const parts = {};
    let total = 0;
    for (const part in EXAM_PARTS) {
      const list = answers.filter((a) => a.part === part);
      const avg = list.length ? list.reduce((sum, a) => sum + a.score, 0) / list.length : 0;
      parts[part] = Math.round(avg);
      total += avg * EXAM_PARTS[part];
    }
    total = Math.round(total);
    return { total, parts, passed: total >= EXAM_PASS };
  }

  function speechStats(text, seconds) {
    const list = text.toLowerCase().match(/[\p{L}\p{M}\p{N}'’]+/gu) || [];
    return {
      words: list.length,
      unique: new Set(list).size,
      perMinute: seconds >= 5 ? Math.round((list.length * 60) / seconds) : null,
    };
  }

  const api = {
    LANGS, column, EXAM_PASS, wordGoal, courseTime, buildExam, freeScore, gradeExam,
    words, similarity, score, bestScore, matchReply, nextStep, dayKey, addDays, streak, speechStats, REPLY_PASS,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Core = api;
})(this);
