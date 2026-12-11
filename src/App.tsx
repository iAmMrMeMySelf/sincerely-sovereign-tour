import { useState } from 'react'
import Home from './screens/Home'
import DailyOracle from './screens/DailyOracle'
import FamilyBible from './screens/FamilyBible'
import ComingSoon from './components/ComingSoon'

type View =
  | 'home'
  | 'oracle'
  | 'journal'
  | 'bible'
  | 'rituals'
  | 'deck'
  | 'profiles'
  | 'sanctuary'

const NAV: { id: View; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'oracle', label: 'Oracle' },
  { id: 'journal', label: 'Journal' },
  { id: 'bible', label: 'Family Bible' },
  { id: 'rituals', label: 'Rituals' },
  { id: 'deck', label: 'Deck' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'sanctuary', label: 'Sanctuary' },
]

/**
 * Clean rebuild, December 2026. State-based navigation on purpose:
 * a static GitHub Pages site has no server to resolve deep links, so
 * there is no router — the app is one page with eight views.
 */
export default function App() {
  const [view, setView] = useState<View>('home')

  return (
    <div className="app-container">
      <nav className="nav-bar" aria-label="Main navigation">
        <span className="nav-brand">🔥 SincerelySovereign</span>
        {NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link${view === item.id ? ' active' : ''}`}
            aria-current={view === item.id ? 'page' : undefined}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main>
        {view === 'home' && <Home goTo={(v) => setView(v)} />}
        {view === 'oracle' && <DailyOracle />}
        {view === 'bible' && <FamilyBible />}
        {view === 'journal' && (
          <ComingSoon
            title="Journal"
            body="The Journal will gather your daily reflections in one place — every oracle draw, every note, in order."
          />
        )}
        {view === 'rituals' && (
          <ComingSoon
            title="Rituals"
            body="The Ritual Library will hold the evening Examen, the Covenant Anniversary Rite, and the household ceremonies."
          />
        )}
        {view === 'deck' && (
          <ComingSoon
            title="Deck"
            body="The Deck Browser will let you walk through all twenty-four cards of the Oracle Deck of Alignment, sphere by sphere. Until then, the cards live in the Daily Oracle — draw one and meet them one at a time."
          />
        )}
        {view === 'profiles' && (
          <ComingSoon
            title="Profiles"
            body="Profiles will hold each member of the household — their pillar, their seal, their place in the lineage."
          />
        )}
        {view === 'sanctuary' && (
          <ComingSoon
            title="Sanctuary"
            body="The Sanctuary will be the quiet room: the Hearth Keeper's dashboard, the evening Examen, and the peace of the household at a glance."
          />
        )}
      </main>

      <footer className="app-footer">
        SincerelySovereign Tour — What matters is marked. What binds is guarded.
      </footer>
    </div>
  )
}
