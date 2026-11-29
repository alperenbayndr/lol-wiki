import { Link, useParams } from 'react-router'
import { getItems, images } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import { stripTags, formatGold } from '../utils/text.js'
import { itemTier, tierLabel } from '../utils/items.js'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import Section from '../components/ui/Section.jsx'
import ItemIconLink from '../components/items/ItemIconLink.jsx'

export default function ItemDetailPage() {
  const { id } = useParams()
  // tum esyalari cekiyorum cunku yapimi ve donustugu esyalar icin lazim
  const { data, loading, error, retry } = useFetch(getItems)

  if (loading) return <Loading />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  const { items, version } = data
  const item = items.find((i) => i.id === id)

  if (!item) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <p>Eşya bulunamadı.</p>
        <Link to="/items" className="text-blue-400 hover:underline">Eşyalara dön</Link>
      </div>
    )
  }

  // from ve into sadece id veriyor esyalari buluyorum
  const components = (item.from || []).map((itemId) => items.find((i) => i.id === itemId)).filter(Boolean)
  // sadece sihirdar vadisindekiler
  const upgrades = (item.into || [])
    .map((itemId) => items.find((i) => i.id === itemId))
    .filter((i) => i && i.maps['11'] && i.gold.purchasable)

  // parcalarin toplami ile esyanin fiyati arasindaki fark birlestirme ucreti
  let componentsTotal = 0
  for (const part of components) componentsTotal += part.gold.total

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <Link to="/items" className="text-gold-100/70 hover:text-gold-100">
        ← Eşyalar
      </Link>

      <div className="mt-4 flex items-center gap-5">
        <img src={images.item(version, item.image.full)} alt={item.name} className="h-20 w-20 rounded border-2 border-gold-400" />
        <div>
          <h1 className="text-3xl font-bold text-gold-300">{item.name}</h1>
          <p className="text-blue-300">{tierLabel(itemTier(item))}</p>
          <p className="text-gold-400">
            {formatGold(item.gold.total)} altın (satış: {formatGold(item.gold.sell)})
          </p>
          {components.length > 0 && (
            <p className="text-sm text-gold-100/60">Birleştirme ücreti: {formatGold(item.gold.total - componentsTotal)}</p>
          )}
        </div>
      </div>

      <div className="mt-6 rounded border border-gold-500/40 bg-dark-800 p-5">
        <p className="whitespace-pre-line leading-relaxed">{stripTags(item.description)}</p>
      </div>

      {components.length > 0 && (
        <Section title="Yapımında kullanılanlar">
          <div className="flex flex-wrap gap-4">
            {components.map((part, index) => (
              <ItemIconLink key={index} item={part} version={version} />
            ))}
          </div>
        </Section>
      )}

      {upgrades.length > 0 && (
        <Section title="Dönüştüğü eşyalar">
          <div className="flex flex-wrap gap-4">
            {upgrades.map((upgrade, index) => (
              <ItemIconLink key={index} item={upgrade} version={version} />
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}
