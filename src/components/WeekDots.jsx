import { lastSevenDays } from '../lib/storage.js'

// TODO: 7 dots (filled = practiced that day) + "4 of the last 7 days".
// A missed day just leaves one dot empty; nothing resets to zero.
export default function WeekDots({ days }) {
  const week = lastSevenDays(days)
  const count = week.filter(d => d.done).length

  return (
    <div className="week">
      <div className="week-dots">
        {week.map(d => (
          <div key={d.key} className="week-day">
            <span className={d.done ? 'dot dot-done' : 'dot'} />
            <span className="week-label">{d.label}</span>
          </div>
        ))}
      </div>
      <p>{count} of the last 7 days</p>
    </div>
  )
}
