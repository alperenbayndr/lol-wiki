import { Link } from 'react-router'
import { getChampions, images } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import useUrlFilters from '../hooks/useUrlFilters.js'
import { STATS, statsAtLevel, clampLevel } from '../utils/stats.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import ChampionPicker from '../components/champions/ChampionPicker.jsx'
import LevelSlider from '../components/champions/LevelSlider.jsx'
import CompareRow from '../components/champions/CompareRow.jsx'

// mana karsilastirmasi mantiksiz bazilarinda enerji var o yuzden cikardim
const COMPARE_STATS = STATS.filter((stat) => stat.key !== 'mp')

export default function ComparePage() {
  const { data, loading, error, retry } = useFetch(getChampions)
  // secimler url de tutuluyor
  const { getFilter, setFilters } = useUrlFilters()

  if (loading) return <Loading />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  const champions = [...data.champions].sort((a, b) => a.name.localeCompare(b.name, 'tr'))
  const leftId = getFilter('a')
  const rightId = getFilter('b')
  const level = clampLevel(getFilter('level', '1'))

  const left = champions.find((c) => c.id === leftId)
  const right = champions.find((c) => c.id === rightId)

  return (
    <>
      <PageHeader title="Şampiyon Karşılaştır" subtitle="İki şampiyon seç, seviyeyi ayarla ve statlarını yan yana gör." />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="grid items-end gap-4 sm:grid-cols-3">
          <ChampionPicker label="1. şampiyon" champions={champions} value={leftId} onChange={(value) => setFilters({ a: value })} />
          <button
            onClick={() => setFilters({ a: rightId, b: leftId })}
            className="rounded border border-gold-500 px-4 py-2 text-gold-300 hover:bg-gold-500/20"
          >
            ⇄ Yer değiştir
          </button>
          <ChampionPicker label="2. şampiyon" champions={champions} value={rightId} onChange={(value) => setFilters({ b: value })} />
        </div>

        {left && right ? (
          <div className="mt-8 rounded border border-gold-500/40 bg-dark-800 p-5">
            <div className="flex items-center justify-between">
              <ChampionHeader champion={left} version={data.version} />
              <span className="text-2xl font-bold text-gold-400">VS</span>
              <ChampionHeader champion={right} version={data.version} />
            </div>

            <div className="mt-6 flex justify-center">
              <LevelSlider level={level} onChange={(value) => setFilters({ level: String(value) })} />
            </div>

            <ComparisonTable left={left} right={right} level={level} />
          </div>
        ) : (
          <p className="mt-10 rounded border border-dashed border-gold-500 py-10 text-center text-gold-100/70">
            Karşılaştırmak için iki şampiyon seç.
          </p>
        )}
      </div>
    </>
  )
}

function ChampionHeader({ champion, version }) {
  return (
    <Link to={`/champions/${champion.id}`} className="flex flex-col items-center gap-2 hover:text-gold-300">
      <img src={images.championIcon(version, champion.image.full)} alt="" className="h-20 w-20 rounded border-2 border-gold-400" />
      <span className="text-xl font-bold">{champion.name}</span>
    </Link>
  )
}

function ComparisonTable({ left, right, level }) {
  const leftStats = statsAtLevel(left.stats, level)
  const rightStats = statsAtLevel(right.stats, level)

  // hangisi kac statta onde
  let leftWins = 0
  let rightWins = 0
  for (const stat of COMPARE_STATS) {
    if (leftStats[stat.key] > rightStats[stat.key]) leftWins++
    if (rightStats[stat.key] > leftStats[stat.key]) rightWins++
  }

  return (
    <>
      <p className="mt-4 text-center">
        {level}. seviyede: {left.name} {leftWins} statta, {right.name} {rightWins} statta önde.
      </p>

      <table className="mt-4 w-full">
        <tbody>
          {COMPARE_STATS.map((stat) => (
            <CompareRow key={stat.key} label={stat.label} left={leftStats[stat.key]} right={rightStats[stat.key]} decimals={stat.decimals} />
          ))}
          <CompareRow label="Zorluk (1-10)" left={left.info.difficulty} right={right.info.difficulty} />
        </tbody>
      </table>
    </>
  )
}
