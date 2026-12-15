import { useState } from 'react'
import { TOUR_STAGES, WAYPOINTS } from '../data/journey'
import { ORACLE_CARDS } from '../data/deck'
import { CREED_MOTTO, FAMILY_NAME, PILLARS } from '../data/bible'
import { CHAMBER_ART, PILLAR_ART, SEAL_ART, STAGE_ART, WAYPOINT_ART, WHOLE_TRUTH_COVER_ART } from '../assets/art'
import SphereFilter from '../components/SphereFilter'
import PreviewModal, { type PreviewId } from '../components/PreviewModal'

export type View =
  | 'home'
  | 'oracle'
  | 'journal'
  | 'bible'
  | 'rituals'
  | 'tabernacle'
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
    status: 'Enter',
  },
  {
    id: 'bible',
    glyph: '❦',
    title: 'Family Bible',
    blurb: 'Six chambers for the household record — pillars, lineage, covenants, and the living archive. Export it as one keepsake page.',
    status: 'Enter',
  },
  {
    id: 'journey',
    glyph: '♜',
    title: 'The Journey',
    blurb: 'Five stages from the threshold to the sanctuary, and the four waypoints of the Desert Journey.',
    status: 'Enter',
  },
  {
    id: 'rituals',
    glyph: '☾',
    title: 'Rituals',
    blurb: 'The Bedtime Sanctuary — the 72 Angelic Guard on watch around the clock.',
    status: 'Enter',
  },
  {
    id: 'tabernacle',
    glyph: '♫',
    title: 'Tabernacle of David',
    blurb: 'The sound chamber — seven chambers walked from the Outer Court to the Holy of Holies. No veil; music, not sacrifice.',
    status: 'Enter',
  },
  {
    id: 'journal',
    glyph: '✎',
    title: 'Journal',
    blurb: 'Every oracle draw and reflection, gathered in order.',
    status: 'Taking Form',
  },
  {
    id: 'deck',
    glyph: '❖',
    title: 'Deck',
    blurb: 'Walk all twenty-four cards sphere by sphere.',
    status: 'Taking Form',
  },
  {
    id: 'profiles',
    glyph: '⚜',
    title: 'Profiles',
    blurb: 'Each member of the household — their pillar, their seal, their place in the lineage.',
    status: 'Taking Form',
  },
  {
    id: 'sanctuary',
    glyph: '⌂',
    title: 'Sanctuary',
    blurb: 'The quiet room: the Hearth Keeper’s dashboard and the peace of the household at a glance.',
    status: 'Taking Form',
  },
]

/**
 * Home is the library: the chambers of one identity, then the pillars
 * and the deck beneath. The profile header above it (cover, seal, bio,
 * actions, stats) lives in App.tsx.
 */
const PREVIEW_IDS: PreviewId[] = ['journal', 'deck', 'profiles', 'sanctuary']

export default function Home({ goTo }: Props) {
  const [preview, setPreview] = useState<PreviewId | null>(null)
  return (
    <section className="screen home-screen">
      <p className="home-motto">{CREED_MOTTO}</p>

      {/* The threshold song: tap-to-play, never autoplay. One lazy
          Suno embed, same pattern as the Tabernacle album, with a
          link out to Suno as fallback. */}
      <div className="now-sounding door-sounding">
        <h2 className="sanctuary-h">♫ Now Sounding in the House</h2>
        <p className="hear-codex">Hear the Codex — the writing is doctrine, the practice embodies it, the archive remembers it, the music carries it.</p>
        <p className="now-sounding-meta">
          The Whole Truth · SincerelySovereign · 3:33 · tap to play ·{' '}
          <a href="https://suno.com/s/Tw67k3MWEMMKRhz2" target="_blank" rel="noreferrer">
            on Suno ↗
          </a>
        </p>
        <img
          className="song-cover"
          src={WHOLE_TRUTH_COVER_ART}
          alt="The Whole Truth cover — a momma bear standing over broken chains, her cub sheltered behind her"
          loading="lazy"
        />
        <div className="suno-shell">
          <iframe
            className="suno-frame"
            src="https://suno.com/embed/379df4fc-bf24-41c0-8d75-b6cd823bdaee"
            title="The Whole Truth — SincerelySovereign on Suno"
            allow="encrypted-media; fullscreen"
            loading="lazy"
          />
        </div>
        <p className="tabernacle-door">
          <button type="button" className="save-button ghost-button" onClick={() => goTo('tabernacle')}>
            Enter the Tabernacle →
          </button>
        </p>
      </div>

      <div className="chamber-library" id="chambers">
        <h2>Chambers You May Enter</h2>
        <p className="chambers-legend">
          The House is open. Begin with today’s card, then wander — nothing here needs an
          account.
        </p>
        <div className="chamber-grid">
          {CHAMBERS.filter((c) => c.status === 'Enter').map((c) => (
            <button
              key={c.id}
              type="button"
              className="chamber-card art-plate reveal"
              onClick={() => goTo(c.id)}
            >
              <img className="plate-bg" src={CHAMBER_ART[c.id]} alt="" loading="lazy" />
              <span className="plate-scrim" aria-hidden="true" />
              <span className="chamber-body plate-content">
                <span className="chamber-medallion" aria-hidden="true">{c.glyph}</span>
                <span className="chamber-status">{c.status}</span>
                <span className="chamber-title">{c.title}</span>
                <span className="chamber-blurb">{c.blurb}</span>
              </span>
            </button>
          ))}
        </div>
        <h2>Chambers Taking Form</h2>
        <p className="chambers-legend">
          Additional rooms continue to emerge — tap one for a glimpse inside.
        </p>
        <div className="chamber-grid">
          {CHAMBERS.filter((c) => c.status === 'Taking Form').map((c) => (
            <button
              key={c.id}
              type="button"
              className="chamber-card art-plate reveal"
              onClick={() => setPreview(c.id as PreviewId)}
            >
              <img className="plate-bg" src={CHAMBER_ART[c.id]} alt="" loading="lazy" />
              <span className="plate-scrim" aria-hidden="true" />
              <span className="chamber-body plate-content">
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
        <p className="pillars-bridge">
          The Twelve Codex Pillars are the architecture; these five are their daily domestic
          practice — how the Codex is lived at the hearth, one ordinary day at a time.
        </p>
        <div className="entry-list">
          {PILLARS.map((p) => (
            <article className="entry-card dark-card art-plate pillar-plate reveal" key={p.id}>
              <img className="plate-bg" src={PILLAR_ART[p.id]} alt="" loading="lazy" />
              <span className="plate-scrim" aria-hidden="true" />
              <div className="plate-body plate-content">
                <h3>{p.name}</h3>
                <p className="entry-meta">{p.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="covenant-door">
          <button type="button" className="save-button ghost-button" onClick={() => goTo('bible')}>
            Read the Household Covenant →
          </button>
        </p>
      </div>

      <div className="deck-home">
        <h2>The Oracle Deck of Alignment</h2>
        <p className="lede">
          {ORACLE_CARDS.length} cards in four spheres. Draw one each day from the Daily Oracle —
          no card repeats until the deck is spent.
        </p>
        <SphereFilter />
        <div className="colophon-head">
          <img className="colophon-seal" src={SEAL_ART} alt="" aria-hidden="true" />
          <p className="bible-name">{FAMILY_NAME}</p>
        </div>
      </div>
      {preview && <PreviewModal id={preview} onClose={() => setPreview(null)} />}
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
