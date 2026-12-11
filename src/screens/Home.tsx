import { TOUR_STAGES, WAYPOINTS } from '../data/journey'
import { ORACLE_CARDS, SPHERES } from '../data/deck'
import { CREED_MOTTO, FAMILY_NAME, PILLARS } from '../data/bible'

interface Props {
  goTo: (view: 'oracle' | 'bible') => void
}

export default function Home({ goTo }: Props) {
  return (
    <section className="screen home-screen">
      <div className="hero">
        <p className="hero-ember">🔥</p>
        <p className="hero-eyebrow">SincerelySovereign Tour</p>
        <h1>A Living Archive of Breath, Stone, Fire, Water, and Frequency</h1>
        <p className="hero-motto">{CREED_MOTTO}</p>
        <p className="hero-sub">
          A guided, cinematic journey that helps your family build its Family Bible — through
          mythic storytelling, reflection, and daily alignment with the Flame Guide.
        </p>
        <div className="hero-actions">
          <button className="pull-button" type="button" onClick={() => goTo('oracle')}>
            Pull Today’s Card
          </button>
          <button className="save-button" type="button" onClick={() => goTo('bible')}>
            Open the Family Bible
          </button>
        </div>
      </div>

      <div className="tour-stages">
        <h2>The Tour — Five Stages</h2>
        {TOUR_STAGES.map((s) => (
          <article className="stage-card" key={s.numeral}>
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
          </article>
        ))}
      </div>

      <div className="pillars-home">
        <h2>The Five Pillars</h2>
        <div className="entry-list">
          {PILLARS.map((p) => (
            <article className="entry-card dark-card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="entry-meta">{p.subtitle}</p>
              <p className="entry-text">{p.description}</p>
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
              <h3>{s.label}</h3>
              <p>
                {ORACLE_CARDS.filter((c) => c.sphere === s.id).length} cards — {s.blurb}
              </p>
            </div>
          ))}
        </div>
        <p className="lede bible-name">{FAMILY_NAME}</p>
      </div>
    </section>
  )
}
