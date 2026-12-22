const test = require('node:test');
const assert = require('node:assert');
const C = require('../www/core.js');
const { TOPICS, TALKS, PROMPTS } = require('../www/content.js');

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
  assert.equal(C.speechStats('hi', 2).perMinute, null);
});

test('every line has three languages and scores 100 against itself', () => {
  const all = [
    ...TOPICS.flatMap((t) => t.lines),
    ...TALKS.flatMap((t) => t.steps.flatMap((s) => [s.say, ...(s.replies || []).map((r) => r.t)])),
    ...PROMPTS.flatMap((p) => [p.q, ...p.help]),
  ];
  for (const l of all) {
    assert.equal(l.length, 3, l[1]);
    assert.match(l[0], /[\u0600-\u06ff]/);
    assert.equal(C.score(l[1], l[1], 'en').score, 100, l[1]);
    assert.equal(C.score(l[2], l[2], 'es').score, 100, l[2]);
  }
});

test('replies in one step are told apart in both languages', () => {
  for (const t of TALKS) for (const s of t.steps) (s.replies || []).forEach((r, i) => {
    assert.equal(C.matchReply(s.replies, [r.t[1]], 'en').index, i, r.t[1]);
    assert.equal(C.matchReply(s.replies, [r.t[2]], 'es').index, i, r.t[2]);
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
