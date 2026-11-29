import { Link } from 'react-router'
import { getChampions, getItems, getRuneTrees, images } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { pickOfTheDay } from '../utils/champions.js'
import { riftItems } from '../utils/items.js'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import Section from '../components/ui/Section.jsx'
import ChampionMiniCard from '../components/champions/ChampionMiniCard.jsx'
import PlayOfTheDay from '../components/plays/PlayOfTheDay.jsx'

export default function HomePage() {
  // sayilar icin uc listeyi ayni anda cekiyorum
  const { data, loading, error, retry } = useFetch(() => Promise.all([getChampions(), getItems(), getRuneTrees()]))
  const { favorites } = useFavorites()

  if (loading) return <Loading />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  const [{ champions, version }, { items }, { trees }] = data
  const featured = pickOfTheDay(champions)
  const favoriteChampions = champions.filter((c) => favorites.includes(c.id))

  const sections = [
    { to: '/champions', title: 'Şampiyonlar', text: `${champions.length} şampiyon` },
    { to: '/items', title: 'Eşyalar', text: `${riftItems(items).length} eşya` },
    { to: '/runes', title: 'Rünler', text: `${trees.length} rün ağacı` },
    { to: '/compare', title: 'Karşılaştır', text: 'İki şampiyonu yan yana koy' },
  ]

  return (
    <>
      <div className="border-b border-gold-500/40 bg-dark-800">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-4xl font-bold text-gold-300">LoLpedia</h1>
          <p className="mt-1 text-blue-300">Güncel yama: {version}</p>
          <p className="mt-4 max-w-xl text-lg text-gold-100/85">
            League of Legends şampiyonları, eşyaları ve rünleri hakkında Türkçe bir wiki. Bütün bilgiler Riot'un
            Data Dragon API'sinden çekiliyor, yani yeni yama gelince site de güncelleniyor.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <Section title="Bölümler">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((section) => (
              <Link key={section.to} to={section.to} className="rounded border border-gold-500/40 bg-dark-800 p-5 hover:border-gold-300">
                <p className="text-xl font-bold">{section.title}</p>
                <p className="mt-1 text-gold-100/70">{section.text}</p>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Günün Play'i">
          <p className="mb-4 text-gold-100/70">Kendi maçlarımdan kesitler.</p>
          <PlayOfTheDay champions={champions} version={version} />
        </Section>

        <Section title="Günün Şampiyonu">
          <Link to={`/champions/${featured.id}`} className="flex gap-5 rounded border border-gold-500/40 bg-dark-800 p-5 hover:border-gold-300">
            <img src={images.championIcon(version, featured.image.full)} alt={featured.name} className="h-24 w-24 rounded" />
            <div>
              <p className="text-2xl font-bold">{featured.name}</p>
              <p className="text-blue-300">{featured.title}</p>
              <p className="mt-2 text-gold-100/80">{featured.blurb}</p>
            </div>
          </Link>
        </Section>

        {favoriteChampions.length > 0 && (
          <Section title="Favorilerin">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {favoriteChampions.map((champion) => (
                <ChampionMiniCard key={champion.id} champion={champion} version={version} />
              ))}
            </div>
          </Section>
        )}
      </div>
    </>
  )
}
