import { useEffect, useState } from 'react'
import { GUARDIANS, CHOIR_DUTY } from '../data/guardians'
import { CARD_ART } from '../assets/cardArt'

/**
 * The Bedtime Sanctuary — the Rituals chamber built out.
 * The 72 Angelic Guard hold 20-minute stations around the clock;
 * the ring shows who is on watch right now, eagle-nest style:
 * peer in any hour and the sanctuary is awake.
 */
function stationNow(d: Date): number {
  return Math.floor((d.getHours() * 60 + d.getMinutes()) / 20)
}

function fmt(mins: number): string {
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  const ap = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${ap}`
}

export default function BedtimeSanctuary() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 20000)
    return () => window.clearInterval(t)
  }, [])
  const idx = stationNow(now)
  const current = GUARDIANS[idx]
  const next = GUARDIANS[(idx + 1) % 72]
  const duty = CHOIR_DUTY[current.choir]

  return (
    <section className="screen sanctuary-screen">
      <h1>Bedtime Sanctuary</h1>
      <p className="lede">
        Seventy-two guardians hold the perimeter of the night — and the day. Each takes a
        twenty-minute station; together they cover the whole turning of the clock. Peer in at
        any hour: the watch is awake, angels coming and going in their forms.
      </p>

      <div className="sanctuary-hero">
        <img src={CARD_ART['card-10']} alt="The Bedtime Shield" />
        <div className="oracle-trim" />
        <div className="oracle-scrim" />
        <div className="oracle-cartouche">
          <p className="oracle-sphere">Stewardship · The Night Watch</p>
          <h3 className="oracle-name">The 72 Angelic Guard</h3>
        </div>
      </div>

      <div className="watch-now">
        <p className="watch-eyebrow">On watch now · {fmt(idx * 20)} – {fmt(idx * 20 + 20)}</p>
        <h2 className="watch-name">{current.name}</h2>
        <p className="watch-meta">
          Station {current.n} of 72 · Choir of the {current.choir} · {current.psalm}
        </p>
        <p className="watch-form">{duty.form}</p>
        <p className="watch-duty">{duty.duty}</p>
        <p className="watch-next">
          Next station: {next.name} at {fmt(((idx + 1) % 72) * 20)}
        </p>
      </div>

      <svg className="guard-ring" viewBox="0 0 200 200" role="img" aria-label="The ring of 72 stations">
        <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(200,168,110,0.35)" strokeWidth="1" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="rgba(200,168,110,0.2)" strokeWidth="1" />
        {GUARDIANS.map((g, i) => {
          const a = (i / 72) * Math.PI * 2 - Math.PI / 2
          const x = 100 + 86 * Math.cos(a)
          const y = 100 + 86 * Math.sin(a)
          const on = i === idx
          return (
            <circle
              key={g.n}
              cx={x}
              cy={y}
              r={on ? 5 : 2.2}
              fill={on ? '#fde68a' : 'rgba(200,168,110,0.55)'}
              className={on ? 'ring-on' : ''}
            >
              <title>{`${g.n}. ${g.name} — ${fmt(i * 20)}`}</title>
            </circle>
          )
        })}
        <text x="100" y="96" textAnchor="middle" className="ring-center-name">
          {current.name}
        </text>
        <text x="100" y="112" textAnchor="middle" className="ring-center-sub">
          {current.choir}
        </text>
      </svg>
      <p className="ring-caption">
        The ring of seventy-two stations. The bright flame is the guardian on watch this moment.
      </p>

      <div className="meaning-panel sanctuary-panel">
        <p className="short-meaning">
          “The Ring is sealed. No darkness may pass the 72 without facing all 72.”
        </p>
        <p className="long-meaning">
          Speaking a Name activates its guardian. Speaking all seventy-two ignites the entire
          ring. The names are drawn from Exodus 14:19–21 — three verses of seventy-two letters
          each, read column by column — the night the angel of God moved behind the camp and
          stood between Israel and the army, cloud and darkness to one side, light by night to
          the other.
        </p>
      </div>

      <h2 className="sanctuary-h">The Four Psalms Arsenal</h2>
      <div className="psalm-grid">
        <div className="psalm-card">
          <h3>Psalm 91 — The Fortress</h3>
          <p>Full-spectrum shield. Deploys angelic assignments line by line. Spoken at the threshold of sleep.</p>
        </div>
        <div className="psalm-card">
          <h3>Psalm 121 — The Watcher</h3>
          <p>Commissions the guardians of every direction — neither slumbers nor sleeps.</p>
        </div>
        <div className="psalm-card">
          <h3>Psalm 27 — The Fortress of Light</h3>
          <p>Counter-fear. Dissolves interior dread and steadies the posture of the soul.</p>
        </div>
        <div className="psalm-card">
          <h3>Psalm 46 — The Unshakeable Ground</h3>
          <p>Ground-sealing. “Be still” spoken as an act of force, not passivity.</p>
        </div>
      </div>

      <h2 className="sanctuary-h">The Roster of the Watch</h2>
      <p className="lede">
        Nine choirs of eight. Every guardian keeps the same station every day — the shift never
        changes, only the sleeper does.
      </p>
      {Object.keys(CHOIR_DUTY).map((choir) => (
        <div key={choir} className="choir-block">
          <h3>
            Choir of the {choir}
          </h3>
          <p className="choir-duty">
            {CHOIR_DUTY[choir].form}. {CHOIR_DUTY[choir].duty}
          </p>
          <ul className="roster">
            {GUARDIANS.filter((g) => g.choir === choir).map((g) => (
              <li key={g.n} className={g.n === current.n ? 'roster-on' : ''}>
                <span className="roster-n">{g.n}</span>
                <span className="roster-name">{g.name}</span>
                <span className="roster-time">
                  {fmt((g.n - 1) * 20)} – {fmt(g.n * 20)}
                </span>
                <span className="roster-psalm">{g.psalm}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="meaning-panel sanctuary-panel">
        <p className="short-meaning">The Evening Examen</p>
        <p className="long-meaning">
          Before sleep, walk the day once more in the light: What was given? Where did I stand
          sovereign? Where did I hand my peace away? What do I carry into tomorrow — and what
          do I set down at the threshold, with my shoes, outside the sanctuary of rest?
        </p>
        <p className="long-meaning">
          “Blessings spoken over a sleeping child outlive stone monuments.”
        </p>
      </div>
    </section>
  )
}
