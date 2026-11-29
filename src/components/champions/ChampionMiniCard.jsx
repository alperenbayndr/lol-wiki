import { Link } from 'react-router'
import { images } from '../../services/api.js'

// kucuk sampiyon karti favorilerde ve benzer sampiyonlarda kullaniliyor
export default function ChampionMiniCard({ champion, version }) {
  return (
    <Link to={`/champions/${champion.id}`} className="flex items-center gap-3 rounded border border-gold-500/40 bg-dark-800 p-2 hover:border-gold-300">
      <img src={images.championIcon(version, champion.image.full)} alt="" className="h-12 w-12 rounded" />
      <div>
        <p className="font-semibold">{champion.name}</p>
        <p className="text-xs text-gold-100/60">{champion.title}</p>
      </div>
    </Link>
  )
}
