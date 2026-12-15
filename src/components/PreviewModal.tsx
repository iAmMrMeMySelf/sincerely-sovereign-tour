import { useEffect } from 'react'
import { ORACLE_CARDS, SPHERES, cardById } from '../data/deck'
import { SEAL_ART, SPHERE_ART } from '../assets/art'
import { CARD_ART } from '../assets/cardArt'
import { drawnCardIds, loadReflections } from '../lib/store'

export type PreviewId = 'journal' | 'rituals' | 'deck' | 'profiles' | 'sanctuary'

const TITLES: Record<PreviewId, string> = {
  journal: 'Journal — Taking Form',
  rituals: 'Rituals — Taking Form',
  deck: 'Deck — Taking Form',
  profiles: 'Profiles — Taking Form',
  sanctuary: 'Sanctuary — Taking Form',
}

function JournalPreview() {
  const drawn = drawnCardIds()
  const reflections = loadReflections()
  if (drawn.length === 0 && reflections.length === 0) {
    return (
      <p>
        Your draw history will gather here, in order. Nothing drawn yet on this device — pull
        today’s card in the Daily Oracle and the Journal begins.
      </p>
    )
  }
  return (
    <>
      <p className="preview-lede">
        {drawn.length} of 24 cards drawn this cycle
        {reflections.length > 0 ? ` · ${reflections.length} reflection${reflections.length === 1 ? '' : 's'} saved` : ''}.
      </p>
      <ol className="preview-list">
        {drawn.map((id, i) => {
          const card = cardById(id)
          return (
            <li key={`${id}-${i}`}>
              <span className="preview-list-name">{card ? card.name : id}</span>
              {card && <span className="preview-list-meta"> {card.archetype}</span>}
            </li>
          )
        })}
      </ol>
      {reflections.slice(0, 3).map((r) => (
        <blockquote className="preview-quote" key={r.id}>
          “{r.reflection}”
          <cite>
            {r.cardName} · {new Date(r.date).toLocaleDateString()}
          </cite>
        </blockquote>
      ))}
    </>
  )
}

function RitualsPreview() {
  return (
    <>
      <p className="preview-lede">Sample liturgy — the Evening Examen.</p>
      <ol className="preview-list examen">
        <li>
          <b>Stillness.</b> Sit. Breathe until the room is quieter than the day was.
        </li>
        <li>
          <b>Gratitude.</b> Name three gifts of the day aloud, however small.
        </li>
        <li>
          <b>Review.</b> Walk the day hour by hour. Where was love kept? Where was it dropped?
        </li>
        <li>
          <b>Repair.</b> Choose one dropped thread and decide its mending before sleep.
        </li>
        <li>
          <b>Release.</b> What matters is marked. What binds is guarded. Rest.
        </li>
      </ol>
      <p>The full Ritual Library — the Covenant Anniversary Rite and the household ceremonies — is being built.</p>
    </>
  )
}

function DeckPreview() {
  const drawn = new Set(drawnCardIds())
  return (
    <>
      <p className="preview-lede">
        All twenty-four cards of the Oracle Deck of Alignment. ✦ marks a card drawn this cycle.
      </p>
      {SPHERES.map((s) => (
        <div key={s.id} className="preview-deck-sphere">
          <h4>
            {`${s.label} (${ORACLE_CARDS.filter((c) => c.sphere === s.id).length})`}
          </h4>
          <div className="preview-deck-grid">
            {ORACLE_CARDS.filter((c) => c.sphere === s.id).map((c) => (
              <figure key={c.id} className={`preview-deck-card${drawn.has(c.id) ? ' drawn' : ''}`}>
                <img src={CARD_ART[c.id] ?? SPHERE_ART[c.sphere]} alt="" loading="lazy" />
                <figcaption>
                  {c.name}
                  {drawn.has(c.id) && <span className="drawn-mark"> ✦</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}

function ProfilesPreview() {
  return (
    <>
      <p className="preview-lede">Sample Household Seal card.</p>
      <div className="preview-seal-card">
        <img className="preview-seal" src={SEAL_ART} alt="The SincerelySovereign seal" />
        <p className="preview-seal-name">The Household</p>
        <p className="preview-seal-meta">Pillar · Seal · Place in the lineage</p>
        <p className="preview-seal-line">Coming home to inheritance.</p>
      </div>
      <p>Each member of the household will hold a card like this — their pillar, their seal, their place in the lineage.</p>
    </>
  )
}

function SanctuaryPreview() {
  return (
    <>
      <p className="preview-lede">The Hearth Keeper’s peace, at a glance.</p>
      <ul className="preview-list">
        <li>
          <span className="preview-list-name">The hearth</span>
          <span className="preview-list-meta"> warmth kept, welcome ready</span>
        </li>
        <li>
          <span className="preview-list-name">The evening</span>
          <span className="preview-list-meta"> Examen before sleep</span>
        </li>
        <li>
          <span className="preview-list-name">The household</span>
          <span className="preview-list-meta"> every member in their place</span>
        </li>
      </ul>
      <p>
        The Sanctuary will be the quiet room: the Hearth Keeper’s dashboard, the evening Examen,
        and the peace of the household at a glance.
      </p>
    </>
  )
}

const BODIES: Record<PreviewId, () => React.ReactNode> = {
  journal: JournalPreview,
  rituals: RitualsPreview,
  deck: DeckPreview,
  profiles: ProfilesPreview,
  sanctuary: SanctuaryPreview,
}

/**
 * Shared PREVIEW modal (Dec 12 polish pass, Phase 3). Honest framing:
 * these chambers are still being built — the modal shows one curated
 * sample artifact, not a finished room.
 */
export default function PreviewModal({
  id,
  onClose,
}: {
  id: PreviewId
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const Body = BODIES[id]
  return (
    <div className="preview-overlay" role="presentation" onClick={onClose}>
      <div
        className="preview-modal"
        role="dialog"
        aria-modal="true"
        aria-label={TITLES[id]}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="preview-close" type="button" onClick={onClose} aria-label="Close glimpse">
          ×
        </button>
        <p className="preview-badge">Taking Form</p>
        <h3 className="preview-title">{TITLES[id]}</h3>
        <Body />
        <p className="preview-note">
          This chamber is taking form — a glimpse inside, not the finished room.
        </p>
      </div>
    </div>
  )
}
