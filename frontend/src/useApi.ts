import { useEffect, useState } from 'react'

// GET a JSON answer from the backend. Until the answer for this url arrives it returns undefined.
export function useApi(url: string) {
  const [result, setResult] = useState<{ url?: string; data?: any }>({})
  useEffect(() => {
    if (!url) return
    let stale = false
    fetch(url)
      .then((response) => response.json())
      .then((data) => !stale && setResult({ url, data }))
    return () => {
      stale = true
    }
  }, [url])
  return result.url === url ? result.data : undefined
}
