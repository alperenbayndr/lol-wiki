import { useState } from 'react'
import { useNavigate } from 'react-router'
import { getChampions } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import useUrlFilters from '../hooks/useUrlFilters.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { ROLES, DIFFICULTIES, CHAMPION_SORTS, filterChampions } from '../utils/champions.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchBar from '../components/ui/SearchBar.jsx'
import FilterChips from '../components/ui/FilterChips.jsx'
import SelectBox from '../components/ui/SelectBox.jsx'
import LoadMoreButton from '../components/ui/LoadMoreButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import ChampionCard from '../components/champions/ChampionCard.jsx'

const PAGE_SIZE = 24

export default function ChampionsPage() {
  const navigate = useNavigate()
  const { data, loading, error, retry } = useFetch(getChampions)
  const { getFilter, setFilters, clearFilters } = useUrlFilters()
  const { favorites } = useFavorites()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const query = getFilter('q')
  const role = getFilter('role')
  const difficulty = getFilter('difficulty')
  const sort = getFilter('sort', 'name')
  const onlyFavorites = getFilter('favorites') === 'yes'

  // filtre degisince liste bastan baslasin
  function changeFilter(changes) {
    setFilters(changes)
    setVisibleCount(PAGE_SIZE)
  }

  const champions = data ? data.champions : []
  const filtered = filterChampions(champions, { query, role, difficulty, sort, onlyFavorites, favorites })
  const visible = filtered.slice(0, visibleCount)

  function openRandomChampion() {
    const randomChampion = filtered[Math.floor(Math.random() * filtered.length)]
    navigate(`/champions/${randomChampion.id}`)
  }

  return (
    <>
      <PageHeader title="Şampiyonlar" subtitle="İsimle ara, sınıfa ve zorluğa göre filtrele.">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="md:flex-1">
              <SearchBar value={query} onChange={(value) => changeFilter({ q: value })} placeholder="Şampiyon ara..." />
            </div>
            <SelectBox label="Sırala" options={CHAMPION_SORTS} value={sort} onChange={(value) => changeFilter({ sort: value })} />
          </div>
          <FilterChips label="Sınıf" options={ROLES} value={role} onChange={(value) => changeFilter({ role: value })} />
          <FilterChips label="Zorluk" options={DIFFICULTIES} value={difficulty} onChange={(value) => changeFilter({ difficulty: value })} />
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={onlyFavorites}
                onChange={(e) => changeFilter({ favorites: e.target.checked ? 'yes' : '' })}
                className="accent-gold-400"
              />
              Sadece favorilerim ({favorites.length})
            </label>
            <button
              onClick={openRandomChampion}
              disabled={filtered.length === 0}
              className="rounded border border-blue-400 px-4 py-1.5 text-blue-300 hover:bg-blue-400/10 disabled:opacity-40"
            >
              Rastgele şampiyon
            </button>
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {loading && <Loading />}
        {error && <ErrorMessage error={error} onRetry={retry} />}

        {data && filtered.length === 0 && <EmptyState message="Şampiyon bulunamadı." onReset={clearFilters} />}

        {data && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {visible.map((champion) => (
                <ChampionCard key={champion.id} champion={champion} />
              ))}
            </div>
            <LoadMoreButton shown={visible.length} total={filtered.length} onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)} />
          </>
        )}
      </div>
    </>
  )
}
