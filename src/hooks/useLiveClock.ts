import { useEffect, useState } from 'react'

// Keeps a Date instance fresh so clock components only handle formatting.
export function useLiveClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(intervalId)
  }, [])

  return now
}
