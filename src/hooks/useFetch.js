import { useEffect, useState } from 'react'

// her sayfada ayni loading error data isi oldugu icin ortak hook yaptim
export default function useFetch(fetchFunction, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetchFunction()
      .then((result) => setData(result))
      .catch((err) => setError(err))
      .finally(() => setLoading(false))
  }, [...dependencies, retryCount])

  // tekrar dene butonu sayaci artirinca useeffect tekrar calisiyor
  const retry = () => setRetryCount(retryCount + 1)

  return { data, loading, error, retry }
}
