// SUMMARY: end on a win. "One more round" should be an offer, not an expectation.
//
// TODO:
//   [ ] A short cheer (잘했어요! = "Well done!")
//   [ ] Stats: new cards learned, correct, accuracy %
//   [ ] "These will come back soon: ㅓ ㅜ" for missed cards
//   [ ] <WeekDots days={days} />
//   [ ] Buttons: Done (primary), One more round? (secondary)
import WeekDots from '../components/WeekDots.jsx'

export default function Summary({ results, days, onAgain, onDone }) {
  return (
    <main className="screen">
      <h2>Done!</h2>
      <pre>{JSON.stringify(results, null, 2)}</pre>
      <WeekDots days={days} />
      <button onClick={onDone}>Done</button>
      <button onClick={onAgain}>One more round?</button>
    </main>
  )
}
