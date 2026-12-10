import { CARDS, CARD_BY_ID, answerLabel } from '../data/hangul.js'
import { isDue } from './srs.js'

// Builds what a single lesson contains. A session is a queue of items:
//   { cardId, kind: 'intro' }   show a new card with its sound
//   { cardId, kind: 'listen' }  hear it, tap the right character
//   { cardId, kind: 'read' }    see it, tap the right sound (or meaning, for words)

export const MAX_NEW = 4          // new cards per session, so it never feels like a wall
export const BUSY_REVIEWS = 12    // this many reviews due -> no new cards today
export const EXTRA_PRACTICE = 8   // nothing due and nothing new -> drill this many weak cards

// TODO: Fisher–Yates shuffle that returns a new array
export function shuffle(arr) {
  const a = [...arr]                          //copied, didn't chenge the original
  for (let i = a.length - 1; i > 0; i--) {     // walk backward from the end
    const j = Math.floor(Math.random() * (i + 1))   // pick a random spot from 0 to i
      ;[a[i], a[j]] = [a[j], a[i]]              // swap those two
  }
  return a
}

// const label = item.kind === 'listen' ? c.char : answerLabel(c)
//            ↑ question                ↑ if yes  ↑ if no

// TODO: counts for the Home screen button, e.g. "3 to review · 4 new"
export function sessionStats(progress, now = Date.now()) {
  return { due: 0, newToday: 0 }
}

// TODO: build the queue. Suggested order:
//   1. Cards that are due (oldest due first), each as a random 'listen' or 'read'
//   2. Up to MAX_NEW unseen cards (CARDS is already in teaching order):
//      an 'intro' item first, then a 'listen' and a 'read' for each, mixed in
//      with the reviews so they come back a few questions later
//   3. If 1 and 2 are both empty, drill the weakest seen cards so "Start" always works
export function buildSession(progress, now = Date.now()) {
  const fresh = CARDS.filter(c => !progress.cards[c.id]).slice(0, MAX_NEW)
  const intros = fresh.map(c => ({ cardId: c.id, kind: 'intro' }))

  const due = CARDS.filter(c => isDue(progress.cards[c.id], now))
  const reviews = due.map(c => ({ cardId: c.id, kind: Math.random() < 0.5 ? 'listen' : 'read' }))

  const practice = []
  for (const c of fresh) {
    practice.push({ cardId: c.id, kind: 'listen' })
    practice.push({ cardId: c.id, kind: 'read' })
  }

  return [...intros, ...shuffle([...reviews, ...practice])]
}

// TODO: 4 answer choices = the right card + 3 of the same type.
// Return [{ id, label }] where label is card.char for 'listen'
// and answerLabel(card) for 'read'.
// Gotcha: prefer wrong answers from cards the learner has ALREADY SEEN
// (keys of knownCards). On day one, showing ㅑ next to ㅏ is confusing.
export function buildChoices(item, knownCards = {}) {
  const card = CARD_BY_ID[item.cardId]

  const others = CARDS.filter(c => c.type === card.type && c.id !== card.id)    // same type AND not this card
  const known = shuffle(others.filter(c => knownCards[c.id]))
  const unknown = others.filter(c => !knownCards[c.id])
  const wrong = [...known, ...unknown].slice(0, 3)
  const options = shuffle([card, ...wrong])

  return options.map(c => ({
    id: c.id,
    label: item.kind === 'listen' ? c.char : answerLabel(c)
  }))
}

// (Silences unused-import warnings until you use these.)
export { CARD_BY_ID, answerLabel, isDue }
