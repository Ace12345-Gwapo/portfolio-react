import { useLiveClock } from '../hooks/useLiveClock'

const timeFormatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})
const dateFormatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

// Small card with the current time and date in the Philippines.
export default function LiveClock() {
  const now = useLiveClock()
  const time = timeFormatter.format(now)
  const date = dateFormatter.format(now)

  return (
    <div className="live-clock" role="timer" aria-label={`Philippine time, ${date}, ${time}`}>
      <span className="live-clock-time">{time}</span>
      <span className="live-clock-date">{date}</span>
    </div>
  )
}
