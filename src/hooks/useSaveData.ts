import { useEffect, useState } from 'react'

type ConnectionLike = {
  saveData?: boolean
  addEventListener?: (type: 'change', listener: () => void) => void
  removeEventListener?: (type: 'change', listener: () => void) => void
}

const readSaveData = () => {
  if (typeof navigator === 'undefined') return false
  const connection = (navigator as Navigator & { connection?: ConnectionLike }).connection
  const reducedData = window.matchMedia('(prefers-reduced-data: reduce)').matches
  return connection?.saveData === true || reducedData
}

/** Tracks Save-Data so heavy animation can fall back to a static treatment. */
export function useSaveData() {
  const [saveData, setSaveData] = useState(readSaveData)

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: ConnectionLike }).connection
    const reducedData = window.matchMedia('(prefers-reduced-data: reduce)')
    const update = () => setSaveData(readSaveData())

    connection?.addEventListener?.('change', update)
    reducedData.addEventListener('change', update)
    return () => {
      connection?.removeEventListener?.('change', update)
      reducedData.removeEventListener('change', update)
    }
  }, [])

  return saveData
}
