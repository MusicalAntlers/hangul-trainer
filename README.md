# 한글 Trainer

Short daily Korean lessons (5 minutes by default), built for an ADHD-friendly routine:
one button to start, a visible end, lots of format switching, and a forgiving
"4 of the last 7 days" in place of a streak that resets to zero.

**v1 scope:** the Hangul alphabet plus a few loanwords. Audio through the browser's
built-in text-to-speech, spaced repetition, a time limit, and progress saved in
localStorage. No backend, no AI, no notifications yet.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build (service worker is active here)
```

To test on your phone: `npm run dev -- --host`, then open the Network URL on the
same Wi-Fi.

## What's done vs. yours

| File | Status |
|---|---|
| `src/data/hangul.js` | ✅ Done: 32 cards in 6 units, with the sounds and hints |
| `src/lib/speech.js` | ✅ Done: `speak(text, { slow })` using the Web Speech API |
| `src/App.jsx` | ✅ Works: screen state machine and saving (one small TODO) |
| `public/` | ✅ Done: PWA manifest, icons, offline service worker |
| `src/lib/srs.js` | 🔨 TODO: spaced repetition rules |
| `src/lib/storage.js` | 🔨 TODO: localStorage load/save, dates |
| `src/lib/session.js` | 🔨 TODO: build the lesson queue and answer choices |
| `src/screens/Lesson.jsx` | 🔨 TODO: the core loop (the biggest piece) |
| `src/screens/Home.jsx`, `Summary.jsx` | 🔨 TODO: real UI (placeholders work) |
| `src/components/*` | 🔨 TODO: week dots and the progress grid |

Every TODO file has comments explaining what it should do and any traps to watch for.

## Suggested build order

Each step is about one sitting, and you end every step with something that runs.

1. **Run it as is.** Click Start → Finish → Done. Press 🔊 and make sure you hear Korean.
2. **`storage.js`**: load/save/todayKey. Check it: reload the page and the settings stick.
3. **`srs.js`**: four small pure functions. Good spot for your first tests (see below).
4. **`session.js` → `buildSession`**: start dumb (the first 4 cards as intros), make it smarter later.
5. **`Lesson.jsx` steps 1–2**: step through the queue and show intro cards.
6. **`buildChoices` + `Lesson.jsx` steps 3–4**: listen/read questions. 🎉 It's usable now.
7. **Timer bar + Summary screen**
8. **Home screen polish**: stats subtitle, WeekDots, ProgressGrid
9. **Use it daily for a week** before adding anything. Write down what annoys you.

### Testing the pure functions

`srs.js` and `session.js` are plain functions with no React in them, so they're easy to test:

```bash
npm install -D vitest
```

```js
// src/lib/srs.test.js
import { test, expect } from 'vitest'
import { introduce, review } from './srs.js'

test('correct answer moves a due card up a box', () => {
  const s = review(introduce(0), true, 0)
  expect(s.box).toBe(1)
})
```

Add `"test": "vitest"` to the scripts in package.json.

## Data model

### Card (static content, `src/data/hangul.js`)

| Field | Example | Notes |
|---|---|---|
| `id` | `'c-g'` | stable ID, the key into progress |
| `unit` | `2` | teaching order |
| `type` | `'consonant'` | `vowel` / `consonant` / `word`; distractors match type |
| `char` | `'ㄱ'` | what's displayed |
| `roman` | `'g/k'` | romanization |
| `say` | `'가'` | what TTS reads. A consonant can't be voiced alone, so ㄱ is spoken as 가 |
| `hint` | `'looks like a gun'` | memory hook (or the meaning, for words) |

### Progress (per user, localStorage for v1)

```js
{
  cards:    { 'c-g': { box: 2, due: 1764633600000, seen: ..., correct: 5, wrong: 1 } },
  days:     ['2026-11-29', '2026-12-01'],
  settings: { minutes: 5 }
}
```

### Future Postgres schema (v2, when you add a backend for push)

```sql
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  timezone      TEXT NOT NULL DEFAULT 'America/Chicago',
  reminder_time TIME NOT NULL DEFAULT '19:00',
  session_min   INT  NOT NULL DEFAULT 5
);

CREATE TABLE card_progress (
  user_id  INT REFERENCES users(id),
  card_id  TEXT NOT NULL,
  box      INT  NOT NULL DEFAULT 0,
  due_at   TIMESTAMPTZ NOT NULL,
  correct  INT  NOT NULL DEFAULT 0,
  wrong    INT  NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, card_id)
);

CREATE TABLE sessions (
  id         SERIAL PRIMARY KEY,
  user_id    INT REFERENCES users(id),
  started_at TIMESTAMPTZ NOT NULL,
  correct    INT, wrong INT, learned INT
);

CREATE TABLE push_subscriptions (
  user_id   INT REFERENCES users(id),
  endpoint  TEXT PRIMARY KEY,
  keys      JSONB NOT NULL
);
```

The reminder text can come from a query: *"2 cards due, about 90 seconds"* is
`SELECT count(*) FROM card_progress WHERE user_id = $1 AND due_at <= now()`.

## Screens

```
┌─ HOME ──────────────┐   ┌─ LESSON ────────────┐   ┌─ SUMMARY ───────────┐
│ 한글 trainer         │   │ ✕ ▓▓▓▓░░░░░  6 left │   │   잘했어요!          │
│ ● ● ○ ● ● ○ ●       │   │                     │   │                     │
│ 5 of last 7 days    │   │ Which one do you    │   │  4     11    85%    │
│                     │   │ hear?               │   │ new  correct  acc   │
│ ┌─────────────────┐ │   │      (🔊)  🐢       │   │                     │
│ │ Start · 5 min   │ │   │  ┌────┐  ┌────┐     │   │ Back soon: ㅓ ㅜ     │
│ │ 3 review · 4 new│ │   │  │ ㅏ │  │ ㅓ │     │   │ ● ● ○ ● ● ○ ●       │
│ └─────────────────┘ │   │  └────┘  └────┘     │   │                     │
│                     │   │  ┌────┐  ┌────┐     │   │ [      Done       ] │
│ BASIC VOWELS        │   │  │ ㅗ │  │ ㅜ │     │   │ [ One more round? ] │
│ [ㅏ][ㅓ][ㅗ][·][·]  │   │  └────┘  └────┘     │   │                     │
└─────────────────────┘   └─────────────────────┘   └─────────────────────┘
```

## Roadmap after v1

- **v2, reminders:** Node + Postgres backend, Web Push (`web-push` npm package),
  a daily cron job, and a `push` listener in `public/sw.js`. On iPhone, web push only
  works after you add the app to your home screen.
- **v3, speaking:** speech recognition (the browser's `ko-KR` recognition in Chrome,
  or Whisper) to check your pronunciation.
- **v4, phrases and AI:** survival phrases, then short role-play scenes with an LLM,
  limited to the words you've already learned.
- **Later:** swap Leitner for FSRS in `srs.js`; get better audio from cloud TTS by
  swapping out `speech.js`.
