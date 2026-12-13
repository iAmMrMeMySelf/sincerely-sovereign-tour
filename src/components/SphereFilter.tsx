import { useState } from 'react'
import type { Sphere } from '../types'
import { ORACLE_CARDS, SPHERES } from '../data/deck'
import { SPHERE_ART } from '../assets/art'
import { CARD_ART } from '../assets/cardArt'
import { drawnCardIds } from '../lib/store'

/**
 * Interactive sphere filter (Dec 12 polish pass, Phase 2): the four
 * sphere plates are buttons. Tapping one opens an inline drawer
 * listing that sphere's cards; a gold ✦ marks cards already drawn
 * in the current cycle (live localStorage state).
 */
export default function SphereFilter({ withArt = true }: { withArt?: boolean }) {
  const [open, setOpen] = useState<Sphere | null>(null)
  const drawn = new Set(drawnCardIds())
  const openSphere = SPHERES.find((s) => s.id === open)

  return (
    <div className="sphere-filter">
      <div className="spheres" role="group" aria-label="Filter the deck by sphere">
        {SPHERES.map((s) => {
          const count = ORACLE_CARDS.filter((c) => c.sphere === s.id).length
          const isOpen = open === s.id
          return (
            <button
              key={s.id}
              type="button"
              className={`sphere-card sphere-button reveal${isOpen ? ' open' : ''}`}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : s.id)}
            >
              {withArt && (
                <span className="plate-art-wrap">
                  <img className="plate-art sphere-art" src={SPHERE_ART[s.id]} alt="" loading="lazy" />
                </span>
              )}
              <span className="plate-body sphere-body">
                <span className="sphere-title">
                  {`${s.label} (${count})`}
                </span>
                <span className="sphere-blurb">
                  {count} cards — {s.blurb}
                </span>
                <span className="sphere-toggle">{isOpen ? 'Close ✦' : 'View cards ✦'}</span>
              </span>
            </button>
          )
        })}
      </div>

      {openSphere && (
        <div className="sphere-drawer" aria-label={`${openSphere.label} cards`}>
          <h3 className="sphere-drawer-title">
            {openSphere.label} — {ORACLE_CARDS.filter((c) => c.sphere === openSphere.id).length} cards
          </h3>
          {/* Sample spread: the sphere's first two cards with art and
              proverb, so a visitor hears the deck's voice before
              committing to a draw. */}
          <div className="sphere-samples">
            {ORACLE_CARDS.filter((c) => c.sphere === openSphere.id)
              .slice(0, 2)
              .map((c) => (
                <figure className="sphere-sample" key={c.id}>
                  <img
                    src={CARD_ART[c.id] ?? SPHERE_ART[c.sphere]}
                    alt={`${c.name} — ${c.archetype}`}
                    loading="lazy"
                  />
                  <figcaption>
                    <span className="sphere-sample-name">{c.name}</span>
                    <span className="sphere-sample-archetype">{c.archetype}</span>
                    <span className="sphere-sample-meaning">“{c.shortMeaning}”</span>
                  </figcaption>
                </figure>
              ))}
          </div>
          <ul className="sphere-card-list">
            {ORACLE_CARDS.filter((c) => c.sphere === openSphere.id).map((c) => (
              <li key={c.id} className={drawn.has(c.id) ? 'drawn' : undefined}>
                <span className="sphere-card-name">{c.name}</span>
                <span className="sphere-card-archetype">{c.archetype}</span>
                {drawn.has(c.id) && (
                  <span className="drawn-mark" title="Drawn this cycle" aria-label="drawn this cycle">
                    ✦
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="sphere-drawer-note">✦ marks a card already drawn in this cycle.</p>
        </div>
      )}
    </div>
  )
}
