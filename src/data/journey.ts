import type { Waypoint } from '../types'

/**
 * The Desert Journey — Stage II of the Tour, four waypoints.
 * Verbatim from the September 2026 data file (storyContent.ts
 * DESERT_WAYPOINTS). Each waypoint carries its story, the Flame Guide's
 * whisper, a reflection prompt, and the pillar it gifts.
 */
export const WAYPOINTS: Waypoint[] = [
  {
    id: 1,
    title: 'The Well of Self-Governorship',
    subtitle: 'Where the noise of the world recedes and the sovereign heart is weighed.',
    storyText: `The wind sweeps across the dunes of memory. You arrive at an ancient cistern carved into red rock. Above it burns a lone ember.

Many come to the desert seeking power over their enemies, laws to bend, or thrones from which to dictate. The desert laughs at them with cold silence.

Here at the well, the truth reveals itself: True sovereignty is not exemption from duty. It is the voluntary surrender of cruelty, the mastery of the tongue, and the courage to govern oneself when nobody is watching.`,
    flameWhisper:
      'Look into the still water of the well. Who are you when anger tempts your voice? If you cannot govern your own spirit, you cannot shepherd a home.',
    reflectionPrompt:
      'What reactive habit or sharp reaction are you willing to lay down in the desert sand so your family can breathe without fear?',
    pillarGift: 'Temperance of Speech',
  },
  {
    id: 2,
    title: 'The Crucible of Living Truth',
    subtitle: 'Forging speech that heals instead of burns.',
    storyText: `A fire of desert acacia burns upon an altar of black stone. The flames glow amber and gold, without smoke.

In the cities of deceit, words are used as nets to trap and daggers to wound. But within a sovereign household, speech is consecrated. When a father or mother speaks, their word must be a solid foundation, not a trapdoor.

Candor without love is brutality; love without candor is cowardice. The sovereign leader joins them in holy equilibrium.`,
    flameWhisper:
      'Place your speech into the crucible. Strip away gossip, passive hints, and deceit. What remains is gold.',
    reflectionPrompt:
      'What unsaid truth must be spoken in your home, and how can it be wrapped in unconditional tenderness?',
    pillarGift: 'Truthfulness',
  },
  {
    id: 3,
    title: 'The Ancient Tree of Generations',
    subtitle: 'Deep roots in scarred earth; leafy boughs reaching into tomorrow.',
    storyText: `Rising from the stony ravine is a giant terebinth tree, its roots clutching bedrock, its green branches humming with songbirds in the desert heat.

Every family inherits both blessings and wounds: unhealed generational bitterness, unspoken grief, patterns of neglect. The sovereign person stands at the pivot of time and says:

"The bitterness stops with me. The blessing begins with me."`,
    flameWhisper:
      'Touch the bark of the elder tree. You are not an orphan of fate. You are an ancestor in training.',
    reflectionPrompt:
      'What generational cycle or inherited burden will you break so your descendants never have to carry it?',
    pillarGift: 'Generational Honor',
  },
  {
    id: 4,
    title: 'The Sanctuary of the Hearth',
    subtitle: 'A fortress built not of stone, but of forgiveness and peace.',
    storyText: `At the crest of the highest ridge, the desert opens into a quiet twilight valley. A stone hearth glows, casting long, gentle shadows of golden light across a welcoming table.

A home is not just an address; it is a spiritual country. The highest achievement of human sovereignty is to create a living space where children run freely, where elders are revered, where forgiveness is swift, and where all who enter leave restored.`,
    flameWhisper:
      'The journey through the desert was never to make you solitary. It was to prepare you to keep the hearth warm.',
    reflectionPrompt: 'What is the sacred atmosphere you will cultivate daily within your walls?',
    pillarGift: 'The Welcoming Hearth',
  },
]

/** The five stages of the Tour, as designed in September 2026. */
export const TOUR_STAGES: { numeral: string; title: string; blurb: string }[] = [
  {
    numeral: 'I',
    title: 'Calling to the Hearth',
    blurb: 'The ember calls. Every sovereign begins with a whisper.',
  },
  {
    numeral: 'II',
    title: 'Desert Journey',
    blurb: 'Four waypoints: the Well, the Crucible, the Ancient Tree, and the Sanctuary.',
  },
  {
    numeral: 'III',
    title: 'Stone Tablets',
    blurb: 'The Family Bible Builder — five Pillars, carved in patience.',
  },
  {
    numeral: 'IV',
    title: 'Oracle Deck of Alignment',
    blurb: 'Twenty-four cards in four spheres: Hearth, Stewardship, Trials, Legacy.',
  },
  {
    numeral: 'V',
    title: 'Hearth Keeper’s Sanctum',
    blurb: 'The dashboard of the home — where the day is sealed in peace.',
  },
]
