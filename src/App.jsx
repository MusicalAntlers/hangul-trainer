import { useState } from 'react'
import Home from './screens/Home.jsx'
import Lesson from './screens/Lesson.jsx'
import Summary from './screens/Summary.jsx'
import { loadProgress, saveProgress, todayKey } from './lib/storage.js'
import { buildSession } from './lib/session.js'

// App = a tiny state machine: home -> lesson -> summary -> (home | lesson)
// This file already works. Click through it with `npm run dev` before you start.
export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [screen, setScreen] = useState('home')
  const [items, setItems] = useState([])
  const [results, setResults] = useState(null)

  // Update progress and save it in one step.
  const update = (fn) =>
    setProgress((prev) => {
      const next = fn(prev)
      saveProgress(next)
      return next
    })

  // Call this after every answer so closing the app mid-lesson loses nothing.
  const updateCard = (cardId, state) =>
    update((p) => ({ ...p, cards: { ...p.cards, [cardId]: state } }))

  const start = () => {
    setItems(buildSession(progress))
    setScreen('lesson')
  }

  const finish = (lessonResults) => {
    const r = lessonResults
    if (r.correct + r.wrong + r.learned > 0) {
      const today = todayKey()
      update(p => p.days.includes(today) ? p : { ...p, days: [...p.days, today] })
    }
    setResults(lessonResults)
    setScreen('summary')
  }

  if (screen === 'lesson') {
    return (
      <Lesson
        items={items}
        minutes={progress.settings.minutes}
        cards={progress.cards}
        onUpdateCard={updateCard}
        onFinish={finish}
      />
    )
  }

  if (screen === 'summary') {
    return <Summary results={results} days={progress.days} onAgain={start} onDone={() => setScreen('home')} />
  }

  return <Home progress={progress} onStart={start} />
}
