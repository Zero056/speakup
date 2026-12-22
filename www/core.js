/* Pure logic: comparing speech with a target sentence, conversations, dates. No DOM here. */
(function (root) {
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
  };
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
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/\b(\d{1,2}):00\b/g, '$1').replace(/\b\d+\b/g, (d) => NUMBERS[lang][+d] || d);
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
  function matchReply(replies, alternatives, lang) {
    const col = lang === 'en' ? 1 : 2;
    let best = null;
    replies.forEach((r, index) => {
      const s = bestScore(r.t[col], alternatives, lang);
      if (!best || s.score > best.score) best = { index, ...s };
    });
    return { ...best, accepted: best.score >= REPLY_PASS };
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

  function speechStats(text, seconds) {
    const list = text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];
    return {
      words: list.length,
      unique: new Set(list).size,
      perMinute: seconds >= 5 ? Math.round((list.length * 60) / seconds) : null,
    };
  }

  const api = { words, similarity, score, bestScore, matchReply, nextStep, dayKey, addDays, streak, speechStats, REPLY_PASS };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Core = api;
})(this);
