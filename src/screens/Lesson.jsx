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

// Shapes used in this file:
//   item  (a lesson step):  { cardId, kind }               kind = 'intro' | 'listen' | 'read'
//   card  (the content):    { id, type, char, roman, say, hint, unit }
//   state (your progress):  { box, due, seen, correct, wrong }

import { useState, useMemo, useEffect } from 'react'
import { CARD_BY_ID } from '../data/hangul.js'
import { introduce, review } from '../lib/srs.js'
import { speak } from '../lib/speech.js'
import { buildChoices } from '../lib/session.js'

const REQUEUE_GAP = 3   // a missed card comes back this many questions later


export default function Lesson({ items, minutes, cards, onUpdateCard, onFinish }) {
  const [pos, setPos] = useState(0)                          // state first
  const [results, setResults] = useState({ correct: 0, wrong: 0, learned: 0, missed: [] })
  const [picked, setPicked] = useState(null)    // the ID you tapped, or null if you haven't yet
  const [queue, setQueue] = useState(items)
  const [startedAt] = useState(Date.now())      // set once, never change
  const [now, setNow] = useState(Date.now())    // updated every tick

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500)    // tick every 500ms
    return () => clearInterval(t)                           // clean up when Lesson closes
  }, [])

  const item = queue[pos]                                    // needs pos
  const card = CARD_BY_ID[item.cardId]                       // needs item

  const choices = useMemo(
    () => (item.kind === 'intro' ? [] : buildChoices(item, cards)),
    [item]      // only rebuild when the item changes
  )

  const limitMs = minutes * 60 * 1000              // minutes → milliseconds
  const elapsed = now - startedAt                  // how long since you started
  const timeUp = elapsed >= limitMs                // has it run out?
  const percent = Math.min(100, (elapsed / limitMs) * 100)

  const next = (r) => {
    if (pos + 1 === queue.length || Date.now() - startedAt >= limitMs) {
      onFinish(r)
    } else {
      setPicked(null)       // clear the old pick for the next question
      setPos(pos + 1)
    }
  }

  const requeue = (newItem) => {
    setQueue(q => {
      const copy = [...q]
      const at = Math.min(pos + 1 + REQUEUE_GAP, copy.length)
      copy.splice(at, 0, newItem)
      return copy
    })
  }

  const gotIt = () => {                                      // needs card
    onUpdateCard(card.id, introduce(Date.now()))
    const r = { ...results, learned: results.learned + 1 }
    setResults(r)
    next(r)
  }

  const choose = (choiceId) => {
    if (picked) return                  // already answered: ignore extra taps
    setPicked(choiceId)

    const correct = card.id === choiceId                    // was it the right card?
    speak(card.say)

    onUpdateCard(card.id, review(cards[card.id] ?? introduce(Date.now()), correct, Date.now()))

    const r = correct
      ? { ...results, correct: results.correct + 1 }
      : { ...results, wrong: results.wrong + 1, missed: [...results.missed, card.char] }
    setResults(r)

    if (correct) {
      setTimeout(() => next(r), 900)
    } else {
      requeue({ ...item, kind: item.kind === 'listen' ? 'read' : 'listen' })
    }
  }

  const choiceClass = (c) => {
    if (!picked) return ''
    if (c.id === card.id) return 'right'    // always reveal the right answer
    if (c.id === picked) return 'wrong'     // you tapped this and it's wrong
    return 'dim'
  }

  const showAgain = () => {
    requeue(item)
    setPos(pos + 1)
  }

  return (
    <main className="screen">
      <div className="lesson-top">
        <button className="quit" onClick={() => onFinish(results)}>X</button>
        <div className="timebar">
          <div className="timebar-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>
      {item.kind === 'intro' && (
        <>
          <p>New {card.type}</p>
          <div style={{ fontSize: '5rem' }}>{card.char}</div>
          <p>{card.roman}</p>
          <p>{card.hint}</p>
          <button onClick={() => speak(card.say)}>🔊</button>
          <button onClick={showAgain}>Show again</button>
          <button onClick={gotIt}>Got it</button>
        </>
      )}

      {item.kind === 'listen' && (
        <>
          <p>Which one do you hear?</p>
          <button onClick={() => speak(card.say)}>🔊</button>
        </>
      )}

      {item.kind === 'read' && (
        <>
          <p>What sound is this?</p>
          <div style={{ fontSize: '5rem' }}>{card.char}</div>
        </>
      )}

      {item.kind !== 'intro' && (
        <>
          <div className="choices">
            {choices.map(c => (
              <button
                key={c.id}
                className={choiceClass(c)}
                disabled={picked !== null}
                onClick={() => choose(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {picked && picked !== card.id && (
            <>
              <p>{card.char} is {card.roman}: {card.hint}</p>
              <button onClick={() => next(results)}>Continue</button>
            </>
          )}
        </>
      )}
    </main>
  )
}
