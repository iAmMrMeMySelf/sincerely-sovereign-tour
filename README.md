# SincerelySovereign Tour — clean rebuild

A guided, cinematic, interactive journey that helps a family build its Family
Bible through mythic storytelling, reflection, and daily alignment with the
Flame Guide.

Clean rebuild, December 2026. The September 2026 Google AI Studio build was
used as reference only — its content, design, and deck data — and was **not**
patched or carried forward. There is no Covenant Anniversary gate geometry in
this codebase, no placeholder oracle, and no backend.

## What works

- **Home** — the five Tour stages and the four Desert Journey waypoints
  (Well of Self-Governorship, Crucible of Living Truth, Ancient Tree of
  Generations, Sanctuary of the Hearth), with their stories, Flame Guide
  whispers, reflection prompts, and pillar gifts.
- **Daily Oracle** — a real deck of 24 cards in four spheres (Hearth 7,
  Stewardship 5, Trials 7, Legacy 5). Draws are random with no repeats until
  the deck is spent, then the deck reshuffles. Card flip animation, meaning
  panel, reflection box, and "Share to Family Bible" that actually saves.
- **Family Bible** — six working chambers (Reflections, Pillars, Vows,
  Boundaries, Dedication, Lineage). Reflections, vows, boundaries,
  dedication, and lineage entries persist in the browser's localStorage.
  The **Export** button downloads a real, self-contained `family-bible.html`
  of the whole Bible — cover, pillars, vows, table laws, boundaries,
  dedication, lineage, and reflections.
- **Journal, Rituals, Deck, Profiles, Sanctuary** — present in navigation
  and honestly marked "coming soon." They are not fake working screens.

## What it does not do (by design)

- No accounts, no auth, no payments, no backend, no API keys. The Bible
  lives on the device that built it (localStorage). The oracle is a real
  deck, not a live AI — there is no Gemini call in this app.
- No Covenant Anniversary file. The gate geometry stays lore, not code.

## Source of the content

All card text, pillar text, waypoint stories, vows, boundaries, decrees,
and dedication are verbatim from the September 2026 build's data
(`storyContent.ts` and the old app's Family Bible defaults). No card
meanings were invented for this rebuild. The one judgment call: the old app
carried two different five-pillar sets; this build uses the full set from
`storyContent.ts` (Temperance of Speech, The Welcoming Hearth,
Truthfulness, Shelter of Childhood Wonder, Generational Honor), which is
the set tied to the waypoints and the consecrated seeds.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # type-checks, then builds into dist/
```

## Deploy to GitHub Pages

The Vite `base` is set to `/sincerely-sovereign-tour/`, matching the repo
name. After pushing to GitHub:

1. Repository → Settings → Pages → Build and deployment → **GitHub Actions**.
2. Use the standard "Static HTML" workflow, or publish the `dist/`
   directory from a workflow that runs `npm install && npm run build`.
3. The site goes live at `https://<user>.github.io/sincerely-sovereign-tour/`.

Because the app is fully static (no server, no API calls), Pages is all it
needs — there is no dev-server connection to drop, which was the cause of
the old Studio preview closing out on a phone after about a minute.
