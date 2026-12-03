// Progress lives in localStorage for v1 (no backend yet).
// Keep the shape close to the future Postgres tables (see README) so moving
// to a server later is a straight copy.
//
// Shape:
// {
//   cards:    { [cardId]: { box, due, seen, correct, wrong } },
//   days:     ['2026-12-01', ...],   // local dates you did at least one session
//   settings: { minutes: 5 }
// }
//
// Tip: wrap localStorage calls in try/catch. It throws in some private-browsing
// modes, and the app should still work (it just won't remember).

const KEY = 'hangul-trainer-v1'

export const emptyProgress = () => ({ cards: {}, days: [], settings: { minutes: 5 } })

// TODO: read + JSON.parse from localStorage, fall back to emptyProgress()
export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    return emptyProgress()
  }
}

// TODO: JSON.stringify + save
export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch (err) {
    // Storage full or blocked: lesson still shows on screen
    console.warn('Could not save progress:', err)
  }
}

// TODO: remove the key, return emptyProgress()
export function resetProgress() {
  return emptyProgress()
}

// TODO: 'YYYY-MM-DD' in LOCAL time (careful: toISOString() is UTC, which
// would flip to tomorrow in the evening in Central time)
export function todayKey(date = new Date()) {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

// TODO: return the last 7 days, oldest first: [{ key, label, done }]
// Used for the forgiving "4 of the last 7 days" view instead of a streak.
export function lastSevenDays(days) {
  const out = [];                             // empty box before the loop

  for (let i = 6; i >= 0; i--) {                // 6 days ago > today
    const d = new Date();
    d.setDate(d.getDate() - i);

    const key = todayKey(d);                    // my line, now saved (const key)
    const label = d.toLocaleDateString(undefined, { weekday: 'narrow' });   // my line, now saved (const label)
    const done = days.includes(key);            // my line, moved inside the loop

    out.push({ key, label, done });             // drop one object in the box
  }
  return out;                                 // hand back the full box
}
