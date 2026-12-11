import type { OracleCard } from '../types'

/**
 * The Oracle Deck of Alignment — 24 cards in 4 spheres:
 * Hearth (7), Stewardship (5), Trials (7), Legacy (5).
 *
 * SOURCE: every card below is verbatim from the September 2026 build's
 * data file (storyContent.ts ORACLE_CARDS). Nothing here was invented:
 *  - shortMeaning = the card's proverb
 *  - longMeaning  = the card's story snippet
 *  - reflectionQuestion and dailyAction are also verbatim.
 * No meanings were drafted for this rebuild.
 */
export const SPHERES: { id: OracleCard['sphere']; label: string; blurb: string }[] = [
  { id: 'hearth', label: 'Hearth', blurb: 'Warmth, welcome, and the daily life of the home.' },
  { id: 'stewardship', label: 'Stewardship', blurb: 'Tending what has been entrusted to us.' },
  { id: 'trials', label: 'Trials', blurb: 'The hard seasons that forge the household.' },
  { id: 'legacy', label: 'Legacy', blurb: 'What outlives us — the generations after.' },
]

export const ORACLE_CARDS: OracleCard[] = [
  {
    id: 'card-1',
    name: 'The Keeper of the Embers',
    sphere: 'hearth',
    archetype: 'The Guardian',
    shortMeaning: 'A fire does not burn unattended; love is kept alive by small, faithful twigs.',
    longMeaning:
      'When cold drafts blow under the doorway, the keeper does not curse the winter. They quietly blow upon the ash until the warmth returns.',
    reflectionQuestion: 'What small, quiet act of service can you perform today without expecting praise or announcement?',
    dailyAction: 'Leave a note of heartfelt gratitude or prepare a nourishing meal for your household.',
  },
  {
    id: 'card-2',
    name: 'The Unbent Oak',
    sphere: 'trials',
    archetype: 'The Pillar',
    shortMeaning: 'Deep roots do not boast against the gale; they simply hold the earth.',
    longMeaning:
      'When economic anxieties or public storms shake the outside world, the sovereign parent stands calm so the children feel anchored.',
    reflectionQuestion: 'Where are you currently letting outside chaos disturb the emotional climate of your home?',
    dailyAction: 'Declare a tech-free sanctuary hour tonight. Sit in face-to-face stillness with those you love.',
  },
  {
    id: 'card-3',
    name: 'The Open Gate',
    sphere: 'hearth',
    archetype: 'The Host',
    shortMeaning: 'A sovereign house has sturdy walls, but its gate swings wide to the honorable stranger.',
    longMeaning:
      'Radical hospitality turns a family from a paranoid bunker into a lighthouse for the community.',
    reflectionQuestion: 'Who in your circle is walking through wilderness and needs a seat at your table this week?',
    dailyAction: 'Invite someone over, or send a warm check-in to a family enduring grief.',
  },
  {
    id: 'card-4',
    name: 'The Soft Word',
    sphere: 'trials',
    archetype: 'The Peacemaker',
    shortMeaning: 'A shout rattles the rafters; a gentle whisper enters the marrow.',
    longMeaning:
      'When tension rises during family strife, the strongest voice in the room is the one that lowers its pitch to de-escalate fear.',
    reflectionQuestion: 'Can you remember the last time someone spoke softly when you were braced for anger? How did it change you?',
    dailyAction: 'Practice speaking at half-volume when addressing friction today.',
  },
  {
    id: 'card-5',
    name: 'The Sovereign Child',
    sphere: 'stewardship',
    archetype: 'The Seedling',
    shortMeaning: 'Do not trim the sapling into a hedge; nourish the fruit it was born to bear.',
    longMeaning:
      'We do not own our children; they are sovereign spirits entrusted to our guardianship for a fleeting season.',
    reflectionQuestion: 'Are you trying to shape your child into a duplicate of your ambitions, or are you studying who they truly are?',
    dailyAction: 'Ask your child or younger kin: "What made your heart happy today?" and just listen.',
  },
  {
    id: 'card-6',
    name: 'The First to Forgive',
    sphere: 'trials',
    archetype: 'The Reconciler',
    shortMeaning: 'The one who carries the debt is a prisoner; the one who cancels it is king.',
    longMeaning:
      'Bitterness is a poison we drink hoping another will perish. Forgiveness is the sovereign act that frees your family tree.',
    reflectionQuestion: 'What old grievance are you nursing against a parent, sibling, or partner that you are ready to bury?',
    dailyAction: 'Silently release the grievance in your heart today, or send a clean message of peace.',
  },
  {
    id: 'card-7',
    name: 'The Golden Basin',
    sphere: 'stewardship',
    archetype: 'The Servant King',
    shortMeaning: 'True nobility is seen when the master kneels to wash the traveler’s feet.',
    longMeaning:
      'Leadership in the family is never about commanding others; it is about carrying the heaviest bucket and cleaning the lowest floor.',
    reflectionQuestion: 'Where can you demonstrate humble service rather than asserting authority?',
    dailyAction: 'Complete the chores nobody wants to do before anyone else notices.',
  },
  {
    id: 'card-8',
    name: 'The Ancestral Tapestry',
    sphere: 'legacy',
    archetype: 'The Chronicler',
    shortMeaning: 'We stand on the shoulders of giants who plowed rocky ground with bleeding hands.',
    longMeaning:
      'When you remember the trials your forebears survived, today’s complaints shrink to their proper size.',
    reflectionQuestion: 'What story of resilience from your elders or ancestors gives you courage right now?',
    dailyAction: 'Share an ancestral story of perseverance around dinner tonight.',
  },
  {
    id: 'card-9',
    name: 'The Bread of Contentment',
    sphere: 'hearth',
    archetype: 'The Simple Sage',
    shortMeaning: 'Better is a dry crust eaten in peace than a banquet hall filled with bitter envy.',
    longMeaning:
      'The consumer world tells you that your home is inadequate. Sovereignty is looking at what you have and saying: It is enough.',
    reflectionQuestion: 'What comparison on social media has been quietly stealing gratitude from your home?',
    dailyAction: 'Write down five simple things currently in your kitchen or living room that you are thankful for.',
  },
  {
    id: 'card-10',
    name: 'The Bedtime Shield',
    sphere: 'stewardship',
    archetype: 'The Night Watch',
    shortMeaning: 'Blessings spoken over a sleeping child outlive stone monuments.',
    longMeaning:
      'The final words a child hears before sleep shape their subconscious architecture for fifty years.',
    reflectionQuestion: 'What are the last words spoken in your home each evening? Are they hurried or sacred?',
    dailyAction: 'Speak an intentional spoken blessing over everyone in your household before bed tonight.',
  },
  {
    id: 'card-11',
    name: 'The Silent Threshold',
    sphere: 'trials',
    archetype: 'The Doorway',
    shortMeaning: 'Leave the dust of the market outside; enter your home with clean shoes and an open chest.',
    longMeaning:
      'Do not bring the stress of your workplace or the digital outrage into the sanctuary of the family meal.',
    reflectionQuestion: 'Do you decompress before opening your front door, or do you bring work tension into the living room?',
    dailyAction: 'Take three deep breaths in your car or at the doorstep before entering your home today.',
  },
  {
    id: 'card-12',
    name: 'The Century Oak',
    sphere: 'legacy',
    archetype: 'The Patriarch/Matriarch',
    shortMeaning: 'Plant decisions whose shade you will never sit under.',
    longMeaning:
      'When making a financial, moral, or relational decision, ask: How will this look to my descendants four generations from now?',
    reflectionQuestion: 'What choice are you currently making solely for short-term ease that harms long-term family stability?',
    dailyAction: 'Commit to one long-term habit (savings, scripture, health, or family council) that outlasts this decade.',
  },
  {
    id: 'card-13',
    name: 'The Crucible of Loss',
    sphere: 'trials',
    archetype: 'The Mourner',
    shortMeaning: 'Grief held together binds like iron; grief hidden apart breaks like glass.',
    longMeaning:
      'When tragedy strikes, the sovereign family weeps openly together. Sorrow shared becomes sacred oil.',
    reflectionQuestion: 'Is there unexpressed grief or unspoken disappointment within your family that needs tears?',
    dailyAction: 'Create space to listen without trying to "fix" or minimize someone else’s pain.',
  },
  {
    id: 'card-14',
    name: 'The Table of Honor',
    sphere: 'hearth',
    archetype: 'The Feast',
    shortMeaning: 'Food cooked with love and eaten in laughter is medicine for the nervous system.',
    longMeaning:
      'Around the dinner table, thrones are absent. Everyone breaks the same bread and receives an equal hearing.',
    reflectionQuestion: 'How often does your family sit down together without a screen glowing in the corner?',
    dailyAction: 'Gather for a meal where screens are put away and each person shares one high and one low.',
  },
  {
    id: 'card-15',
    name: 'The Living Covenant',
    sphere: 'legacy',
    archetype: 'The Scribe',
    shortMeaning: 'A covenant written in stone fades; a covenant written on hearts endures the flood.',
    longMeaning:
      'Your Family Bible is not a dusty antique; it is an active compass re-read and embodied every week.',
    reflectionQuestion: 'Does your family know what your core values are, or are they guessing based on your mood?',
    dailyAction: 'Read one decree from your Family Bible together today.',
  },
  {
    id: 'card-16',
    name: 'The Steady Lantern',
    sphere: 'hearth',
    archetype: 'The Beacon',
    shortMeaning: 'A steady flame does not roar like a wildfire; it illuminates the path step by step.',
    longMeaning:
      'Predictable rhythms and emotional consistency in parents provide children with lifelong psychological safety.',
    reflectionQuestion: 'Are your reactions predictable and reassuring, or do family members walk on eggshells around you?',
    dailyAction: 'Maintain an even temper through an unexpected disruption today.',
  },
  {
    id: 'card-17',
    name: 'The Courage to Sever',
    sphere: 'trials',
    archetype: 'The Pruner',
    shortMeaning: 'The vine dresser prunes healthy branches so the vineyard may yield rich wine.',
    longMeaning:
      'Sometimes sovereignty requires establishing firm boundaries against toxic influences, addictions, or destructive relatives.',
    reflectionQuestion: 'What unhealthy influence or toxic obligation are you tolerating that threatens your home’s peace?',
    dailyAction: 'Say a respectful but absolute "no" to something that drains your family’s emotional life.',
  },
  {
    id: 'card-18',
    name: 'The Shared Song',
    sphere: 'hearth',
    archetype: 'The Minstrel',
    shortMeaning: 'A family that sings together casts out the spirit of heaviness.',
    longMeaning:
      'Joy is not a luxury for easy times; it is a defensive weapon against despair.',
    reflectionQuestion: 'When was the last time pure playfulness and unscripted laughter filled your hallway?',
    dailyAction: 'Play joyful music in the house, dance, or tell a silly story together.',
  },
  {
    id: 'card-19',
    name: 'The Honest Scale',
    sphere: 'stewardship',
    archetype: 'The Just Ruler',
    shortMeaning: 'Wealth gotten by vanity diminishes; wealth gathered by honest labor endures.',
    longMeaning:
      'Teach the rising generation to honor debt, pay fair wages, and treat every worker with the dignity due a sovereign soul.',
    reflectionQuestion: 'Are you modeling financial integrity and generosity, or financial anxiety and greed?',
    dailyAction: 'Review your household budget with gratitude and set aside an intentional gift for someone in need.',
  },
  {
    id: 'card-20',
    name: 'The Sacred Pause',
    sphere: 'hearth',
    archetype: 'The Sabbath',
    shortMeaning: 'The bow that is never unstrung will break in the hour of hunting.',
    longMeaning:
      'A sovereign family knows how to cease striving. One day in seven, the work is declared finished and the feast begins.',
    reflectionQuestion: 'Do you practice a real day of rest, or is your weekend merely a different flavor of frantic toil?',
    dailyAction: 'Designate a restful rhythm: an afternoon of walking, reading, and gentle cooking together.',
  },
  {
    id: 'card-21',
    name: 'The Iron Compass',
    sphere: 'legacy',
    archetype: 'The Wayfinder',
    shortMeaning: 'When the fog rolls in, look not to the opinion of the crowd, but to the needle of truth.',
    longMeaning:
      'Fashions and cultural manias change with the season. The sovereign household anchors itself to timeless moral virtues.',
    reflectionQuestion: 'What principle are you standing on that the broader culture currently mocks?',
    dailyAction: 'Reinforce a timeless virtue with your children or loved ones today.',
  },
  {
    id: 'card-22',
    name: 'The Healer’s Balm',
    sphere: 'stewardship',
    archetype: 'The Physician',
    shortMeaning: 'Words can pierce like a sword, but the tongue of the wise brings healing.',
    longMeaning:
      'When someone in your family has failed publicly or privately, do not join their accusers. Wrap them in unconditional belonging.',
    reflectionQuestion: 'Who in your family is currently nursing a hidden bruise or shame?',
    dailyAction: 'Offer unconditional reassurance: "Nothing you do could make me stop loving you."',
  },
  {
    id: 'card-23',
    name: 'The Sentinel on the Wall',
    sphere: 'trials',
    archetype: 'The Watchman',
    shortMeaning: 'He who guards his mouth preserves his life, but he who opens wide his lips comes to ruin.',
    longMeaning:
      'Guard the gates of your mind and the eyes of your young from predatory content and cynical cynicism.',
    reflectionQuestion: 'What digital streams entering your home need a filter of wisdom?',
    dailyAction: 'Audit your media habits today and replace one hour of doom-scrolling with family conversation.',
  },
  {
    id: 'card-24',
    name: 'The Crown of Humility',
    sphere: 'legacy',
    archetype: 'The Elder',
    shortMeaning: 'The highest sovereign wears a crown woven from servant’s tow and grandfather’s tears.',
    longMeaning:
      'At the end of all our journeys, sovereignty is revealed not as conquest, but as radical fidelity to those we love.',
    reflectionQuestion: 'When your days are counted, what do you want your loved ones to whisper by your bedside?',
    dailyAction: 'Live today as if this evening were the summary of your entire legacy.',
  },
]

export function cardById(id: string): OracleCard | undefined {
  return ORACLE_CARDS.find((c) => c.id === id)
}

/** A fresh shuffled order of all 24 card ids. */
export function shuffledDeckOrder(): string[] {
  const ids = ORACLE_CARDS.map((c) => c.id)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids
}
