import { useSearchParams } from 'react-router'

// filtreleri url de tutuyorum geri gelince veya yenileyince kaybolmasin diye
export default function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  function getFilter(key, defaultValue = '') {
    return searchParams.get(key) || defaultValue
  }

  // ayni anda birden fazla filtre degistirmek icin obje aliyor
  function setFilters(changes) {
    const newParams = new URLSearchParams(searchParams)
    for (const key in changes) {
      if (changes[key]) {
        newParams.set(key, changes[key])
      } else {
        newParams.delete(key)
      }
    }
    setSearchParams(newParams, { replace: true })
  }

  function clearFilters() {
    setSearchParams({}, { replace: true })
  }

  return { getFilter, setFilters, clearFilters }
}
