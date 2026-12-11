import { TOUR_STAGES, WAYPOINTS } from '../data/journey'
import { ORACLE_CARDS, SPHERES } from '../data/deck'
import { CREED_MOTTO, FAMILY_NAME, PILLARS } from '../data/bible'
import { CHAMBER_ART, PILLAR_ART, SPHERE_ART, STAGE_ART, WAYPOINT_ART } from '../assets/art'

export type View =
  | 'home'
  | 'oracle'
  | 'journal'
  | 'bible'
  | 'rituals'
  | 'deck'
  | 'profiles'
  | 'sanctuary'
  | 'journey'

interface Props {
  goTo: (view: View) => void
}

const CHAMBERS: { id: View; title: string; blurb: string; status: string; glyph: string }[] = [
  {
    id: 'oracle',
    glyph: '✦',
    title: 'Daily Oracle',
    blurb: 'Draw from the twenty-four cards of the Oracle Deck of Alignment. No card repeats until the deck is spent.',
    status: 'Open',
  },
  {
    id: 'bible',
    glyph: '❦',
    title: 'Family Bible',
    blurb: 'Six chambers for the household record — pillars, lineage, covenants, and the living archive. Export it as one keepsake page.',
    status: 'Open',
  },
  {
    id: 'journey',
    glyph: '♜',
    title: 'The Journey',
    blurb: 'Five stages from the threshold to the sanctuary, and the four waypoints of the Desert Journey.',
    status: 'Open',
  },
  {
    id: 'journal',
    glyph: '✎',
    title: 'Journal',
    blurb: 'Every oracle draw and reflection, gathered in order.',
    status: 'Being built',
  },
  {
    id: 'rituals',
    glyph: '☾',
    title: 'Rituals',
    blurb: 'The evening Examen, the Covenant Anniversary Rite, and the household ceremonies.',
    status: 'Being built',
  },
  {
    id: 'deck',
    glyph: '❖',
    title: 'Deck',
    blurb: 'Walk all twenty-four cards sphere by sphere.',
    status: 'Being built',
  },
  {
    id: 'profiles',
    glyph: '⚜',
    title: 'Profiles',
    blurb: 'Each member of the household — their pillar, their seal, their place in the lineage.',
    status: 'Being built',
  },
  {
    id: 'sanctuary',
    glyph: '⌂',
    title: 'Sanctuary',
    blurb: 'The quiet room: the Hearth Keeper’s dashboard and the peace of the household at a glance.',
    status: 'Being built',
  },
]

/**
 * Home is the library: the chambers of one identity, then the pillars
 * and the deck beneath. The profile header above it (cover, seal, bio,
 * actions, stats) lives in App.tsx.
 */
export default function Home({ goTo }: Props) {
  return (
    <section className="screen home-screen">
      <p className="home-motto">{CREED_MOTTO}</p>

      <div className="chamber-library">
        <h2>The Chambers</h2>
        <div className="chamber-grid">
          {CHAMBERS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chamber-card"
              onClick={() => goTo(c.id)}
            >
              <span className="chamber-art-wrap">
                <img className="chamber-art" src={CHAMBER_ART[c.id]} alt="" loading="lazy" />
              </span>
              <span className="chamber-body">
                <span className="chamber-medallion" aria-hidden="true">{c.glyph}</span>
                <span className="chamber-status">{c.status}</span>
                <span className="chamber-title">{c.title}</span>
                <span className="chamber-blurb">{c.blurb}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="pillars-home">
        <h2>The Five Household Pillars</h2>
        <div className="entry-list">
          {PILLARS.map((p) => (
            <article className="entry-card dark-card" key={p.id}>
              <span className="plate-art-wrap">
                <img className="plate-art pillar-art" src={PILLAR_ART[p.id]} alt="" loading="lazy" />
              </span>
              <div className="plate-body">
                <h3>{p.name}</h3>
                <p className="entry-meta">{p.subtitle}</p>
                <p className="entry-text">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="deck-home">
        <h2>The Oracle Deck of Alignment</h2>
        <p className="lede">
          {ORACLE_CARDS.length} cards in four spheres. Draw one each day from the Daily Oracle —
          no card repeats until the deck is spent.
        </p>
        <div className="spheres">
          {SPHERES.map((s) => (
            <div className="sphere-card" key={s.id}>
              <span className="plate-art-wrap">
                <img className="plate-art sphere-art" src={SPHERE_ART[s.id]} alt="" loading="lazy" />
              </span>
              <div className="plate-body">
                <h3>{s.label}</h3>
                <p>
                  {ORACLE_CARDS.filter((c) => c.sphere === s.id).length} cards — {s.blurb}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="lede bible-name">{FAMILY_NAME}</p>
      </div>
    </section>
  )
}

/** The Journey tab: the five stages and the Desert Journey waypoints. */
export function Journey() {
  return (
    <section className="screen journey-screen">
      <div className="tour-stages">
        <h2>The Tour — Five Stages</h2>
        {TOUR_STAGES.map((s) => (
          <article className="stage-card" key={s.numeral}>
            <img className="stage-art" src={STAGE_ART[s.numeral]} alt="" loading="lazy" />
            <p className="stage-numeral">{s.numeral}</p>
            <div>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="waypoints">
        <h2>Stage II — The Desert Journey</h2>
        <p className="lede">
          Four waypoints. The wilderness strips away all falsehood — walk with honest steps.
        </p>
        {WAYPOINTS.map((w) => (
          <article className="waypoint-card" key={w.id}>
            <span className="plate-art-wrap">
              <img className="plate-art waypoint-art" src={WAYPOINT_ART[String(w.id)]} alt="" loading="lazy" />
            </span>
            <div className="waypoint-body">
            <h3>
              {w.id}. {w.title}
            </h3>
            <p className="waypoint-subtitle">{w.subtitle}</p>
            {w.storyText.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="flame-whisper">
              <b>Flame Guide:</b> “{w.flameWhisper}”
            </p>
            <p>
              <b>Reflect:</b> {w.reflectionPrompt}
            </p>
            <p className="pillar-gift">Pillar gifted: {w.pillarGift}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
