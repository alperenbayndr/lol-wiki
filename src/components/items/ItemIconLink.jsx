import { Link } from 'react-router'
import { images } from '../../services/api.js'
import { formatGold } from '../../utils/text.js'

// esya detayindaki kucuk esya ikonu
export default function ItemIconLink({ item, version }) {
  return (
    <Link to={`/items/${item.id}`} className="flex w-20 flex-col items-center text-center hover:text-gold-300">
      <img src={images.item(version, item.image.full)} alt="" className="h-12 w-12 rounded" />
      <span className="mt-1 text-xs">{item.name}</span>
      <span className="text-xs text-gold-400">{formatGold(item.gold.total)}</span>
    </Link>
  )
}
