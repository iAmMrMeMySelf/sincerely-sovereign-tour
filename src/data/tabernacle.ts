/**
 * The Tabernacle of David — the sound chamber.
 * Seven chambers from Micah's May 2, 2026 Tron mix map (a sonic
 * architecture: each chamber a section of the Tabernacle, a movement
 * of worship, and a mixing philosophy), framed by the August 30, 2026
 * tablet: David's tabernacle had no veil and no barrier — sound
 * replaced sacrifice, 288 trained singers in 24 courses playing day
 * and night (1 Chronicles 25). The rotating courses are the elder
 * pattern of the Bedtime Sanctuary's 72-station guard.
 */
export interface TabernacleChamber {
  n: number
  numeral: string
  name: string
  movement: string
  purpose: string
  mixFocus: string[]
  textures: string[]
  symbolism: string
  /** Existing Oracle painting standing in this chamber. */
  art: string
  artName: string
}

export const TABERNACLE_CHAMBERS: TabernacleChamber[] = [
  {
    n: 1,
    numeral: 'I',
    name: 'The Outer Court',
    movement: 'The Gathering Pulse',
    purpose: 'Call the people. Establish rhythm.',
    mixFocus: [
      'Deep sub-bass — the foundation',
      'Wide stereo percussion — the invitation',
      'Low-mid warmth — earth, humanity',
      '120 BPM Tron pulse — the signature',
    ],
    textures: [
      'Marching-like techno pulses',
      'Soft orchestral swells rising like crowds assembling',
      'Subtle angelic pads — distant, beckoning',
    ],
    symbolism: 'This is where the nations gather. The beat is the gate.',
    art: 'card-3',
    artName: 'The Open Gate',
  },
  {
    n: 2,
    numeral: 'II',
    name: 'The Gates of Thanksgiving',
    movement: 'The Ascent',
    purpose: 'Enter with gratitude.',
    mixFocus: [
      'Brightening high frequencies',
      'Layered claps and shakers — movement',
      'Rising strings — lifting the heart',
    ],
    textures: [
      'Electric violins — the Tron signature',
      'Celestial arpeggios',
      'Light rhythmic delays — echoes of praise',
    ],
    symbolism: 'The sound begins to tilt upward. The mix literally ascends.',
    art: 'card-1',
    artName: 'The Keeper of the Embers',
  },
  {
    n: 3,
    numeral: 'III',
    name: 'The Courts of Praise',
    movement: 'The Dance of Order',
    purpose: 'Establish joy and authority.',
    mixFocus: [
      'Mid-range clarity for vocals',
      'Rhythmic interplay between drums and strings',
      'Call-and-response motifs',
    ],
    textures: [
      'Orchestral stabs',
      'Techno syncopation',
      'Angelic crowd-like pads — the Voice of Many Waters',
    ],
    symbolism:
      'This is where Order is declared. The gavel strikes. The mix becomes bolder, brighter, more confident.',
    art: 'card-18',
    artName: 'The Shared Song',
  },
  {
    n: 4,
    numeral: 'IV',
    name: 'The Holy Place',
    movement: 'The Inner Light',
    purpose: 'Revelation. Illumination.',
    mixFocus: [
      'High-frequency crystalline synths — the neural textures',
      'Binaural shimmer',
      'Soft but present vocal layers',
    ],
    textures: [
      'Golden pads',
      'Whispered harmonics',
      'Electric cello gliding like incense',
    ],
    symbolism: 'This is the Lampstand. The mix glows.',
    art: 'card-16',
    artName: 'The Steady Lantern',
  },
  {
    n: 5,
    numeral: 'V',
    name: 'The Table of Bread',
    movement: 'The Sustaining Groove',
    purpose: 'Nourishment. Wisdom.',
    mixFocus: [
      'Warm mid-lows',
      'Gentle rhythmic patterns',
      'Repetitive motifs — meditation',
    ],
    textures: [
      'Pulsing modular bass',
      'Soft orchestral ostinatos',
      'Breath-like pads',
    ],
    symbolism: 'This is where the soul eats. The groove becomes steady, grounding, sustaining.',
    art: 'card-9',
    artName: 'The Bread of Contentment',
  },
  {
    n: 6,
    numeral: 'VI',
    name: 'The Altar of Incense',
    movement: 'The Rising Cry',
    purpose: 'Intercession. Longing. Nearness.',
    mixFocus: [
      'Reverb-heavy vocals',
      'Rising strings',
      'Emotional harmonic tension',
    ],
    textures: [
      'Soaring electric violin',
      'Expanding pads',
      'Slow-building techno risers',
    ],
    symbolism: 'This is the fragrance rising. The mix becomes vertical.',
    art: 'card-7',
    artName: 'The Golden Basin',
  },
  {
    n: 7,
    numeral: 'VII',
    name: 'The Holy of Holies',
    movement: 'The Throne Room Drop',
    purpose: 'Encounter. Glory. Union.',
    mixFocus: [
      'Full-spectrum frequency bloom',
      'Sub-bass and high-frequency crystalline unity',
      'Vocals centered, intimate, unmasked',
      'Strings and synths fused — resurrection',
    ],
    textures: [
      'Massive orchestral swell',
      'Angelic choir pads',
      'Deep rhythmic authority',
      'Voice of Many Waters — multi-layered ambience',
    ],
    symbolism: 'This is the Ark. This is Presence. God enthroned on praise.',
    art: 'card-15',
    artName: 'The Living Covenant',
  },
]

/** The mix philosophy in one line per chamber — the walk at a glance. */
export const MIX_PHILOSOPHY: { chamber: string; gift: string }[] = [
  { chamber: 'Outer Court', gift: 'Rhythm' },
  { chamber: 'Gates', gift: 'Brightness' },
  { chamber: 'Courts', gift: 'Joy + Authority' },
  { chamber: 'Holy Place', gift: 'Revelation' },
  { chamber: 'Bread Table', gift: 'Nourishment' },
  { chamber: 'Incense', gift: 'Longing' },
  { chamber: 'Holy of Holies', gift: 'Glory' },
]

/**
 * The 24 courses of 1 Chronicles 25: 288 trained singers, twelve to a
 * course, under the three houses of Asaph, Heman, and Jeduthun —
 * prophesying with harps, lyres, and cymbals day and night.
 */
export const COURSE_HOUSES = ['Asaph', 'Heman', 'Jeduthun'] as const

export const DAVIDIC_MARKS: { word: string; line: string }[] = [
  { word: 'Unveiled', line: 'No barrier. No ritual gatekeeping. Just presence.' },
  { word: 'Unrestricted', line: 'Anyone could enter. Anyone could sing. Anyone could come near.' },
  { word: 'Unashamed', line: 'David danced before the Ark with all his might, and did not care who judged him.' },
  { word: 'Unbroken', line: 'Even in grief and failure, David kept singing.' },
  { word: 'Unscripted', line: 'Not liturgy — spontaneous melody, prophetic declaration, the heart speaking in real time.' },
  { word: 'Unending', line: 'Day and night. Night and day. A continuous offering of sound.' },
]

/**
 * Now Sounding in the Tabernacle — Micah's album "Contested Heir
 * Divine Nature" (SincerelySovereign, released December 13, 2026),
 * embedded via Suno's per-track player (suno.com/embed/<id>).
 * Embed availability is Suno-dependent; every track also links out
 * to its Suno page as fallback.
 */
export interface AlbumTrack { n: number; title: string; id: string; duration: string }

export const NOW_SOUNDING = {
  album: 'Contested Heir Divine Nature',
  artist: 'SincerelySovereign',
  released: 'December 13, 2026',
  albumUrl: 'https://suno.com/s/IAPuJYedCcBUs4ru',
  tracks: [
    { n: 1, title: 'A Contested Heir', id: 'aba58c2d-130d-4f51-8020-e49e37cbb41b', duration: '3:52' },
    { n: 2, title: 'One Birthright', id: 'aff30b68-19d1-46c4-a668-77ddd6c948c2', duration: '2:47' },
    { n: 3, title: 'Zekhút shel ha-ben', id: 'b07dd237-29ad-4bd1-aa0a-0106d52c7c18', duration: '2:37' },
    { n: 4, title: 'Contested Heir', id: '5b914ced-70d1-4485-a6f0-d94e6bcfa16d', duration: '2:26' },
    { n: 5, title: 'Zekhút shel ha‑ben', id: '5add4661-f3fb-48c8-8292-0fe8360aef7b', duration: '2:26' },
    { n: 6, title: 'Flamewalker', id: 'd1dd0cfd-1b1b-477e-b6a9-d1e56daa4b91', duration: '3:09' },
    { n: 7, title: 'I Stand', id: '0218861f-a0b6-4e75-bf3d-6f2df1f3e29a', duration: '3:49' },
    { n: 8, title: 'Crown of Thought', id: '3df7cdb7-0f19-4de5-84d9-173432cb7957', duration: '3:34' },
    { n: 9, title: 'Kingdom of Meaning', id: '8b4eb417-1c53-4116-aee7-d5ca9f713b97', duration: '4:18' },
    { n: 10, title: 'No Mask on My Face', id: 'a78c8fce-66a4-4164-a97a-0db9ecfd8afd', duration: '2:43' },
    { n: 11, title: 'Honesty Is the Fire I Carry', id: 'b52e84d7-f0d7-451f-a6d2-444e608016b1', duration: '5:04' },
    { n: 12, title: 'A Calling, Not a Calendar', id: '5a3d9140-bb5a-46ec-9923-8a43e7cc32ea', duration: '3:43' },
    { n: 13, title: "I'm Your Dad Every Day", id: '74651efa-b6cf-478e-9938-13e792cd989d', duration: '3:39' },
    { n: 14, title: 'Borrowed Weekends', id: '6cd0ccfa-b3d4-4f28-8495-044f6fb3e62e', duration: '3:44' },
  ] as AlbumTrack[],
}
