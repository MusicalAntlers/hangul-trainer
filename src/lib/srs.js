// Spaced repetition: decides WHEN you see each card again.
// Start with the Leitner system (boxes). You can swap in SM-2 or FSRS later;
// nothing else in the app should need to change, because only this file knows the rules.
//
// Card state shape:
//   { box: number, due: number (ms timestamp), seen: number, correct: number, wrong: number }
//
// Rules to implement:
//   - A new card starts in box 0, due right now.
//   - Correct answer  -> move up one box (max MAX_BOX), due = now + INTERVAL_DAYS[box] days.
//   - Wrong answer    -> back to box 0, due right now.
//   - Gotcha: if a card is answered correctly twice in one session, it shouldn't
//     jump two boxes. (Hint: only move it up if it was actually due.)

export const DAY = 24 * 60 * 60 * 1000
export const INTERVAL_DAYS = [0, 1, 2, 4, 8, 16]
export const MAX_BOX = INTERVAL_DAYS.length - 1
export const MASTERED_BOX = 4

// TODO: return a fresh state object for a card you're seeing for the first time.
export function introduce(now) {
  return { box: 0, due: now, seen: now, correct: 0, wrong: 0 }
}

// TODO: return a NEW state object (don't mutate `state`) after an answer.
export function review(state, wasCorrect, now) {
  const s = { ...state }
  if (wasCorrect) {
    s.correct += 1
    if (isDue(s, now)) {
      s.box = Math.min(s.box + 1, MAX_BOX)
      s.due = now + INTERVAL_DAYS[s.box] * DAY
    }
  } else {
    s.wrong += 1
    s.box = 0
    s.due = now
  }
  return s
}

// TODO
export function isDue(state, now) {
  return state && state.due <= now
}

// TODO
export function isMastered(state) {
  return state && state.box >= MASTERED_BOX
}
