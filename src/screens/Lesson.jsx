// LESSON: the core loop. This is the biggest piece. Build it in this order:
//
//   1. Show items[pos] and a "Next" button. Get stepping through the queue working.
//   2. 'intro' item: big character, romanization, hint, 🔊 button, "Got it".
//        On "Got it": onUpdateCard(card.id, introduce(Date.now()))
//   3. 'listen' item: auto-play the sound, show 4 characters from buildChoices().
//      'read' item:   show the character, 4 sounds/meanings to pick from.
//   4. On answer: onUpdateCard(card.id, review(state, correct, Date.now()))
//        Correct -> green, play sound, auto-advance after ~900ms
//        Wrong   -> show the right answer + hint, wait for "Continue",
//                   and put the card back in the queue ~3 items later
//   5. Timer bar across the top. When time is up, let them finish the
//      current question, then end. Keep the time limit you promised.
//   6. ✕ button ends early -> onFinish(results)
//   7. Bonus: keyboard shortcuts (1–4 to answer, space to replay)
//
// Track results as { correct, wrong, learned, missed: [chars] } and pass them to onFinish.
//
// Useful imports:
//   import { CARD_BY_ID, answerLabel } from '../data/hangul.js'
//   import { buildChoices } from '../lib/session.js'
//   import { introduce, review } from '../lib/srs.js'
//   import { speak } from '../lib/speech.js'
//
// Hooks you'll probably want: useState for queue/pos/picked/results,
// useEffect for the timer interval and auto-playing audio,
// useMemo so choices don't reshuffle on every re-render.

export default function Lesson({ items, minutes, cards, onUpdateCard, onFinish }) {
  const empty = { correct: 0, wrong: 0, learned: 0, missed: [] }

  return (
    <main className="screen">
      <p>Lesson goes here. {items.length} items queued, {minutes} min.</p>
      <p>(buildSession() returns [] until you implement it in src/lib/session.js.)</p>
      <button onClick={() => onFinish(empty)}>Finish</button>
    </main>
  )
}
