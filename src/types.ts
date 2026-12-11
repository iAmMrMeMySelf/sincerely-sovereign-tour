// Clean rebuild — lean types only. No backend, no accounts, no API keys.

export type Sphere = 'hearth' | 'stewardship' | 'trials' | 'legacy'

export interface OracleCard {
  id: string
  name: string
  sphere: Sphere
  archetype: string
  /** Short meaning — the card's proverb, verbatim from the source data. */
  shortMeaning: string
  /** Long meaning — the card's story, verbatim from the source data. */
  longMeaning: string
  reflectionQuestion: string
  dailyAction: string
}

export interface Pillar {
  id: string
  name: string
  subtitle: string
  description: string
  dailyPractice: string
}

export interface Vow {
  title: string
  text: string
}

export interface Boundary {
  title: string
  text: string
}

export interface Decree {
  text: string
  attribution: string
}

export interface Dedication {
  title: string
  text: string
  signature: string
}

export interface LineageEntry {
  id: string
  title: string
  text: string
  author: string
  date: string // ISO date string
}

export interface ReflectionEntry {
  id: string
  cardId: string
  cardName: string
  sphere: Sphere
  reflection: string
  date: string // ISO date string
}

export interface Waypoint {
  id: number
  title: string
  subtitle: string
  storyText: string
  flameWhisper: string
  reflectionPrompt: string
  pillarGift: string
}

/** Persisted deck order: shuffled card ids, drawn from the front. */
export interface DeckState {
  order: string[]
  drawn: string[] // card ids already drawn in this cycle
}
