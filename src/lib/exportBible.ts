import type { Boundary, Dedication, LineageEntry, ReflectionEntry, Vow } from '../types'
import { CREED_MOTTO, DECREES, DEDICATION_TO_LINEAGE, FAMILY_NAME, PILLARS } from '../data/bible'
import { cardById } from '../data/deck'

export interface BibleSnapshot {
  vows: Vow[]
  boundaries: Boundary[]
  dedication: Dedication
  lineage: LineageEntry[]
  reflections: ReflectionEntry[]
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function fmtDate(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Builds a single self-contained HTML document of the whole Family Bible
 * — cover, pillars, vows, table laws, boundaries, dedication, lineage,
 * and every saved reflection — and downloads it as a file.
 * This is a REAL export: the file it produces opens in any browser and
 * needs nothing else. The old app's "Export" screen produced no file.
 */
export function exportBibleHtml(snap: BibleSnapshot): void {
  const today = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const reflectionsHtml =
    snap.reflections.length === 0
      ? '<p class="empty">No reflections saved yet. Draw a card from the Daily Oracle and share it to the Family Bible.</p>'
      : snap.reflections
          .map((r) => {
            const card = cardById(r.cardId)
            return `<article class="entry">
  <h3>${esc(r.cardName)}${card ? ` <span class="sphere">· ${esc(card.sphere)} · ${esc(card.archetype)}</span>` : ''}</h3>
  ${card ? `<p class="proverb">“${esc(card.shortMeaning)}”</p>` : ''}
  <p class="reflection-text">${esc(r.reflection)}</p>
  <p class="date">${fmtDate(r.date)}</p>
</article>`
          })
          .join('\n')

  const lineageHtml =
    snap.lineage.length === 0
      ? '<p class="empty">No lineage entries yet.</p>'
      : snap.lineage
          .map(
            (e) => `<article class="entry">
  <h3>${esc(e.title)}</h3>
  <p class="reflection-text">${esc(e.text)}</p>
  <p class="date">${esc(e.author)} — ${fmtDate(e.date)}</p>
</article>`,
          )
          .join('\n')

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(FAMILY_NAME)} — Family Bible</title>
<style>
  body { font-family: Georgia, 'Times New Roman', serif; background: #fdf7e9; color: #3e2a18; max-width: 760px; margin: 0 auto; padding: 48px 24px 96px; line-height: 1.6; }
  h1 { font-family: Georgia, serif; font-size: 2.4rem; text-align: center; margin-bottom: 0.25rem; }
  .motto { text-align: center; font-style: italic; color: #6b4c2a; margin-bottom: 2.5rem; }
  h2 { font-size: 1.5rem; border-bottom: 2px solid #d9a45f; padding-bottom: 0.35rem; margin-top: 3rem; }
  h3 { font-size: 1.15rem; margin-bottom: 0.25rem; }
  .sphere { font-size: 0.85rem; color: #8c6b3f; font-weight: normal; }
  .proverb { font-style: italic; color: #6b4c2a; }
  .entry { background: #fff8ee; border-left: 4px solid #d9a45f; border-radius: 8px; padding: 14px 18px; margin: 14px 0; }
  .reflection-text { margin: 0.5rem 0; }
  .date { font-size: 0.85rem; color: #7a5a3a; text-align: right; margin: 0; }
  .empty { font-style: italic; color: #7a5a3a; }
  .practice { font-size: 0.95rem; color: #5a3b1e; }
  .practice b { color: #3e2a18; }
  .cover { text-align: center; padding: 3rem 0 2rem; border: 3px solid #d9a45f; border-radius: 16px; margin-bottom: 2rem; }
  .cover .seal { font-size: 3rem; }
  .footer { text-align: center; color: #7a5a3a; font-size: 0.9rem; margin-top: 4rem; }
  @media print { body { background: #fff; } }
</style>
</head>
<body>
  <div class="cover">
    <div class="seal">🔥</div>
    <h1>${esc(FAMILY_NAME)}</h1>
    <p class="motto">${esc(CREED_MOTTO)}</p>
    <p>Exported ${esc(today)}</p>
  </div>

  <h2>The Five Pillars</h2>
  ${PILLARS.map(
    (p) => `<article class="entry">
  <h3>${esc(p.name)}</h3>
  <p><em>${esc(p.subtitle)}</em></p>
  <p>${esc(p.description)}</p>
  <p class="practice"><b>Daily practice:</b> ${esc(p.dailyPractice)}</p>
</article>`,
  ).join('\n')}

  <h2>Vows</h2>
  ${snap.vows.map((v) => `<article class="entry"><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></article>`).join('\n')}

  <h2>Table Laws</h2>
  ${DECREES.map((d) => `<article class="entry"><p>${esc(d.text)}</p><p class="date">${esc(d.attribution)}</p></article>`).join('\n')}

  <h2>Boundaries</h2>
  ${snap.boundaries.map((b) => `<article class="entry"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></article>`).join('\n')}

  <h2>Dedication</h2>
  <article class="entry">
    <h3>${esc(snap.dedication.title)}</h3>
    <p>${esc(snap.dedication.text)}</p>
    <p>${esc(DEDICATION_TO_LINEAGE)}</p>
    <p class="date">— ${esc(snap.dedication.signature)}</p>
  </article>

  <h2>Lineage</h2>
  ${lineageHtml}

  <h2>Reflections</h2>
  ${reflectionsHtml}

  <p class="footer">SincerelySovereign Tour — Family Bible · What matters is marked. What binds is guarded.</p>
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'family-bible.html'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
