import { useState } from 'react'
import Home, { Journey, type View } from './screens/Home'
import DailyOracle from './screens/DailyOracle'
import FamilyBible from './screens/FamilyBible'
import BedtimeSanctuary from './screens/BedtimeSanctuary'
import TabernacleOfDavid from './screens/TabernacleOfDavid'
import ComingSoon from './components/ComingSoon'
import { useReveal } from './lib/useReveal'
import { COVER_ART, SEAL_ART } from './assets/art'

const TABS: { id: View; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'oracle', label: 'Oracle' },
  { id: 'bible', label: 'Bible' },
  { id: 'journey', label: 'Journey' },
]

/**
 * Clean rebuild, December 2026. State-based navigation on purpose:
 * a static GitHub Pages site has no server to resolve deep links, so
 * there is no router — the app is one page with chamber views.
 *
 * December 11, 2026 redesign (Micah's brief): Flow-profile architecture —
 * cinematic cover, circular seal overlapping it, dominant identity, bio,
 * primary actions, stats strip, tabbed chambers — in the black, gold,
 * and ivory SincerelySovereign visual language. Same sanctuary,
 * better doorway.
 */
export default function App() {
  const [view, setView] = useState<View>('home')
  const activeTab: View = TABS.some((t) => t.id === view) ? view : 'home'
  useReveal(view)

  return (
    <div className="app-container">
      <header className="profile-head">
        <div className="profile-cover">
          <img src={COVER_ART} alt="The marble hall of the Sovereign Universe" />
        </div>
        <div className="profile-identity">
          <img
            className="profile-seal"
            src={SEAL_ART}
            alt="The SincerelySovereign seal — a golden S beneath a crown, flanked by a crescent and a wing"
          />
          <h1 className="profile-name">SincerelySovereign</h1>
          <p className="profile-bio">
            Coming home to inheritance. No longer orphaned or earning. I am heir by birth,
            restored to Love. My work is remembrance — ceremonial sound, sovereign identity, and
            the human journey of becoming. iAm Me. Sincerely Sovereign.
          </p>
          <p className="doorway-plain">
            A living household archive for remembering who we are, practicing how we love, and
            preserving what we leave behind.
          </p>
          <div className="profile-actions">
            <button className="pull-button" type="button" onClick={() => setView('oracle')}>
              Pull Today’s Card
            </button>
            <button className="save-button ghost-button" type="button" onClick={() => setView('bible')}>
              Enter the Family Bible
            </button>
          </div>
          <p className="onboarding-note">
            No login, nothing to install. Pull one card, consider one truth, record one
            reflection — and as you go deeper, your reflections become part of the larger
            household record.
          </p>
          <div className="stats-strip" aria-label="The archive at a glance">
            <div className="stat">
              <span className="stat-number">24</span>
              <span className="stat-label">Oracle Cards</span>
            </div>
            <div className="stat">
              <span className="stat-number">12</span>
              <span className="stat-label">Codex Pillars</span>
            </div>
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Living Archive</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="tab-bar" aria-label="Chambers">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-link${activeTab === tab.id ? ' active' : ''}`}
            aria-current={activeTab === tab.id ? 'page' : undefined}
            onClick={() => setView(tab.id)}
          >
            {tab.label}
          </button>
        ))}
        <button
          type="button"
          className="tab-link"
          onClick={() => {
            setView('home')
            window.setTimeout(
              () => document.getElementById('chambers')?.scrollIntoView({ behavior: 'smooth' }),
              60,
            )
          }}
        >
          More
        </button>
      </nav>

      <main>
        {view === 'home' && <Home goTo={setView} />}
        {view === 'oracle' && <DailyOracle />}
        {view === 'bible' && <FamilyBible />}
        {view === 'journey' && <Journey />}
        {view === 'journal' && (
          <ComingSoon
            title="Journal"
            body="The Journal will gather your daily reflections in one place — every oracle draw, every note, in order."
          />
        )}
        {view === 'rituals' && <BedtimeSanctuary />}
        {view === 'tabernacle' && <TabernacleOfDavid />}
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
        <p className="footer-motto">Same sanctuary. Better doorway.</p>
        <p className="footer-attribution">
          SincerelySovereign Tour — What matters is marked. What binds is guarded.
        </p>
      </footer>
    </div>
  )
}
