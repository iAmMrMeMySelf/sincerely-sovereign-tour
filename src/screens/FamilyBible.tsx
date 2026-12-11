import { useState } from 'react'
import type { Boundary, Dedication, LineageEntry, ReflectionEntry, Vow } from '../types'
import { CREED_MOTTO, DECREES, DEDICATION_TO_LINEAGE, FAMILY_NAME, PILLARS } from '../data/bible'
import {
  deleteReflection,
  loadBoundaries,
  loadDedication,
  loadLineage,
  loadReflections,
  loadVows,
  saveBoundaries,
  saveDedication,
  saveLineage,
  saveVows,
  uid,
} from '../lib/store'
import { exportBibleHtml } from '../lib/exportBible'
import { cardById } from '../data/deck'
import { BIBLE_ART, CHAMBER_ART } from '../assets/art'

type Chamber = 'reflections' | 'pillars' | 'vows' | 'boundaries' | 'dedication' | 'lineage'

const CHAMBERS: { id: Chamber; label: string }[] = [
  { id: 'reflections', label: 'Reflections' },
  { id: 'pillars', label: 'Pillars' },
  { id: 'vows', label: 'Vows' },
  { id: 'boundaries', label: 'Boundaries' },
  { id: 'dedication', label: 'Dedication' },
  { id: 'lineage', label: 'Lineage' },
]

function fmtDate(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function FamilyBible() {
  const [chamber, setChamber] = useState<Chamber>('reflections')
  const [reflections, setReflections] = useState<ReflectionEntry[]>(() => loadReflections())
  const [vows, setVows] = useState<Vow[]>(() => loadVows())
  const [boundaries, setBoundaries] = useState<Boundary[]>(() => loadBoundaries())
  const [dedication, setDedication] = useState<Dedication>(() => loadDedication())
  const [lineage, setLineage] = useState<LineageEntry[]>(() => loadLineage())
  const [exportNote, setExportNote] = useState('')

  // Add-form state
  const [vowTitle, setVowTitle] = useState('')
  const [vowText, setVowText] = useState('')
  const [bTitle, setBTitle] = useState('')
  const [bText, setBText] = useState('')
  const [dedText, setDedText] = useState(dedication.text)
  const [dedSig, setDedSig] = useState(dedication.signature)
  const [linTitle, setLinTitle] = useState('')
  const [linText, setLinText] = useState('')
  const [linAuthor, setLinAuthor] = useState('')

  function handleExport() {
    exportBibleHtml({ vows, boundaries, dedication, lineage, reflections })
    setExportNote(
      `Exported ${reflections.length} reflection${reflections.length === 1 ? '' : 's'}, ${vows.length} vows, ${boundaries.length} boundaries, and ${lineage.length} lineage ${lineage.length === 1 ? 'entry' : 'entries'} as family-bible.html.`,
    )
  }

  function addVow() {
    if (!vowTitle.trim() || !vowText.trim()) return
    const next = [...vows, { title: vowTitle.trim(), text: vowText.trim() }]
    setVows(next)
    saveVows(next)
    setVowTitle('')
    setVowText('')
  }

  function removeVow(index: number) {
    const next = vows.filter((_, i) => i !== index)
    setVows(next)
    saveVows(next)
  }

  function addBoundary() {
    if (!bTitle.trim() || !bText.trim()) return
    const next = [...boundaries, { title: bTitle.trim(), text: bText.trim() }]
    setBoundaries(next)
    saveBoundaries(next)
    setBTitle('')
    setBText('')
  }

  function removeBoundary(index: number) {
    const next = boundaries.filter((_, i) => i !== index)
    setBoundaries(next)
    saveBoundaries(next)
  }

  function saveDedicationForm() {
    if (!dedText.trim()) return
    const next = { ...dedication, text: dedText.trim(), signature: dedSig.trim() || dedication.signature }
    setDedication(next)
    saveDedication(next)
  }

  function addLineage() {
    if (!linTitle.trim() || !linText.trim()) return
    const next = [
      {
        id: uid(),
        title: linTitle.trim(),
        text: linText.trim(),
        author: linAuthor.trim() || 'Micah',
        date: new Date().toISOString(),
      },
      ...lineage,
    ]
    setLineage(next)
    saveLineage(next)
    setLinTitle('')
    setLinText('')
    setLinAuthor('')
  }

  function removeLineage(id: string) {
    const next = lineage.filter((e) => e.id !== id)
    setLineage(next)
    saveLineage(next)
  }

  return (
    <section className="screen bible-screen">
      <div className="bible-head">
        <p className="bible-eyebrow">Illuminated Covenant Manuscript</p>
        <h1>{FAMILY_NAME}</h1>
        <p className="bible-motto">{CREED_MOTTO}</p>
        <button className="export-button" type="button" onClick={handleExport}>
          Export Family Bible (.html)
        </button>
        {exportNote && <p className="saved-note">{exportNote}</p>}
      </div>

      <div className="bible-tabs" role="tablist">
        {CHAMBERS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={chamber === c.id}
            className={`bible-tab${chamber === c.id ? ' active' : ''}`}
            onClick={() => setChamber(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="bible-banner-wrap">
        <img
          className="bible-banner"
          src={chamber === 'pillars' ? CHAMBER_ART.bible : BIBLE_ART[chamber]}
          alt=""
        />
      </div>

      <div className="bible-content">
        {chamber === 'reflections' && (
          <div>
            <h2>Reflections</h2>
            <p className="chamber-intro">
              Every reflection shared from the Daily Oracle is inscribed here. Nothing leaves
              this device unless you export the Bible.
            </p>
            {reflections.length === 0 ? (
              <p className="empty-note">
                No reflections saved yet. Draw a card from the Daily Oracle and share it to the
                Family Bible.
              </p>
            ) : (
              <div className="entry-list">
                {reflections.map((r) => {
                  const card = cardById(r.cardId)
                  return (
                    <article className="entry-card" key={r.id}>
                      <h3>{r.cardName}</h3>
                      {card && <p className="entry-meta">{card.sphere} · {card.archetype}</p>}
                      <p className="entry-text">{r.reflection}</p>
                      <p className="entry-date">{fmtDate(r.date)}</p>
                      <button
                        className="remove-button"
                        type="button"
                        onClick={() => setReflections(deleteReflection(r.id))}
                      >
                        Remove
                      </button>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {chamber === 'pillars' && (
          <div>
            <h2>The Five Pillars</h2>
            <p className="chamber-intro">
              These pillars are not chains to bind your children, but shade to shelter their joy.
            </p>
            <div className="entry-list">
              {PILLARS.map((p) => (
                <article className="entry-card" key={p.id}>
                  <h3>{p.name}</h3>
                  <p className="entry-meta">{p.subtitle}</p>
                  <p className="entry-text">{p.description}</p>
                  <p className="entry-text">
                    <b>Daily practice:</b> {p.dailyPractice}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {chamber === 'vows' && (
          <div>
            <h2>Vows</h2>
            <div className="entry-list">
              {vows.map((v, i) => (
                <article className="entry-card" key={`${v.title}-${i}`}>
                  <h3>{v.title}</h3>
                  <p className="entry-text">{v.text}</p>
                  <button className="remove-button" type="button" onClick={() => removeVow(i)}>
                    Remove
                  </button>
                </article>
              ))}
            </div>
            <h3 className="subhead">Table Laws</h3>
            <div className="entry-list">
              {DECREES.map((d) => (
                <article className="entry-card" key={d.attribution}>
                  <p className="entry-text">{d.text}</p>
                  <p className="entry-meta">{d.attribution}</p>
                </article>
              ))}
            </div>
            <div className="add-form">
              <h3 className="subhead">Add a vow</h3>
              <input
                value={vowTitle}
                onChange={(e) => setVowTitle(e.target.value)}
                placeholder="Vow title"
                aria-label="Vow title"
              />
              <textarea
                value={vowText}
                onChange={(e) => setVowText(e.target.value)}
                placeholder="The vow, in your own words..."
                aria-label="Vow text"
              />
              <button className="save-button" type="button" onClick={addVow}>
                Add vow
              </button>
            </div>
          </div>
        )}

        {chamber === 'boundaries' && (
          <div>
            <h2>Boundaries</h2>
            <p className="chamber-intro">
              Boundaries guard the peace you kindle. They are spoken with firmness and without
              hostility.
            </p>
            <div className="entry-list">
              {boundaries.map((b, i) => (
                <article className="entry-card" key={`${b.title}-${i}`}>
                  <h3>{b.title}</h3>
                  <p className="entry-text">{b.text}</p>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => removeBoundary(i)}
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
            <div className="add-form">
              <h3 className="subhead">Add a boundary</h3>
              <input
                value={bTitle}
                onChange={(e) => setBTitle(e.target.value)}
                placeholder="Boundary title"
                aria-label="Boundary title"
              />
              <textarea
                value={bText}
                onChange={(e) => setBText(e.target.value)}
                placeholder="The boundary, in your own words..."
                aria-label="Boundary text"
              />
              <button className="save-button" type="button" onClick={addBoundary}>
                Add boundary
              </button>
            </div>
          </div>
        )}

        {chamber === 'dedication' && (
          <div>
            <h2>Dedication</h2>
            <article className="entry-card">
              <h3>{dedication.title}</h3>
              <p className="entry-text">{dedication.text}</p>
              <p className="entry-text">{DEDICATION_TO_LINEAGE}</p>
              <p className="entry-date">— {dedication.signature}</p>
            </article>
            <div className="add-form">
              <h3 className="subhead">Edit the dedication</h3>
              <textarea
                value={dedText}
                onChange={(e) => setDedText(e.target.value)}
                aria-label="Dedication text"
              />
              <input
                value={dedSig}
                onChange={(e) => setDedSig(e.target.value)}
                placeholder="Signature"
                aria-label="Dedication signature"
              />
              <button className="save-button" type="button" onClick={saveDedicationForm}>
                Save dedication
              </button>
            </div>
          </div>
        )}

        {chamber === 'lineage' && (
          <div>
            <h2>Lineage</h2>
            <p className="chamber-intro">
              The record of those who walked before and those who will come after. What you
              establish today will echo in the whispers of your great-grandchildren.
            </p>
            {lineage.length === 0 ? (
              <p className="empty-note">No lineage entries yet. Add the first one below.</p>
            ) : (
              <div className="entry-list">
                {lineage.map((e) => (
                  <article className="entry-card" key={e.id}>
                    <h3>{e.title}</h3>
                    <p className="entry-text">{e.text}</p>
                    <p className="entry-date">
                      {e.author} — {fmtDate(e.date)}
                    </p>
                    <button
                      className="remove-button"
                      type="button"
                      onClick={() => removeLineage(e.id)}
                    >
                      Remove
                    </button>
                  </article>
                ))}
              </div>
            )}
            <div className="add-form">
              <h3 className="subhead">Add a lineage entry</h3>
              <input
                value={linTitle}
                onChange={(e) => setLinTitle(e.target.value)}
                placeholder="Entry title"
                aria-label="Lineage entry title"
              />
              <textarea
                value={linText}
                onChange={(e) => setLinText(e.target.value)}
                placeholder="The story, blessing, or memory..."
                aria-label="Lineage entry text"
              />
              <input
                value={linAuthor}
                onChange={(e) => setLinAuthor(e.target.value)}
                placeholder="Author (optional)"
                aria-label="Lineage entry author"
              />
              <button className="save-button" type="button" onClick={addLineage}>
                Add entry
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
