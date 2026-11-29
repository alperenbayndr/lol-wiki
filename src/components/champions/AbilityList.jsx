import { images } from '../../services/api.js'
import { stripTags } from '../../utils/text.js'

const KEYS = ['Q', 'W', 'E', 'R']

// pasif ve qwer yetenekleri
export default function AbilityList({ champion, version }) {
  return (
    <div className="space-y-3">
      <div className="flex gap-4 rounded border border-gold-500/40 bg-dark-800 p-4">
        <img src={images.passive(version, champion.passive.image.full)} alt="" className="h-14 w-14 rounded" />
        <div>
          <p className="font-bold">
            <span className="text-blue-400">Pasif</span> - {champion.passive.name}
          </p>
          <p className="mt-1 whitespace-pre-line text-sm text-gold-100/80">{stripTags(champion.passive.description)}</p>
        </div>
      </div>

      {champion.spells.map((spell, index) => (
        <div key={spell.id} className="flex gap-4 rounded border border-gold-500/40 bg-dark-800 p-4">
          <img src={images.spell(version, spell.image.full)} alt="" className="h-14 w-14 rounded" />
          <div>
            <p className="font-bold">
              <span className="text-blue-400">{KEYS[index]}</span> - {spell.name}
            </p>
            <p className="text-xs text-gold-100/60">
              Bekleme süresi: {spell.cooldownBurn} sn
              {spell.costBurn !== '0' && ` | Bedel: ${spell.costBurn} ${champion.partype}`}
            </p>
            <p className="mt-1 whitespace-pre-line text-sm text-gold-100/80">{stripTags(spell.description)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
