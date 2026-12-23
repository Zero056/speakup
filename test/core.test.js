const test = require('node:test');
const assert = require('node:assert');
const C = require('../www/core.js');
const Content = require('../www/content.js');
const { TOPICS, TALKS, PROMPTS, COURSE } = Content;

const marks = (r) => r.tokens.map((t) => t.mark).join(' ');

test('perfect speech scores 100 despite case, punctuation and accents', () => {
  assert.equal(C.score('Hi, nice to meet you.', 'hi nice to meet you', 'en').score, 100);
  assert.equal(C.score('¿Cómo te llamas?', 'como te llamas', 'es').score, 100);
});

test('contractions, digits and spelling variants count as correct', () => {
  assert.equal(C.score('I am from Egypt.', "I'm from Egypt", 'en').score, 100);
  assert.equal(C.score('I do not feel well.', "I don't feel well", 'en').score, 100);
  assert.equal(C.score('I cannot sleep well.', "I can't sleep well", 'en').score, 100);
  assert.equal(C.score('I usually wake up at seven.', 'I usually wake up at 7:00', 'en').score, 100);
  assert.equal(C.score('What is the wifi password?', "what's the Wi-Fi password", 'en').score, 100);
  assert.equal(C.score('Tengo cinco años de experiencia.', 'tengo 5 años de experiencia', 'es').score, 100);
});

test('marks the exact word that was missed or close', () => {
  assert.equal(marks(C.score('A table for two, please.', 'a cable for two', 'en')), 'good near good good miss');
});

test('silence or unrelated speech scores 0; extra words cost points', () => {
  assert.equal(C.score('How much is this?', '', 'en').score, 0);
  assert.ok(C.score('Small, please.', 'zebra', 'en').score === 0);
  const s = C.score('Small, please.', 'well I think I want a small coffee please', 'en').score;
  assert.ok(s < 60, String(s));
});

test('best alternative wins and replies are matched', () => {
  assert.equal(C.bestScore('Solo estoy mirando, gracias.', ['solo mirando', 'solo estoy mirando gracias'], 'es').score, 100);
  const step = TALKS[0].steps[0];
  const m = C.matchReply(step.replies, ['what do you recommend'], 'en');
  assert.equal(m.index, 2);
  assert.ok(m.accepted);
  assert.ok(!C.matchReply(step.replies, ['blue elephants'], 'en').accepted);
});

test('streak survives an unfinished today and stops at a gap', () => {
  const now = new Date(2026, 2, 2, 9);
  const days = { '2026-03-01': {}, '2026-02-28': {}, '2026-02-26': {} };
  assert.equal(C.streak(days, now), 2);
  assert.equal(C.streak({ ...days, '2026-03-02': {} }, now), 3);
  assert.equal(C.streak({}, now), 0);
});

test('speech stats', () => {
  assert.deepEqual(C.speechStats('Yo hablo español y hablo árabe', 30), { words: 6, unique: 5, perMinute: 12 });
  assert.equal(C.speechStats('İyi günler İstanbul', 30).words, 3);
  assert.equal(C.speechStats('hi', 2).perMinute, null);
});

test('Dutch short forms, accents and digits count as correct', () => {
  assert.equal(C.score('Ik heb één koffer.', 'ik heb 1 koffer', 'nl').score, 100);
  assert.equal(C.score('Het is ver.', "'t is ver", 'nl').score, 100);
  assert.equal(C.score('Ik word om zeven uur wakker.', 'ik word om 7.00 uur wakker', 'nl').score, 100);
});

test('Turkish letters, capitals, suffixes and digits count as correct', () => {
  assert.deepEqual(C.words('IŞIK İyi ılık ığdır', 'tr'), ['isik', 'iyi', 'ilik', 'igdir']);
  assert.equal(C.score('Genellikle saat yedide uyanırım.', "Genellikle saat 7'de uyanırım", 'tr').score, 100);
  assert.equal(C.score('Beş yıllık deneyimim var.', '5 yıllık deneyimim var', 'tr').score, 100);
  assert.equal(C.score('Wi-Fi şifresi nedir?', 'wifi şifresi nedir', 'tr').score, 100);
});

test('every line is in all languages and scores 100 against itself', () => {
  const all = [
    ...TOPICS.flatMap((t) => t.lines),
    ...TALKS.flatMap((t) => t.steps.flatMap((s) => [s.say, ...(s.replies || []).map((r) => r.t)])),
    ...PROMPTS.flatMap((p) => [p.q, ...p.help]),
  ];
  for (const l of all) {
    assert.equal(l.length, C.LANGS.length + 1, l[1]);
    assert.match(l[0], /[\u0600-\u06ff]/);
    for (const lang of C.LANGS) {
      const text = l[C.column(lang)];
      assert.ok(text.trim(), l[1]);
      assert.equal(C.score(text, text, lang).score, 100, text);
    }
  }
});

test('replies in one step are told apart in every language', () => {
  for (const t of TALKS) for (const s of t.steps) (s.replies || []).forEach((r, i) => {
    for (const lang of C.LANGS) assert.equal(C.matchReply(s.replies, [r.t[C.column(lang)]], lang).index, i, r.t[C.column(lang)]);
  });
});

test('every conversation path reaches an end and every step is reachable', () => {
  for (const talk of TALKS) {
    const seen = new Set();
    const walk = (i, path) => {
      assert.ok(talk.steps[i], `${talk.id}: broken link after ${path}`);
      assert.ok(path.length < 20, `${talk.id}: loop`);
      seen.add(i);
      for (const r of talk.steps[i].replies || []) walk(C.nextStep(talk, i, r), [...path, i]);
    };
    walk(0, []);
    assert.equal(seen.size, talk.steps.length, talk.id);
    assert.ok(!talk.steps.at(-1).replies);
  }
});

test('the course uses every topic, conversation and question once and gets harder', () => {
  for (const [kind, all] of [['topics', TOPICS], ['talks', TALKS], ['prompts', PROMPTS]])
    assert.deepEqual(COURSE.flatMap((w) => w[kind]).sort(), all.map((x) => x.id).sort(), kind);
  for (let w = 1; w < COURSE.length; w++)
    for (const k of ['pass', 'reply', 'words']) assert.ok(COURSE[w][k] > COURSE[w - 1][k], k);
});

test('course weeks follow the calendar and stop at the last one', () => {
  const at = (y, m, d) => C.courseTime('2026-12-22', new Date(y, m - 1, d, 23), 4);
  assert.deepEqual(at(2026, 12, 22), { day: 1, week: 1 });
  assert.deepEqual(at(2026, 12, 28), { day: 7, week: 1 });
  assert.deepEqual(at(2026, 12, 29), { day: 8, week: 2 });
  assert.deepEqual(at(2027, 1, 12), { day: 22, week: 4 });
  assert.equal(at(2027, 6, 1).week, 4);
  assert.equal(at(2026, 12, 1).day, 1); // the phone's clock was moved back
});

test('an exam covers all weeks, never repeats a question and differs each time', () => {
  for (let n = 0; n < 50; n++) {
    const exam = C.buildExam(Content);
    const count = (part) => exam.filter((q) => q.part === part).length;
    assert.deepEqual(['recall', 'listen', 'reply', 'free'].map(count), [8, 4, 4, 1]);
    const lines = exam.filter((q) => q.topic).map((q) => `${q.topic.id}/${q.i}`);
    assert.equal(new Set(lines).size, 12);
    for (const w of COURSE) assert.ok(exam.some((q) => q.topic && w.topics.includes(q.topic.id)));
  }
  assert.notDeepEqual(C.buildExam(Content, () => 0), C.buildExam(Content, () => 0.99));
});

test('exam grading weighs the parts and needs 75 to pass', () => {
  const all = (recall, listen, reply, free) => C.gradeExam(Object.entries({ recall, listen, reply, free }).map(([part, score]) => ({ part, score })));
  assert.deepEqual(all(100, 100, 100, 100), { total: 100, parts: { recall: 100, listen: 100, reply: 100, free: 100 }, passed: true });
  assert.equal(all(100, 100, 75, 0).passed, true);
  assert.equal(all(100, 100, 70, 0).passed, false);
  assert.equal(C.gradeExam([]).total, 0);
});

test('free answers need length and variety', () => {
  assert.equal(C.freeScore({ words: 50, unique: 30 }, 50, 'en'), 100);
  assert.equal(C.freeScore({ words: 25, unique: 25 }, 50, 'en'), 50);
  assert.ok(C.freeScore({ words: 80, unique: 4 }, 50, 'en') < 20);
  assert.equal(C.freeScore({ words: 38, unique: 30 }, 50, 'tr'), 100);
});
