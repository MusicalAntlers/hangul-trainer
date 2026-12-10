import { speak } from '../lib/speech.js'
import WeekDots from '../components/WeekDots.jsx'

// HOME: one big Start button, no menus to browse before you begin.
//
// TODO:
//   [ ] "Start · 5 min" button with a subtitle from sessionStats(): "3 to review · 4 new"
//   [ ] <WeekDots days={progress.days} />  ("4 of the last 7 days")
//   [ ] <ProgressGrid cards={progress.cards} />  every letter, colored by
//       locked / learning / mastered; tap a learned one to hear it
//   [ ] Small footer: session length picker (3/5/7/10), reset progress
//   [ ] Warning if speechSynthesis isn't available or there's no Korean voice
export default function Home({ progress, onStart }) {
  return (
    <main className="screen">
      <h1>한글 trainer</h1>
      <WeekDots days={progress.days} />

      <button className="start" onClick={onStart}>
        Start · {progress.settings.minutes} min
      </button>

      {/* Delete this once the real screen exists. It proves audio works. */}
      <button onClick={() => speak('안녕하세요')}>🔊 Test audio (안녕하세요)</button>
    </main>
  )
}
