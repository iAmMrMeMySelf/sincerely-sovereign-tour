import type { OracleCard } from '../types'
import { CARD_BACK_ART, SPHERE_ART } from '../assets/art'
import { CARD_ART } from '../assets/cardArt'

interface Props {
  card: OracleCard
  flipped: boolean
  onFlip: () => void
}

const SPHERE_LABEL: Record<OracleCard['sphere'], string> = {
  hearth: 'Hearth',
  stewardship: 'Stewardship',
  trials: 'Trials',
  legacy: 'Legacy',
}

/** A single oracle card with a real 3D flip: ember back, revealed face. */
export default function OracleCardView({ card, flipped, onFlip }: Props) {
  return (
    <div
      className={`oracle-flip${flipped ? ' flipped' : ''}`}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={flipped ? `Card revealed: ${card.name}` : 'Tap to reveal the card'}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onFlip()
      }}
    >
      <div className="oracle-flip-inner">
        <div className="oracle-face oracle-face-back">
          <img className="oracle-back-art" src={CARD_BACK_ART} alt="" />
          <p className="oracle-back-sub">Tap to reveal</p>
        </div>
        <div className="oracle-face oracle-face-front">
          <img className="oracle-full-art" src={CARD_ART[card.id] ?? SPHERE_ART[card.sphere]} alt="" />
          <div className="oracle-trim" />
          <div className="oracle-scrim" />
          <div className="oracle-cartouche">
            <p className="oracle-sphere">{SPHERE_LABEL[card.sphere]} · {card.archetype}</p>
            <h3 className="oracle-name">{card.name}</h3>
          </div>
        </div>
      </div>
    </div>
  )
}
