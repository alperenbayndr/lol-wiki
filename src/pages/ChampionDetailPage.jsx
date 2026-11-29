import { Link, useParams } from 'react-router'
import { getChampion, getChampions, images } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import { roleLabel, similarChampions } from '../utils/champions.js'
import playerNotes from '../data/playerNotes.js'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import FavoriteButton from '../components/ui/FavoriteButton.jsx'
import Section from '../components/ui/Section.jsx'
import RatingBar from '../components/champions/RatingBar.jsx'
import AbilityList from '../components/champions/AbilityList.jsx'
import StatTable from '../components/champions/StatTable.jsx'
import ChampionMiniCard from '../components/champions/ChampionMiniCard.jsx'

export default function ChampionDetailPage() {
  const { id } = useParams()
  // detay ve benzer sampiyonlar icin tum liste ayni anda cekiliyor
  const { data, loading, error, retry } = useFetch(() => Promise.all([getChampion(id), getChampions()]), [id])

  if (loading) return <Loading />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  const [{ champion, version }, { champions }] = data
  const note = playerNotes[champion.id]
  const similar = similarChampions(champions, champion)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link to="/champions" className="text-gold-100/70 hover:text-gold-100">
        ← Şampiyonlar
      </Link>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
        <img src={images.championIcon(version, champion.image.full)} alt={champion.name} className="h-28 w-28 rounded border-2 border-gold-400" />
        <div>
          <h1 className="text-4xl font-bold text-gold-300">{champion.name}</h1>
          <p className="text-lg text-gold-100/80">{champion.title}</p>
          <p className="text-blue-300">{champion.tags.map(roleLabel).join(', ')}</p>
          <div className="mt-3 flex gap-3">
            <FavoriteButton championId={champion.id} showText />
            <Link to={`/compare?a=${champion.id}`} className="rounded border border-blue-400 px-3 py-1 text-blue-300 hover:bg-blue-400/10">
              Karşılaştır
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-gold-300">Hikaye</h2>
          <p className="mt-3 leading-relaxed text-gold-100/85">{champion.lore}</p>
        </div>
        <div className="space-y-3 rounded border border-gold-500/40 bg-dark-800 p-5">
          <RatingBar label="Saldırı" value={champion.info.attack} color="bg-red-400" />
          <RatingBar label="Savunma" value={champion.info.defense} color="bg-gold-400" />
          <RatingBar label="Büyü" value={champion.info.magic} color="bg-blue-400" />
          <RatingBar label="Zorluk" value={champion.info.difficulty} color="bg-gold-100" />
        </div>
      </div>

      {note && (
        <Section title="Oyuncu Notu">
          <div className="rounded border-l-4 border-blue-400 bg-dark-800 p-5">
            <p>{note.note}</p>
            {note.strongAgainst && <p className="mt-3 text-sm">Rahat oynadığı rakipler: {note.strongAgainst.join(', ')}</p>}
            {note.weakAgainst && <p className="mt-1 text-sm">Zorlandığı rakipler: {note.weakAgainst.join(', ')}</p>}
          </div>
        </Section>
      )}

      <Section title="Yetenekler">
        <AbilityList champion={champion} version={version} />
      </Section>

      <Section title="Statlar">
        <StatTable stats={champion.stats} resourceName={champion.partype} />
      </Section>

      {champion.allytips.length > 0 && (
        <Section title={`${champion.name} oynarken ipuçları`}>
          <ul className="list-disc space-y-2 pl-5">
            {champion.allytips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </Section>
      )}

      {champion.enemytips.length > 0 && (
        <Section title={`${champion.name} rakibinken ipuçları`}>
          <ul className="list-disc space-y-2 pl-5">
            {champion.enemytips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Benzer şampiyonlar">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((other) => (
            <ChampionMiniCard key={other.id} champion={other} version={version} />
          ))}
        </div>
      </Section>
    </div>
  )
}
