import { Link } from 'react-router'
import { images } from '../../services/api.js'
import { roleLabel, difficultyLabel } from '../../utils/champions.js'
import FavoriteButton from '../ui/FavoriteButton.jsx'

export default function ChampionCard({ champion }) {
  return (
    <Link to={`/champions/${champion.id}`} className="block rounded border border-gold-500/50 bg-dark-800 hover:border-gold-300">
      <div className="relative">
        <img src={images.championLoading(champion.id)} alt={champion.name} loading="lazy" className="w-full rounded-t" />
        <div className="absolute right-2 top-2">
          <FavoriteButton championId={champion.id} />
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-gold-100">{champion.name}</h3>
        <p className="truncate text-xs text-gold-100/60">{champion.title}</p>
        <p className="mt-1 text-xs text-blue-300">
          {champion.tags.map(roleLabel).join(', ')} - {difficultyLabel(champion.info.difficulty)}
        </p>
      </div>
    </Link>
  )
}
