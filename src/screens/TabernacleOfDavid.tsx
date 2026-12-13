import { useEffect, useState } from 'react'
import { TABERNACLE_CHAMBERS, MIX_PHILOSOPHY, COURSE_HOUSES, DAVIDIC_MARKS, NOW_SOUNDING } from '../data/tabernacle'
import { CARD_ART } from '../assets/cardArt'
import { CHAMBER_ART, CONTESTED_HEIR_COVER_ART } from '../assets/art'

/**
 * The Tabernacle of David — the sound chamber beside the Bedtime
 * Sanctuary. Seven chambers walked Outer Court → Holy of Holies,
 * and the 24 courses of 288 singers keeping the unbroken sound:
 * the elder pattern of the Sanctuary's 72-station guard.
 * No veil. Music, not sacrifice.
 *
 * Hero art is Micah's own Tabernacle painting, generated in
 * Gemini from Reign's prompt, December 12, 2026.
 */
function fmtHour(h: number): string {
  const ap = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:00 ${ap}`
}

export default function TabernacleOfDavid() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 20000)
    return () => window.clearInterval(t)
  }, [])
  const course = now.getHours() + 1
  const house = COURSE_HOUSES[(course - 1) % 3]
  const nextCourse = (course % 24) + 1

  const [step, setStep] = useState(0)
  const chamber = TABERNACLE_CHAMBERS[step]
  const [track, setTrack] = useState(NOW_SOUNDING.tracks[0])

  return (
    <section className="screen sanctuary-screen tabernacle-screen">
      <h1>Tabernacle of David</h1>
      <p className="lede">
        David’s tabernacle was not a building — it was a sound. No veil, no barrier, no ritual
        gatekeeping: the Ark in the open, and music day and night. Sound replaced sacrifice.
        Walk the seven chambers, from the gathering pulse to the throne room.
      </p>

      <div className="sanctuary-hero">
        <img src={CHAMBER_ART['tabernacle']} alt="The Tabernacle of David — the Ark unveiled, musicians in a circle, bells overhead" />
        <div className="oracle-trim" />
        <div className="oracle-scrim" />
        <div className="oracle-cartouche">
          <p className="oracle-sphere">The Sound Chamber · No Veil</p>
          <h3 className="oracle-name">The Tabernacle of David</h3>
        </div>
      </div>

      <div className="watch-now">
        <p className="watch-eyebrow">
          Singing now · {fmtHour(now.getHours())} – {fmtHour((now.getHours() + 1) % 24)}
        </p>
        <h2 className="watch-name">Course {course} of 24</h2>
        <p className="watch-meta">
          House of {house} · twelve voices of the 288 · 1 Chronicles 25
        </p>
        <p className="watch-form">Harps, lyres, and cymbals — prophesying in song.</p>
        <p className="watch-duty">
          David set 288 trained singers in twenty-four courses, and the sound never stopped.
          The Bedtime Sanctuary keeps the same pattern in another key: seventy-two guardians,
          twenty minutes a station. Courses by day and night; stations through the dark. One
          unbroken watch, two rooms.
        </p>
        <p className="watch-next">
          Next course: {nextCourse} at {fmtHour((now.getHours() + 1) % 24)}
        </p>
      </div>

      <div className="now-sounding">
        <h2 className="sanctuary-h">Now Sounding in the Tabernacle</h2>
        <p className="now-sounding-meta">
          {NOW_SOUNDING.album} · {NOW_SOUNDING.artist} · {NOW_SOUNDING.released} ·{' '}
          <a href={NOW_SOUNDING.albumUrl} target="_blank" rel="noreferrer">
            full album on Suno
          </a>
        </p>
        <img
          className="song-cover"
          src={CONTESTED_HEIR_COVER_ART}
          alt="Contested Heir cover — Micah in ceremonial robes, hand over heart, beside the scroll, shofar, and altar fire"
          loading="lazy"
        />
        {/* One lazy Suno embed at a time; availability is Suno-dependent,
            so each track also links out to its Suno page. */}
        <iframe
          key={track.id}
          className="suno-frame"
          src={`https://suno.com/embed/${track.id}`}
          title={`${track.title} — ${NOW_SOUNDING.artist} on Suno`}
          allow="autoplay; encrypted-media; fullscreen"
          loading="lazy"
        />
        <ol className="track-list" aria-label={`${NOW_SOUNDING.album} track list`}>
          {NOW_SOUNDING.tracks.map((t) => (
            <li key={t.id} className={t.id === track.id ? 'track-on' : undefined}>
              <button
                type="button"
                className="track-play"
                aria-current={t.id === track.id ? 'true' : undefined}
                onClick={() => setTrack(t)}
              >
                <span className="track-n">{t.n}</span>
                {t.title}
              </button>
              <span className="track-dur">{t.duration}</span>
              <a
                className="track-out"
                href={`https://suno.com/song/${t.id}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.title} on Suno`}
              >
                Suno ↗
              </a>
            </li>
          ))}
        </ol>
      </div>

      <h2 className="sanctuary-h">Walk the Seven Chambers</h2>
      <p className="lede">
        Each chamber is a section of the Tabernacle, a movement of worship, and a way of mixing
        sound. Enter at the Outer Court. End at the Ark.
      </p>

      <ol className="walk-path" aria-label="The seven chambers">
        {TABERNACLE_CHAMBERS.map((c, i) => (
          <li key={c.n}>
            <button
              type="button"
              className={`walk-step${i === step ? ' walk-on' : ''}${i < step ? ' walk-done' : ''}`}
              aria-current={i === step ? 'step' : undefined}
              onClick={() => setStep(i)}
            >
              <span className="walk-numeral">{c.numeral}</span>
              <span className="walk-name">{c.name.replace(/^The /, '')}</span>
            </button>
          </li>
        ))}
      </ol>

      <article className="chamber-walk" key={chamber.n}>
        <div className="chamber-walk-art">
          <img src={CARD_ART[chamber.art]} alt={chamber.artName} loading="lazy" />
          <div className="oracle-trim" />
          <div className="oracle-scrim" />
          <div className="oracle-cartouche">
            <p className="oracle-sphere">
              Chamber {chamber.numeral} · {chamber.movement}
            </p>
            <h3 className="oracle-name">{chamber.name}</h3>
          </div>
        </div>
        <div className="chamber-walk-body">
          <p className="watch-form">{chamber.purpose}</p>
          <h3 className="walk-label">Mix Focus</h3>
          <ul className="walk-list">
            {chamber.mixFocus.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h3 className="walk-label">Textures</h3>
          <ul className="walk-list">
            {chamber.textures.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="long-meaning">{chamber.symbolism}</p>
          <p className="walk-art-note">Painting: {chamber.artName}</p>
        </div>
      </article>

      <div className="walk-nav">
        <button
          type="button"
          className="save-button"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          ← Back
        </button>
        {step < TABERNACLE_CHAMBERS.length - 1 ? (
          <button type="button" className="pull-button" onClick={() => setStep(step + 1)}>
            Enter {TABERNACLE_CHAMBERS[step + 1].name} →
          </button>
        ) : (
          <button type="button" className="pull-button" onClick={() => setStep(0)}>
            Begin Again at the Gate
          </button>
        )}
      </div>

      <div className="meaning-panel sanctuary-panel">
        <p className="short-meaning">The Mix Philosophy</p>
        <p className="long-meaning mix-line">
          {MIX_PHILOSOPHY.map((m) => `${m.chamber} → ${m.gift}`).join('  ·  ')}
        </p>
        <p className="long-meaning">
          Each movement shifts the frequency spectrum, the emotional tone, and the identity of
          the sound — rhythm at the gate, glory at the Ark. This is architecture you walk
          through with your ears.
        </p>
      </div>

      <h2 className="sanctuary-h">The Marks of David’s Sound</h2>
      <div className="psalm-grid">
        {DAVIDIC_MARKS.map((m) => (
          <div className="psalm-card" key={m.word}>
            <h3>{m.word}</h3>
            <p>{m.line}</p>
          </div>
        ))}
      </div>

      <div className="meaning-panel sanctuary-panel">
        <p className="short-meaning">“God is enthroned on the praises of His people.”</p>
        <p className="long-meaning">
          Moses’ tabernacle had veils, restrictions, and a priestly hierarchy. David’s had an
          open tent, a visible Ark, and anyone could come near. The offering was not an animal
          on an altar — it was a heart in full expression: crying, shouting, dancing, lament,
          joy, prophecy, spontaneous melody. Heart over technique. Presence over perfection.
          Truth over tradition.
        </p>
        <p className="long-meaning">
          If you build it, they will come. So we built it — a room where the sound does not
          stop, beside the room where the guard does not sleep.
        </p>
      </div>
    </section>
  )
}
