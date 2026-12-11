import type { Boundary, Dedication, Decree, Pillar, Vow } from '../types'

export const FAMILY_NAME = 'The House of Loving Stewardship'
export const CREED_MOTTO =
  'To keep the hearth warm when the wild wind blows; to govern ourselves so love may reign.'

/**
 * The five Pillars — verbatim from the September 2026 data file
 * (storyContent.ts INITIAL_PILLARS). These are the pillars tied to the
 * desert waypoints and the consecrated seeds, with full descriptions and
 * daily practices. (The old app's FamilyBible screen carried a different,
 * one-line pillar set — Presence, Peace, Provision, Protection, Purpose —
 * which was a summary, not the canonical set. The full set below is used.)
 */
export const PILLARS: Pillar[] = [
  {
    id: 'pillar-temperance-speech',
    name: 'Temperance of Speech',
    subtitle: 'Mastery of the Tongue & Sovereign Calm',
    description:
      'We do not rule through volume, reactive venom, or sharp rejoinders. The sovereign adult masters their tongue so the household remains a calm sanctuary of resolve and peace.',
    dailyPractice:
      'Before correcting another or answering provocation, pause for three unhurried breaths. Let all words be measured in patience and delivered with firm, loving resolve.',
  },
  {
    id: 'pillar-welcoming-hearth',
    name: 'The Welcoming Hearth',
    subtitle: 'Radical Hospitality & Emotional Refuge',
    description:
      'Our home is not a courtroom where family members are on trial; it is a fortress of belonging where the weary are fed, wounds are dressed, and failure is met with grace.',
    dailyPractice:
      'When anyone crosses our threshold, greet them with eyes that say: "I am glad you exist, and you are safe here."',
  },
  {
    id: 'pillar-truthfulness',
    name: 'Truthfulness',
    subtitle: 'Living Integrity & Courageous Honesty',
    description:
      'We do not deceive, flatter falsely, or conceal reality behind weaponized silence. The sovereign home is built on absolute candor delivered with courage and gentle hands.',
    dailyPractice:
      'Speak truth immediately when tempted to evade. End every hard conversation with a renewed pledge of mutual love and loyalty.',
  },
  {
    id: 'pillar-childhood-wonder',
    name: 'Shelter of Childhood Wonder',
    subtitle: 'Protecting the Tender Roots',
    description:
      'Children are not miniature laborers for adult ego; they are sacred trusts. We guard their innocence, invite their questions, and never burden them with adult anxieties.',
    dailyPractice:
      'Listen to a child without checking the clock or the screen, treating their wonder as holy ground.',
  },
  {
    id: 'pillar-generational-honor',
    name: 'Generational Honor',
    subtitle: 'Roots in Ancestral Dignity & 100-Year Vision',
    description:
      'We revere the sacrifices of those who walked before us and shepherd the seeds of those who will come after. We break ancestral curses, honor our elders in humility, and plant righteous shade for unborn generations.',
    dailyPractice:
      'Honor an elder with genuine reverence or perform one conscious action today whose sole harvest belongs to generations yet unborn.',
  },
]

/** The three vows — verbatim from the old app's Family Bible defaults. */
export const DEFAULT_VOWS: Vow[] = [
  {
    title: 'The Vow of Peace',
    text: 'We guard the atmosphere of our home with gentleness and clarity.',
  },
  {
    title: 'The Vow of Honor',
    text: 'We speak truthfully, listen deeply, and treat one another with dignity.',
  },
  {
    title: 'The Vow of Stewardship',
    text: 'We care for what has been entrusted to us with wisdom and foresight.',
  },
]

/** The four boundaries — verbatim from the old app's Family Bible defaults. */
export const DEFAULT_BOUNDARIES: Boundary[] = [
  {
    title: 'No Chaos in the Home',
    text: 'We protect the atmosphere of peace by refusing yelling, volatility, or emotional explosions.',
  },
  {
    title: 'No Disrespect',
    text: 'We speak with dignity, even in conflict, and never weaponize words.',
  },
  {
    title: 'No Neglect',
    text: 'We do not ignore needs, signals, or emotional cues within the household.',
  },
  {
    title: 'No Secrets of Harm',
    text: 'We do not hide actions that damage trust, safety, or covenant integrity.',
  },
]

/** The six table laws — verbatim from the September 2026 data file (INITIAL_DECREES). */
export const DECREES: Decree[] = [
  {
    text: 'In this house, anger shall not outlive the sundown. We reconcile before sleep claims our eyelids.',
    attribution: 'Table Law I',
  },
  {
    text: 'The one who speaks first to apologize is not the weakest, but the guardian of our peace.',
    attribution: 'Proverb of the Hearth',
  },
  {
    text: 'We do not compare brothers, sisters, or kin to one another. Each soul carries an unrepeatable thread.',
    attribution: 'Covenant of the Young',
  },
  {
    text: 'Our table is always wider than our judgment; whoever sits with us receives warm bread and dignity.',
    attribution: 'Benediction of Hospitality',
  },
  {
    text: 'We tell the truth even when it costs us reputation, for an intact conscience is our true family wealth.',
    attribution: 'Pillar of Honor',
  },
  {
    text: 'Work is holy labor to provide and bless, never an idol that steals presence from the supper table.',
    attribution: 'Rhythm of the Days',
  },
]

/** The household dedication — verbatim from the old app's Family Bible defaults. */
export const DEFAULT_DEDICATION: Dedication = {
  title: 'Household Dedication',
  text: 'This home is consecrated as a sanctuary of peace, honor, and purpose.',
  signature: 'Micah & Rachelle',
}

export const DEDICATION_TO_LINEAGE =
  'To the ancestors whose endurance carried us through wilderness and winter, and to the unborn children who will sit beneath the canopy of our choices: this Covenant is sealed in love, steadfastness, and honor.'
