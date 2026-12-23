# SpeakUp – Speaking Practice

An Android app for Arabic speakers who want to practise **speaking** English, Spanish, Dutch and Turkish. The interface is in Arabic.

- **Four-week course:** each week is harder than the last, and week 4 is a spoken exam.
- **Sentences:** 112 sentences in 14 situations. Listen, say it, and see which words were understood.
- **Conversations:** 7 role plays (café, hotel, doctor, job interview, a complaint and more) where your spoken reply decides what happens next.
- **Free speaking:** answer an open question and get your transcript, word count and speed.
- **Progress:** daily goal, streak, weekly chart and a review list of weak sentences.
- **From memory mode:** hides the text and shows only the Arabic meaning.

Every line is available in all four languages, and progress is kept separately for each.

## The course

| Week | Sentence counts from | Conversation reply accepted from | Free answer | Text |
| --- | --- | --- | --- | --- |
| 1. Basics | 80% | 55% | 20 words | shown |
| 2. Real situations | 85% | 65% | 35 words | shown |
| 3. Advanced, from memory | 90% | 70% | 50 words | hidden |
| 4. Final exam | | | | hidden |

Word goals are a quarter lower in Turkish, which packs more into each word.

The exam has 17 random questions from all three weeks: 8 sentences from memory (40% of the grade), 4 to hear and repeat (20%), 4 conversation replies (20%) and one free answer (20%). Each question takes one answer, and 75% passes. It opens in week 4, or earlier once every task is done. Missed sentences go to the review list, and every retake has new questions.

## How scoring works

The phone's speech recognizer writes down what it heard, and the app compares that with the sentence word by word. The score shows how well you were *understood*; it is not a phonetic analysis of your accent.

The app has no server or account, and progress is stored on the phone. Recognition is done by the phone's speech service (usually Google's), which may send audio to its provider and usually needs an internet connection.

## Install

Copy [apk/SpeakUp-1.1.apk](apk/SpeakUp-1.1.apk) to an Android phone (8.0 or newer) and open it.

## Build

Needs Node, JDK 21 and the Android SDK (platform 37).

```
npm install
npm test
npx cap sync android
cd android
gradlew assembleDebug
```

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Code

| Path | What it is |
| --- | --- |
| `www/content.js` | Sentences, conversations and questions, each as `[Arabic, English, Spanish, Dutch, Turkish]`, and the course weeks |
| `www/core.js` | Scoring, reply matching, streaks, course dates and the exam (no UI; covered by `test/`) |
| `www/app.js` | Screens |
| `www/speech.js` | Speech interface, with a browser fallback for development |
| `android/.../SpeechPlugin.java` | Android text-to-speech and speech recognition |

Fonts: Alexandria and Bricolage Grotesque, under the SIL Open Font License (`www/fonts`).
