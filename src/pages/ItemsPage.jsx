import { useState } from 'react'
import { getItems } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import useUrlFilters from '../hooks/useUrlFilters.js'
import { ITEM_CATEGORIES, ITEM_TIERS, ITEM_SORTS, riftItems, filterItems } from '../utils/items.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import SearchBar from '../components/ui/SearchBar.jsx'
import FilterChips from '../components/ui/FilterChips.jsx'
import SelectBox from '../components/ui/SelectBox.jsx'
import LoadMoreButton from '../components/ui/LoadMoreButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import ItemCard from '../components/items/ItemCard.jsx'

const PAGE_SIZE = 30

export default function ItemsPage() {
  const { data, loading, error, retry } = useFetch(getItems)
  const { getFilter, setFilters, clearFilters } = useUrlFilters()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const query = getFilter('q')
  const category = getFilter('category')
  const tier = getFilter('tier')
  const sort = getFilter('sort', 'cheap-first')

  function changeFilter(changes) {
    setFilters(changes)
    setVisibleCount(PAGE_SIZE)
  }

  const items = data ? riftItems(data.items) : []
  const filtered = filterItems(items, { query, category, tier, sort })
  const visible = filtered.slice(0, visibleCount)

  return (
    <>
      <PageHeader title="Eşyalar" subtitle="Sihirdar Vadisi mağazasındaki eşyalar.">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="md:flex-1">
              <SearchBar value={query} onChange={(value) => changeFilter({ q: value })} placeholder="Eşya ara..." />
            </div>
            <SelectBox label="Sırala" options={ITEM_SORTS} value={sort} onChange={(value) => changeFilter({ sort: value })} />
          </div>
          <FilterChips label="Kategori" options={ITEM_CATEGORIES} value={category} onChange={(value) => changeFilter({ category: value })} />
          <FilterChips label="Seviye" options={ITEM_TIERS} value={tier} onChange={(value) => changeFilter({ tier: value })} />
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {loading && <Loading />}
        {error && <ErrorMessage error={error} onRetry={retry} />}

        {data && filtered.length === 0 && <EmptyState message="Eşya bulunamadı." onReset={clearFilters} />}

        {data && filtered.length > 0 && (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((item) => (
                <ItemCard key={item.id} item={item} version={data.version} />
              ))}
            </div>
            <LoadMoreButton shown={visible.length} total={filtered.length} onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)} />
          </>
        )}
      </div>
    </>
  )
}
