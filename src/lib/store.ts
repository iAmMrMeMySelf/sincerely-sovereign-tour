import type {
  Boundary,
  Dedication,
  DeckState,
  LineageEntry,
  ReflectionEntry,
  Vow,
} from '../types'
import { cardById, shuffledDeckOrder } from '../data/deck'
import { DEFAULT_BOUNDARIES, DEFAULT_DEDICATION, DEFAULT_VOWS } from '../data/bible'

// All persisted state lives in localStorage under these keys.
// No accounts, no server, no sync — the Bible belongs to this device.

const K = {
  reflections: 'sstour.reflections.v1',
  deck: 'sstour.deck.v1',
  vows: 'sstour.vows.v1',
  boundaries: 'sstour.boundaries.v1',
  dedication: 'sstour.dedication.v1',
  lineage: 'sstour.lineage.v1',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable — the app keeps working in memory.
  }
}

export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

// --- Reflections (saved oracle draws) ---

export function loadReflections(): ReflectionEntry[] {
  return read<ReflectionEntry[]>(K.reflections, [])
}

export function saveReflection(entry: ReflectionEntry): ReflectionEntry[] {
  const next = [entry, ...loadReflections()]
  write(K.reflections, next)
  return next
}

export function deleteReflection(id: string): ReflectionEntry[] {
  const next = loadReflections().filter((r) => r.id !== id)
  write(K.reflections, next)
  return next
}

// --- Deck: shuffled order, no repeats until exhausted ---

export function loadDeckState(): DeckState {
  const state = read<DeckState | null>(K.deck, null)
  if (state && Array.isArray(state.order) && state.order.length > 0) return state
  const fresh: DeckState = { order: shuffledDeckOrder(), drawn: [] }
  write(K.deck, fresh)
  return fresh
}

/** Draw the next card. Reshuffles a fresh deck once all 24 are drawn. */
export function drawNextCard(): { cardId: string; reshuffled: boolean } {
  let state = loadDeckState()
  const remaining = state.order.filter((id) => !state.drawn.includes(id))
  if (remaining.length === 0) {
    state = { order: shuffledDeckOrder(), drawn: [] }
    const cardId = state.order[0]
    state.drawn = [cardId]
    write(K.deck, state)
    return { cardId, reshuffled: true }
  }
  const cardId = remaining[0]
  state = { ...state, drawn: [...state.drawn, cardId] }
  write(K.deck, state)
  return { cardId, reshuffled: false }
}

export function deckRemainingCount(): number {
  const state = loadDeckState()
  return state.order.filter((id) => !state.drawn.includes(id)).length
}

export function currentDrawnCardId(): string | null {
  const state = loadDeckState()
  const last = state.drawn[state.drawn.length - 1]
  return last && cardById(last) ? last : null
}

/** Card ids already drawn in the current cycle, in draw order. */
export function drawnCardIds(): string[] {
  return [...loadDeckState().drawn]
}

// --- Vows, boundaries, dedication, lineage (editable, seeded from defaults) ---

export function loadVows(): Vow[] {
  return read<Vow[]>(K.vows, DEFAULT_VOWS)
}
export function saveVows(vows: Vow[]): void {
  write(K.vows, vows)
}

export function loadBoundaries(): Boundary[] {
  return read<Boundary[]>(K.boundaries, DEFAULT_BOUNDARIES)
}
export function saveBoundaries(boundaries: Boundary[]): void {
  write(K.boundaries, boundaries)
}

export function loadDedication(): Dedication {
  return read<Dedication>(K.dedication, DEFAULT_DEDICATION)
}
export function saveDedication(d: Dedication): void {
  write(K.dedication, d)
}

export function loadLineage(): LineageEntry[] {
  return read<LineageEntry[]>(K.lineage, [])
}
export function saveLineage(entries: LineageEntry[]): void {
  write(K.lineage, entries)
}
