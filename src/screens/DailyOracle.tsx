import { useState } from 'react'
import type { OracleCard } from '../types'
import { cardById, ORACLE_CARDS } from '../data/deck'
import SphereFilter from '../components/SphereFilter'
import {
  currentDrawnCardId,
  deckRemainingCount,
  drawNextCard,
  saveReflection,
  uid,
} from '../lib/store'
import OracleCardView from '../components/OracleCardView'

export default function DailyOracle() {
  const [card, setCard] = useState<OracleCard | null>(() => {
    const id = currentDrawnCardId()
    return id ? (cardById(id) ?? null) : null
  })
  const [flipped, setFlipped] = useState<boolean>(() => currentDrawnCardId() !== null)
  const [reflection, setReflection] = useState('')
  const [savedNote, setSavedNote] = useState('')
  const [remaining, setRemaining] = useState<number>(() => deckRemainingCount())
  const [cycleNote, setCycleNote] = useState('')

  function reveal(id: string, reshuffled: boolean) {
    const next = cardById(id)
    if (!next) return
    setCard(next)
    setFlipped(false)
    setReflection('')
    setSavedNote('')
    setRemaining(deckRemainingCount())
    setCycleNote(
      reshuffled
        ? 'The deck is spent — it has been shuffled anew. All 24 cards are in the draw again.'
        : '',
    )
    window.setTimeout(() => setFlipped(true), 80)
  }

  function handlePull() {
    const { cardId, reshuffled } = drawNextCard()
    reveal(cardId, reshuffled)
  }

  function handleShare() {
    if (!card) return
    if (!reflection.trim()) {
      setSavedNote('Write a reflection first — even one line — then share it.')
      return
    }
    saveReflection({
      id: uid(),
      cardId: card.id,
      cardName: card.name,
      sphere: card.sphere,
      reflection: reflection.trim(),
      date: new Date().toISOString(),
    })
    setReflection('')
    setSavedNote(`Saved to the Family Bible — ${card.name}, ${new Date().toLocaleDateString()}.`)
  }

  return (
    <section className="screen oracle-screen">
      <h1>Daily Oracle</h1>
      <p className="lede">
        Draw an ember from the deck of twenty-four. The cards do not predict an unchangeable
        fate; they mirror the posture of your soul.
      </p>

      <div className="deck-progress">
        <div
          className="deck-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={ORACLE_CARDS.length}
          aria-valuenow={ORACLE_CARDS.length - remaining}
          aria-label="Cards drawn this cycle"
        >
          <div
            className="deck-progress-bar"
            style={{ width: `${((ORACLE_CARDS.length - remaining) / ORACLE_CARDS.length) * 100}%` }}
          />
        </div>
        <p className="deck-status">
          Card {ORACLE_CARDS.length - remaining} of {ORACLE_CARDS.length} Drawn · {remaining}{' '}
          Remaining in Cycle — no card repeats until the deck is spent.
        </p>
      </div>
      {cycleNote && <p className="cycle-note">{cycleNote}</p>}

      <div className="card-area">
        {card ? (
          <OracleCardView card={card} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
        ) : (
          <button className="pull-button" type="button" onClick={handlePull}>
            Pull Today’s Card
          </button>
        )}
      </div>

      {card && (
        <>
          <div className="meaning-panel">
            <p className="short-meaning">“{card.shortMeaning}”</p>
            <details>
              <summary>Read more</summary>
              <p className="long-meaning">{card.longMeaning}</p>
              <p className="long-meaning">
                <b>Reflect:</b> {card.reflectionQuestion}
              </p>
              <p className="long-meaning">
                <b>Today:</b> {card.dailyAction}
              </p>
            </details>
            <button className="repull-button" type="button" onClick={handlePull}>
              Draw another card
            </button>
          </div>

          <div className="reflection-journal">
            <label htmlFor="oracle-reflection">Your reflection</label>
            <textarea
              id="oracle-reflection"
              placeholder="Write your reflection..."
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
            />
            <button className="save-button" type="button" onClick={handleShare}>
              Share to Family Bible
            </button>
            {savedNote && <p className="saved-note">{savedNote}</p>}
          </div>
        </>
      )}

      <SphereFilter withArt={false} />
    </section>
  )
}
