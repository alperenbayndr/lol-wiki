import { Link } from 'react-router'
import { images } from '../../services/api.js'
import { formatGold } from '../../utils/text.js'
import { itemTier, tierLabel } from '../../utils/items.js'

export default function ItemCard({ item, version }) {
  return (
    <Link to={`/items/${item.id}`} className="flex gap-3 rounded border border-gold-500/40 bg-dark-800 p-3 hover:border-gold-300">
      <img src={images.item(version, item.image.full)} alt="" loading="lazy" className="h-14 w-14 rounded" />
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-gold-400">{formatGold(item.gold.total)} altın</p>
        <p className="text-xs text-blue-300">{tierLabel(itemTier(item))}</p>
      </div>
    </Link>
  )
}
