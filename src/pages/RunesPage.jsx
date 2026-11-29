import { Link } from 'react-router'
import { getRuneTrees, images } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import useUrlFilters from '../hooks/useUrlFilters.js'
import { normalizeForSearch, stripTags } from '../utils/text.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchBar from '../components/ui/SearchBar.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import RuneTreeCard from '../components/runes/RuneTreeCard.jsx'

export default function RunesPage() {
  const { data, loading, error, retry } = useFetch(getRuneTrees)
  const { getFilter, setFilters, clearFilters } = useUrlFilters()
  const query = getFilter('q')

  // arama icin tum runleri tek listeye topluyorum
  const allRunes = []
  if (data) {
    for (const tree of data.trees) {
      for (const slot of tree.slots) {
        for (const rune of slot.runes) {
          allRunes.push({ ...rune, treeId: tree.id, treeName: tree.name })
        }
      }
    }
  }

  // isimde ve aciklamada ariyor kalkan yazinca kalkan veren runler de cikiyor
  const search = normalizeForSearch(query)
  const results = allRunes.filter((rune) => normalizeForSearch(rune.name + stripTags(rune.shortDesc)).includes(search))

  return (
    <>
      <PageHeader title="Rünler" subtitle="Rün ağaçları. İsimle ya da etkiyle (ör. kalkan, iyileş) arayabilirsin.">
        <SearchBar value={query} onChange={(value) => setFilters({ q: value })} placeholder="Rün ara..." />
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {loading && <Loading />}
        {error && <ErrorMessage error={error} onRetry={retry} />}

        {/* arama yoksa agaclar varsa bulunan runler */}
        {data && !query && (
          <div className="grid gap-5 md:grid-cols-2">
            {data.trees.map((tree) => (
              <RuneTreeCard key={tree.id} tree={tree} />
            ))}
          </div>
        )}

        {data && query && results.length === 0 && <EmptyState message="Rün bulunamadı." onReset={clearFilters} />}

        {data && query && results.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {results.map((rune) => (
              <Link key={rune.id} to={`/runes/${rune.treeId}`} className="flex gap-3 rounded border border-gold-500/40 bg-dark-800 p-3 hover:border-gold-300">
                <img src={images.rune(rune.icon)} alt="" className="h-12 w-12" />
                <div>
                  <p className="font-semibold">{rune.name}</p>
                  <p className="text-xs text-blue-300">{rune.treeName}</p>
                  <p className="mt-1 text-sm text-gold-100/70">{stripTags(rune.shortDesc)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
