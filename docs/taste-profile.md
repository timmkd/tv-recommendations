# Taste Profile & Prediction System

For data formats, API routes, and coding patterns, see `CLAUDE.md`.

## Rating Distribution (244 rated shows)

| Rating | Count | Meaning |
|--------|-------|---------|
| 5★ | 5 | Exceptional - all-time favorites |
| 4.5★ | 21 | Loved it - strong signal |
| 4★ | 90 | Good solid show |
| 3.5★ | 55 | Enjoy but don't love |
| 3★ | 47 | Still good |
| 2-2.5★ | 26 | Dropped or disappointed |

### Solo vs Together — it's about VARIANCE, not a lower ceiling (revised May 2026)

The old read ("solo allows deeper engagement → higher ratings") was a survivorship artifact. The real picture:

| Set | Solo | Together |
|-----|------|----------|
| **Kept only (excl dropped)** | 3.77★ (n=91) | **3.73★ (n=77)** — near parity |
| Incl dropped (old methodology) | 3.74★ (n=95) | 3.46★ (n=101) |

**Together is the high-variance lane, not the low-ceiling lane.** Of 28 dropped shows, **24 are together** (avg 2.56★) vs only **4 solo** (avg 3.00★). A together show that *survives* rates essentially as high as a solo one — the gap is created entirely by together shows that get **dropped hard** (Helen-fit failures: fizzle, bleak, procedural fatigue, character-investment failure).

**Implication for predictions:** don't apply a blanket "together penalty." Instead screen aggressively for **drop risk** up front (the failure modes below + the strict 2-episode test). If a together show clears that filter, predict it near solo levels. The danger in the together lane is a 2★ drop, not a capped 3.5★.

## The 5★ Shows

- **Severance** (solo) - psychological sci-fi, mind-bending
- **Parks and Recreation** (solo) - comfort workplace comedy
- **The Office** (solo) - comfort workplace comedy
- **Chernobyl** (together) - WWII-era true story, prestige limited series
- **The West Wing** (together) - prestige political drama

### Predicting a 5★ (added Sep 2026)

Two routes reach 5★, and until Sep 2026 **neither had ever been predicted** — 220
predictions sat under a 4.5★ wall while the formula's own arithmetic cleared 5.0 for
two shows. The wall was habit. Breaking Bad (5★ solo) and Band of Brothers (5★
together) were the corrections.

1. **Prestige route — peak execution + a delivered payoff** (Chernobyl, Severance, The
   West Wing). Predictable, and the one to actually use. Requires: no
   cancelled/unresolved risk, no known weak season, and a real payoff — this user
   rates the *landing* hardest (Dark 4.5★ *for* being "beautifully resolved"; Sherlock
   capped at 4.5★ because "the last season wasn't quite as good").
2. **Comedy route** (Parks, The Office US). **Not a rewatch artefact** — user-corrected
   2026-09-10: *"they would have been five stars even on original watch… I haven't
   found a show to rival them."* The rewatch notes are a consequence of the 5★, not
   its cause. So a first-watch 5★ comedy is possible in principle.

**But the comedy route is empirically closed: the base rate is 0 for 38.** Every
comedy after 2009 caps at 4.5★ (B99, Lower Decks), with a dense 4★ wall beneath it
(Abbott Elementary, Superstore, Schitt's Creek, Veep, Community, Mrs. Maisel). The
format has been deliberately restaged twice and did not reproduce — **The Paper 4★**
(Greg Daniels, mockumentary workplace ensemble, same universe: the closest possible
comp, a full star short) and **The Office AU 2024 2★**.

**Rule: never predict a new comedy above 4.5★.** What would flip it: a 7+ season
ensemble workplace comedy with genuine multi-season character-growth arcs in a warm —
not cynical, not zany — register. The modern release model rarely commissions one,
which is why the slot has stayed empty; it is *not* a limit on the user's scale.

---

## Solo Profile

**Core tastes:** Psychological depth, mind-bending narratives, exceptional acting. Sci-fi that makes you think. Easy rewatchable comedies. **Jaw-dropping reveals and twists.**

**Loves:**
- **Jaw-drop reveals and twists** - "One of my absolute favourite things in a TV show." Dark 4.5★, Foundation S3 finale. Shows that deliver surprises and payoffs are highly valued.
- Psychological sci-fi (Severance 5★, Black Mirror 4.5★, Dark 4.5★, Silo 4.5★, Foundation 4.5★, Stranger Things 4.5★, Pluribus 4.5★ - "This is the type of sci fi I love. So much.")
- Comfort workplace comedies (Parks & Rec 5★, The Office 5★, Brooklyn Nine-Nine 4.5★)
- Easy bingeworthy shows (Superstore 4★, The Paper 4★ - "surprisingly good easy watch")
- Star Trek universe (Lower Decks 4.5★, Strange New Worlds 4★, Discovery 4★)
- Marvel/superhero completionist (Loki 4.5★, WandaVision 4★, What If...? 4★, Jessica Jones 4★)
- Sharp satire/dark comedy (The Great 4.5★, Barry 4★, Fleabag 4★)
- True story dramas (Dopesick 4★ - "love based on true stories")
- Australian content - stated preference (Total Control 4★, Newsreader 3.5★, Boy Swallows Universe 3.5★)
- Musical theatre - stated preference (Schmigadoon! 4★)

**Avoids:**
- Cancelled unresolved shows (Big Door Prize 2.5★ - "I hate when cancelled unresolved")
- Declining quality in later seasons (Arrested Development 4★ - "s05 was rubbish")
- Too intense AND slow (Mindhunter 2.5★)
- Shows that fizzle (Travelers 3★ - "fizzled out towards the end")
- **Animation without franchise hook** - Animated hits (Lower Decks, What If) are franchise-driven. Adult animation without IP attachment faces a barrier. Apply -0.5★.

---

## Together Profile (with Helen)

**Core tastes:** Spy thrillers, period dramas, prestige true stories, light mysteries, easy watches. Shows need momentum to keep Helen engaged.

**Loves:**
- **Mystery/spy/crime** (avg 4.2★+): Slow Horses 4.5★, Sherlock 4.5★, Bodyguard 4★, The Americans 4★, Homeland 4★, The Diplomat 4★, Only Murders 4★
- **DRY WIT + GROUNDED characters, NOT zany (refined May 2026, user-flagged):** Helen gravitates to dry/deadpan/grounded characters and bounces off zany/absurd/silly ones — often within the *same* show. Loves: the "grumpy dry wit" archetype (Jackson Lamb — "loves his one-liners so much"; Ron Swanson — but *not* the broader zany Parks cast), the Tina Fey/Alec Baldwin grounded dynamic in 30 Rock (but *not* zany Tracy Jordan), and grounded family sitcoms (Modern Family 3.5★, The Big Bang Theory 3.5★). This is the character-level texture of the silliness axis: dry/grounded → Helen; zany/absurd → "less Helen". Explains 30 Rock landing 3.5★ together (she watched it for Liz/Jack, not Tracy), and why a dry-wit anchor can pull solo-leaning comedy into together.
- Period dramas (The Crown 4.5★, Bridgerton 4★, The Gilded Age 4★, A Gentleman in Moscow 4★)
- Prestige true stories (Chernobyl 5★, Lessons in Chemistry 4.5★, Unorthodox 4★)
- Easy watches (Nobody Wants This 4★, Gilmore Girls 4★, The Four Seasons 4★ - "good pace and an easy watch")
- Family sitcoms — broader appeal for Helen (Modern Family 3.5★, Big Bang Theory 3.5★)
- WWII + True Story + Uplifting = near-guaranteed hit (A Small Light 4★, All the Light We Cannot See 4★)
- Procedural/case-of-the-week formats (The Rookie 4.5★, The Pitt 4★, Fringe 4★ — abandoned in its final season, see **Late-run fizzle** below)
- Low-commitment limited series (Manhunt 3.5★, Quiz 3.5★ - "low intensity, low commitment")
- Legal/political dramas (The Good Wife 4★, The West Wing 5★, Total Control 4★)

**Helen Dislikes** (canonical list):
- Superhero content
- Crude humor, graphic sex/language (tolerates if show is gripping enough)
- Slow pacing **in plot-driven genres** (Severance "too slow for helen", Fargo, Normal People). NOTE: Slow pacing is fine with likeable characters + light tone (The Four Seasons 4★)
- Sci-fi/fantasy
- Shows that get boring mid-run (Elsbeth 3★, Night Agent 3★, Elementary 3★)
- Drawn out mysteries (The Agency 3.5★, Paradise 3.5★)
- Shows where nothing happens early (The Artful Dodger 2.5★)

**Together Failure Modes** (don't conflate these):
- **Fizzle** - starts strong, loses momentum (Killing Eve 3★, Tehran 3★, A League of Their Own 2.5★)
- **Bleak/punishing** - too dark from the start (Happy Valley 2★, MobLand 2.5★)
- **Procedural fatigue** - format gets boring in S2+ (Elementary 3★, The Resident 3★)

**REJECTED hypothesis (tested 2026-09-23): "low-content-risk comfort shows get under-predicted".** It fit three shows — The Four Seasons (3.5★→4★), Matlock (3.5★→4★), The Other Bennet Sister (4★→4.5★), all together, all +0.5★ — and The Other Bennet Sister's note supports the mechanism (*"easy to watch while kids were around... didn't have to worry what might pop up if a kid walked in"*). **But Manhunt (4★→3.5★) and Quiz (4★→3.5★) are the same comfort class and moved the opposite way**, and the profile already files both as "low intensity, low commitment". Comfort/content-safety does NOT predict the residual direction. Do not re-derive this rule; the +0.5★ trio is better explained by regression toward the 4★ cluster (see **Prediction Accuracy**).

---

## Dark Content & Difficulty Rules

**Default rule:** Dark content → **SOLO** unless specifically engaging for Helen.

| Content Type | Solo/Together | Examples |
|--------------|---------------|----------|
| Dark prestige antihero dramas | SOLO | Succession, Peaky Blinders |
| Serial killer / studying evil | SOLO | Mindhunter, Blackbird |
| Punishing (must skip scenes) | SOLO or SKIP | Happy Valley |
| Dark but engaging with purpose | CAN work together | Handmaid's Tale 4★, Unbelievable 4★, Adolescence 4★ |
| Bleak but SHORT (3-6 eps) | CAN work together | **Time 3.5★** (bleak prison drama, but 3 eps = low-commitment buffer) |

**The skip-scenes test:** If you have to skip scenes, the show has failed its contract.

**The short-buffer caveat (validated May 2026):** Don't reflexively flip bleak content to solo — **length matters**. The Happy Valley drop was a *long-runway* bleak show. A short bleak prestige limited series (Time, 3 eps, 3.5★ together) can work as a couple because the commitment is low and enjoyable characters carry the slow tone before it becomes punishing. Apply the bleak→solo default to long/open-ended dark shows; for 3-6 episode bleak limiteds, together is viable with a strict-2-ep test.

**Helen's True Crime Paradox:** Loves true crime/spy podcasts but not serial killer TV. Audio creates distance; TV puts you IN the scene. "Loves true crime podcasts" ≠ "Will enjoy Mindhunter."

**True-crime/scandal — COMPELLING beats LIKEABLE (validated May 2026, user-flagged):** The axis is NOT whether the real people are sympathetic — it's whether there's **propulsion**. Watched all three seasons of **American Crime Story 3.5★ together** (O.J., Versace, Impeachment) — unlikeable real people, but a case/trial/manhunt engine + systemic stakes + a cultural moment unfolding ("I really enjoy watching how a cultural moment unfolds" — Quiz 3.5★). DROPPED **A Very British Scandal 2★** AND **A Very English Scandal 2★** — same unlikeable-real-people territory, but slow *chamber-pieces* with no case engine, so "nothing happens / no one to root for." **Rule:** true-crime/scandal with a propulsive case or cultural-moment engine = together watch (3.5-4★); a slow character study of awful people = drop. The fraud-exposé cluster lands ~3.5★ when propulsive (The Dropout 3.5★, Quiz 3.5★, Apple Cider Vinegar pred 3.5★). The failure mode here is **momentum, not sympathy** — don't penalise unlikeable real people if the engine propels.

**Purposeful difficulty works when:** PURPOSE (something to say), PAYOFFS (difficulty leads somewhere), MOMENTUM, SYSTEMIC VILLAIN (critiques systems, not just individual evil), CAMERA SYMPATHY (with people fighting darkness).

**Purposeful difficulty fails when:** Dark for darkness' sake, individual evil without broader context, no lesson, "felt pointless," watching suffering without agency.

**The "cultural moment" test:** Do you want to discuss it afterward? If yes, difficulty was worth it. If you just want to forget it, it was punishing.

---

## Key Drop Patterns

1. **Character Investment Failure** - Don't like characters by ep 3-4 = drop (Station 19 2★, Bad Monkey 2.5★, The Buccaneers 2.5★, A Very British Scandal 2★, A Very English Scandal 2★). **Caveat for true-crime/scandal:** unlikeable real people are fine *if propulsive* (American Crime Story 3.5★) — these two Scandals failed on **momentum**, not sympathy (slow chamber-pieces). See "Compelling beats likeable" above.
2. **Momentum Loss** - "Nothing happens" = abandoned (Artful Dodger 2.5★, Home Before Dark 2.5★)
3. **Season 2 Decline** - Many shows get boring in S2 (Elementary 3★, The Resident 3★, Night Agent 3★, Swagger 3★)
4. **Weak Payoffs** - Unsatisfying resolutions (Suspicion 3★, Homecoming 2.5★). Shows need momentum AND satisfying payoffs.
5. **Punishing Difficulty** - Dark without purpose (Happy Valley 2★, MobLand 2.5★)
6. **Cancelled/Unresolved** - (Big Door Prize 2.5★, Sunny 2.5★)
7. **Comedy Killers** - Action + Comedy hybrid (Mr. & Mrs. Smith 2★, The Tick 2.5★), slow pacing in comedy, unlikeable characters (Bad Monkey 2.5★)
8. **Quiet abandonment — the 3★ floor (Aug 2026)** - Distinct from every pattern above, which involve active dislike and land at 2-2.5★. Here the show is *fine* and simply loses to the backlog: several episodes in, never came back, no complaint beyond inertia. **Ghosts 3★** ("not terrible… just finding myself reaching for other shows") and **Monk 3★** ("not bad… so much more on offer that investing in it seemed like an effort"). Both were **partial watches**, so treat the rating as a verdict on the *hook*, not on the show's ceiling — and as a capped, not final, score.

9. **Late-run fizzle — abandonment WITHOUT a rating penalty (Sep 2026)** - The mirror image of quiet abandonment, and the one pattern where *not finishing a show says nothing bad about it*. A long run is genuinely loved, the final season peters out, the show is abandoned there, and the rating stays **high** because it grades the strong seasons. **Fringe 4★ together** ("really enjoyed the whole thing up until the last season, when it petered out… never finished S5, and by now it's so long ago that starting again just to finish the last season isn't worth it"). Same shape as **Sherlock 4.5★** ("would have been 5★ if the last season…") and **The Crown 4.5★** — both loved, both late-declining, both rated near the top.
   - **Do NOT read an unfinished show as a negative signal.** Check *where* it was abandoned. Bailing in ep 2-4 is a hook failure (patterns 1-8); bailing in a final season after four strong ones is a completion failure, and the show still earns 4-4.5★.
   - **Do NOT mark these `dropped`.** `dropped` means "decided against", drives a Trakt list, hides the show from every view, and its cohort (28 shows, together avg 2.56★) is the evidence base for together drop-risk. A late-run abandonment is not a Helen-fit failure and would corrupt that average. Record it as `status: watching` with the story in `reviewNote` — see `scripts/record-fringe.ts`.
   - **The re-entry cost is real and permanent.** Once a serialised show is years cold, the user will not restart it to close out one season. Treat a stalled late-season serialised show as *finished in practice* — never recommend "go back and finish it".

---

## Solo vs Together Decision Logic

### General Rules

- **Solo:** psychological depth, cerebral complexity, slow-burn, Trek, Marvel, experimental, workplace comedy, crude humor, dark/satirical, animation
- **Together:** spy thrillers, prestige limited series, WWII stories, procedurals, easy watches, period dramas, mystery-comedy, family sitcoms, legal/political

### Comedy-Specific

**Core principle:** Pure Comedy = Solo. A genre backbone *can* pull comedy Together — **but only if the tone is heartwarming/gentle; silly/zany comedy stays Solo regardless of backbone** (the real Helen dial — see below).

```
Is the primary genre Comedy (not Comedy + Crime/Mystery)?
├─ YES: Likely SOLO
│   ├─ Workplace/mockumentary (non-family) → SOLO
│   ├─ Crude/adult humor → SOLO (dealbreaker for Helen)
│   ├─ Dark/satirical → SOLO
│   └─ Family sitcom format → TOGETHER (exception)
└─ NO: Check the backbone genre
    ├─ Spy/Mystery/Crime + Comedy → TOGETHER only if gentle/warm; SILLY → SOLO (B99)
    ├─ Procedural + Comedy → TOGETHER
    ├─ Action + Comedy → AVOID (2.50★ avg)
    └─ Sci-Fi + Comedy → SOLO
```

**Helen's comedy axis = SILLINESS, not genre (key, May 2026 — user-flagged):** Within comedy, what flips a show TOGETHER is a **heartwarming / feel-good / relatable** register; what keeps it SOLO is **silly / zany / quirky / absurd** humour ("less Helen"). This *overrides* the backbone branch above — a crime/mystery backbone only helps if the tone is gentle. Evidence: Man on the Inside S1 4★ (heartwarming) together **vs** Brooklyn Nine-Nine 4.5★ (silly, *also* a crime backbone) solo; The Four Seasons 4★ (warm/relatable) together **vs** Rosehaven (quirky) solo.

**Schur exception — it's TONE (silliness), NOT the crime backbone (corrected May 2026, user-flagged):** Schur shows default solo (Parks 5★, Office 5★, B99 4.5★) and flip TOGETHER only when the register is **heartwarming / feel-good / gentle — i.e. dialled DOWN from Schur's usual silliness.** **A Man on the Inside S1 4★ together** worked because it was warm and feel-good (Ted Danson's understated charm), not because of its undercover-mystery plot. The crime backbone is **incidental** — Brooklyn Nine-Nine has a crime backbone too but is *silly*, so it stays SOLO (Helen finds it less enjoyable). **Validating data (in progress):** Man on the Inside **S2** leans harder into the silly register — Tim loves it more, but Helen is enjoying it *less*. So the Helen dial is silliness, full stop: heartwarming → together, silly/zany → solo. (Earlier I wrongly credited the "crime backbone"; B99 disproves that.)

**Rosehaven counter-example (May 2026):** **Rosehaven** (gentle Australian small-town character comedy) was recommended **together** on "Australian + light tone could work together" — and it missed badly. Helen "hated it... pointless and boring," with the female lead "so annoying" (her Character-Investment-Failure signature). The reason it failed isn't a missing genre backbone — it's that its **quirky** humour and off-putting lead gave Helen nothing to connect with. Contrast the together wins, which are **heartwarming + relatable** (The Four Seasons 4★, Man on the Inside S1 4★): warmth Helen *connects* with flips comedy together; quirky/odd character comedy stays **SOLO**. Now solo (Tim continuing solo, unrated pending a few more episodes).

**Constructed-reality / semi-scripted comedy (May 2026):** Tim loves the conceit — **Jury Duty 4★ solo** ("laughed my head off") — but it's firmly **SOLO** (showed Helen, she "didn't find it funny"). The format alone doesn't carry it: the follow-up **Jury Duty Presents: Company Retreat** was **dropped after 2 eps** ("unoriginal and not funny," left unrated). What made Jury Duty work = warmth + originality + a sweet "mark" to root for + genuine belly-laughs. Relevance to **The Rehearsal** (Nathan Fielder): shares the constructed-reality scaffolding (positive — Tim engages with the conceit and isn't cringe-averse), but a colder, more cerebral register vs Jury Duty's warm belly-laughs — so it's a partial comp, not a clean uplift. The Rehearsal lands ~4★ solo, high-variance.

**Best combos:** Pure Comedy 3.95★, Comedy + Animation 4.25★ (solo), Comedy + Crime/Mystery 3.75★ (together)

---

## Creator & Studio Signals

Creator/producer is a strong predictor **because it predicts a consistent format + tone.** Trust it *within* a creator's signature format; discount it when they step outside it (or when it's a derivative remake by other hands).

### Hello Sunshine (Reese Witherspoon) → reliable TOGETHER, ~3.7★ floor
User-flagged and validated (May 2026; Daisy Jones confirmed Jun 2026). Every rated Hello Sunshine show was watched **together**, none dropped, avg **3.7★** (n=6):
- Little Fires Everywhere 4★ · The Morning Show 4★ · Daisy Jones & the Six 4★ · Big Little Lies 3.5★ · Truth Be Told 3.5★ · Surface 3★ (the soft spot)
- Daisy Jones & the Six landed **4★** together (predicted 4★ — exact hit; "easy to binge and watch multiples"), hitting the ~4★ ceiling exactly — the binge-momentum is the together win, not a mystery hook this time.
- *The Last Thing He Told Me* — enjoyed together, but NOT yet in the library

**Why it works:** female-led prestige relationship drama almost always built on a **mystery / domestic-thriller hook** (a murder, an arson, an amnesia, a missing husband) = propulsion + relatable leads = Helen's sweet spot. Daisy Jones swaps the thriller hook for pure **bingeable momentum** and still lands 4★, so the floor is the *propulsion + relatable leads*, not the mystery specifically. Treat Hello Sunshine as a safe **3.5-4★ together** pick — a dependable floor, ceiling ~4★ (not a 4.5★ smash).

### Schur / Greg-Daniels "Office-lineage" workplace comedy → near-lock SOLO, ~4.4★
- The Office (US) 5★ · Parks and Recreation 5★ · Brooklyn Nine-Nine 4.5★ · The Good Place 4★ · The Paper 4★ · Superstore 4★ (Office-alum Justin Spitzer)
- **The two 5★s are the ceiling of this lane, not its average — and they are closed.** The Paper is the same creator, format and universe and landed 4★. Predict new entries at 4-4.5★; see **Predicting a 5★** above.
- **Exception:** a heartwarming/gentle (NOT silly) register flips it TOGETHER — A Man on the Inside S1 4★. The crime backbone is incidental; B99 is a silly crime-comedy and stays solo (see Schur exception above).

### The guardrail: it's the FORMAT, not the byline
The signal breaks the moment the creator leaves their signature format, or it's a brand remake by other hands:
- **Greg Daniels outside workplace comedy:** Upload 3.5★ (sci-fi), Space Force **2.5★ dropped** — the magic didn't transfer.
- **Brand remake, different creators:** The Office (AU, 2024) **2★** — the name guarantees nothing without the people/format.

So: use creator/studio as a strong *prior*, then anchor on the actual format + tone, not the byline alone. (Mirrors the writer/auteur tone signal — e.g. Richard Gadd → dark psychological → solo.)

---

## Prediction Formula

```
predicted_rating = (IMDB / 2) - 0.5★ + modifiers
```

Base: IMDB/2 minus 0.5★ (validated by 12-show sample showing -0.54★ overprediction at -0.3★).

### Positive Modifiers

| Pattern | Adjustment |
|---------|------------|
| Psychological complexity (Severance-like) | +0.5★ |
| Workplace comedy / ensemble format | +0.5★ |
| Jaw-drop reveals/twists potential (solo) | +0.5★ |
| Australian content (stated preference) | +0.5★ |
| Purposeful difficulty with cultural moment | +0.3★ |
| True story | +0.3★ |
| Limited/complete series | +0.3★ |
| 4+ seasons (longevity signal) — ONLY with a serialised arc or comfort-rewatch status; never on a cold start into an episodic back-catalogue | +0.3★ |
| WWII setting (together) | +0.3★ |
| Mockumentary style | +0.3★ |
| Established 2000s/early 2010s classic | +0.2★ |
| High predicted bingeability (4-5) — PROVISIONAL, see Bingeability | +0.2 to +0.3★ (never lifts a prediction above 4★) |
| Mystery/spy/crime (together) | +0.2★ |
| Pure comedy (no drama tag) | +0.2★ |
| "Easy watch" (together) | +0.2★ |
| Procedural format (together) — requires a serialised spine (season arc / hidden identity / ongoing mystery); pure case-of-the-week gets nothing | +0.2★ |

### Negative Modifiers

| Pattern | Adjustment |
|---------|------------|
| Dark character study, not mystery (Happy Valley effect) | -1.0★ |
| Punishing difficulty, must skip scenes | -1.0★ or SKIP |
| Cancelled/unresolved | -0.5★ |
| Slow-burn/experimental in plot-driven genres | -0.5★ |
| Style over substance risk | -0.5★ |
| "Nothing happens" / weak payoffs risk | -0.5★ |
| Bleak crime, no comedy buffer (together) | -0.5★ |
| Serial killer / studying evil (together) | -0.5★, consider SOLO |
| Animation without franchise hook | -0.5★ |
| Comedy + Action hybrid | -0.5★ |
| Crude humor (together) | -0.5★ or switch to SOLO |
| Low predicted bingeability (1-2) — PROVISIONAL, see Bingeability | -0.3 to -0.5★ |
| New-series volatility (1 season, predicted 4.5★) | -0.3★ (weaker if core sweet spot) |

### Context Rules

- **Spy thriller pacing:** Night Manager predicted 4.5★, S1 landed 3.5★ ("two episodes shorter") → re-rated **4★** after S2 (Helen + Tim "really enjoyed Season 2," awaiting S3). Slow Horses succeeds via tight pacing + Jackson Lamb. Pacing bloat dents spy thrillers but a strong later season can recover them.
- **Together procedural ceiling:** Cap at 4★ (The Pitt predicted 4.5★ → got 4★)
- **Low commitment bonus:** Short limited series (3-6 eps) worth recommending at lower thresholds — and short length also *buffers bleak content* for together viewing (Time 3.5★ together, 3 eps)
- **Dark prestige → default SOLO**
- **True story preferred** over alt-history
- **Show status:** Ended 3.66★, Returning 3.64★, Canceled 3.26★ (danger)

---

## Bingeability

A second rating axis, tracked separately from the star rating since Aug 2026. **1-5 integers, user-entered in the app** (`bingeability` column; `predictedBingeability` holds the AI estimate). It measures how easily the show is watched — deliberately NOT how good it is.

| | Label |
|---|---|
| **5** | Couldn't stop - wanted to keep going |
| **4** | Very easy to keep watching |
| **3** | Easy enough, watched steadily |
| **2** | Needed effort to keep going |
| **1** | A struggle to get into |

**Recording convention (decided Sep 2026):** ONE score per show, not a hook/sustain split. The number is a **blend**; when a show's start and finish differ, that shape goes in the review note ("slow start, unstoppable finish"). Do not add a second numeric field — this was considered and rejected as over-engineering.

> **STATUS (2026-09-09, rev 2): 80 shows scored — the axis is VALIDATED as a distinct signal, the WEIGHTS are not.** The scored set is deliberately skewed to shows Tim rated 3-5★ (only one show at 3★, none below, no dropped shows), and he has decided **not** to score the low end. Two consequences, both permanent: (1) the negative weights can never be validated, so they are **retired** rather than pending — low-hook risk is carried by the structural modifiers instead; (2) with only 3 of the 80 scored shows holding a stored Trakt score, whether bingeability adds anything **over** IMDB/Trakt is untestable, so the positive weights stay PROVISIONAL and out of the formula.
>
> **The axis has two validation points (updated 2026-09-23): n=2, both exact.** Malcolm in the Middle: Life's Still Unfair (predicted binge **5**, scored **5**) and The Other Bennet Sister (predicted binge **5**, scored **5**) are the only times a stored `predictedBingeability` has ever met a user score. Before 2026-09-10 the overlap was ZERO. **Two points derive nothing**: they cannot move the weights, cannot establish a meaningful MAE (0.00 on n=2 is not validation), and do not lift the PROVISIONAL status above. Do NOT read the gap between the predicted distribution (mean 3.65; 11% at 5) and the scored distribution (mean 4.19; 43% at 5) as predictor bias: the scored set is **completion-selected** — Tim scores only shows he finished, and finishing is itself selected on high bingeability — while the predicted set is mostly unwatched watchlist. No blanket recalibration is justified from that comparison; only rule-driven, per-show changes are. **Why the overlap grows so slowly, and the fix (2026-09-23):** a score can only meet a prediction when a *predicted* show gets watched — roughly one a month. Predicting bingeability for shows already **in progress** converts that trickle into a forward holdout, because those scores land within weeks. Treat each new overlap point as a data point to log, not as licence to re-weight.

### Why it is a separate axis

Measured on the 84 scored shows (Sep 2026, rev 3):

| Metric | Value |
|---|---|
| r (bingeability vs star rating) | **0.57** (r² = 0.32) |
| Bingeability spread (sd) | **0.83** — range 2-5 used |
| Star spread (sd), same shows | **0.36** — nearly all on 4★ |
| Score distribution | 5: 36 · 4: 29 · 3: 18 · 2: 1 · 1: 0 |

**The axes are correlated, NOT orthogonal** — and since the scored set spans only 3-5★, range restriction *attenuates* r, so the true library-wide figure is likely higher. But bingeability still discriminates where the star scale cannot: on shows rated almost identically, it varies more than twice as much. That is the point of it. (Context: 128 of 214 rated shows sit at 3.5★ or 4★, so the star scale has ~1.5★ of usable range.)

**CORRECTION — the earlier "orthogonal at the top" claim was wrong.** It was built by mining review notes for binge language and reading *silence* as evidence of low bingeability. Every show cited as proof went the other way once actually scored: Dark 4, Sherlock 4, and Foundation, The Crown, Murderbot and Pluribus all **5**. Absence of binge language in a note means nothing. Do not infer this axis from note text.

### The real structure: sustain vs hook

The single score blends **hook** (how fast it grabs) and **sustain** (whether you can stop once in). Three shows state the split explicitly: **Dark** 4.5★/binge 4 ("super bingeable at the end… the start took a little to get into — that's why bingeability isn't 5 star"), **Homeland** 4★/binge 4 ("start of seasons were often a slow grind but the end is always hard to stop watching"), **The Handmaid's Tale** 4★/binge 5 ("five star bingeable at the end of seasons although not always at the start").

The two halves predict **opposite** things:

- **Sustain is NECESSARY for a top rating.** All 21 shows rated ≥4.5★ score binge ≥4 — no exceptions. The three at 4 rather than 5 (Dark, Sherlock, The Great) are hook-limited, not sustain-limited. **The Bear (Oct 2026) is the boundary case from the other side:** the note is as effusive as any 4.5★ ("I forgot how much I love the show's script and the performing… beautifully made"), yet it scored binge **3** and landed **4★**. Praise for craft does not clear the 4.5★ bar when the watch itself was a push; the rule holds at n=22.
- **Sustain is NOT SUFFICIENT.** Binge 5 spans 4★ (17 shows), 4.5★ (13) and 5★ (5). A compulsive watch is often just a 4★.
- **Hook predicts ABANDONMENT, not quality.** Monk 3★ ("haven't been able to jump on board after about 8 episodes") and Ghosts 3★ ("reaching for other shows") both failed on hook. But **Dark had a weak hook and still landed 4.5★** — because the payoff was real.

**The score is a run-AVERAGE across seasons — not a peak, not a final state (added Sep 2026).** Both new scores say so in the note, unprompted: **Upload** 3.5★/binge **3** ("Earlier seasons were higher in bingeability than the later seasons, so it averaged to a 3") and **Westworld** 3★/binge **3** ("...average to a 3"). A front-loaded show is scored on the whole run Tim actually watched, so a strong S1 does not carry it. This is a third dimension on top of hook and sustain, and it only ever pushes **down**.

- **Momentum decline ≠ quality decline — only momentum drags the average.** **The Crown** declined in quality by its own note ("started to get a little less good as it went on") and still scored **5**. **Sherlock** ("the last season wasn't quite as good") scored **4**, and that is hook-limited, not decay. Westworld and Upload lost *momentum* — the reveals and stakes stopped paying — which is the thing that averages down.
- **Operational test.** Drop ONE level from the peak-momentum estimate when BOTH hold: (a) the run is ≥ 4 seasons, or ≥ 3 with a notorious mid-run collapse; AND (b) the later-run complaint is about **momentum/resolution** (stalling, spinning wheels, reveals that never land, formula fatigue) rather than **quality** (weaker writing, cast changes, less prestige). If the complaint is quality-only, hold the score — that is the Crown precedent. Per-season-closed structures (anthology, one case per series) are exempt: momentum resets rather than decays.
- **Westworld is the counter-example to "withholds answers by design = 5".** It is the strongest-hook serialised mystery box in the library and it scored **3**, because the questions kept accumulating across four seasons without resolving. A mystery box earns top marks only when it *resolves* (Dark 4, Severance 5, Silo 5, Stranger Things 5) or closes per season (Black Mirror 5, White Lotus shape). An open-ended question engine is a run-average **risk**, not an automatic 5.
- **Oscillation averages down too — not only front-loaded decay (The Bear, Oct 2026).** Binge **3** at 4★, mid-final-season, with the shape stated outright: *"all over the place in terms of pacing… episodes where it's a push to watch, which brings the bingeability down, but there are episodes that string together and you just want to see what happens next, which brings it up."* The drag here is **stress**, not momentum loss — "very stressful at times, which makes it difficult to watch" — alternating with propulsive stretches. So a show can have genuine sustain peaks and still average to 3 when the hard episodes are interleaved rather than front- or back-loaded. For prediction: an anxiety-engine prestige drama (kitchen/ER/pressure-cooker format) with a slow S1 should be estimated binge **3**, ramp `Slow open — picks up from S2; worth it.` — and that 3 is a reason to hold the star call at 4★, not to lower it: the stress is purposeful (payoffs, camera sympathy) and the note is still love.
- **The number is the FINAL IMPRESSION, so the averaging is asymmetric (Nov 2026).** User-stated: *"sometimes the final impression left becomes an average, but other times it is where it ended up that leaves the final impression."* A decaying run averages down (Upload 3, Westworld 3); an improving run is scored where it ended up — **Hacks 4** ("low early, more like 4/5 by the later seasons") and **We Were the Lucky Ones 5** (four months between ep 1 and ep 2, then "the entire second half… in only a couple of days"). The shape lives in the review note, which is why the text explainer matters. For estimates: a slow-start-then-grows show gets its sustain-level score with a `Slow open — picks up from ep/S N; worth it.` ramp, not an average; a strong-start-then-fades show gets the average with a `Front-loaded` ramp.
- **Length alone is not decay.** Seven-plus seasons still score 5 when momentum holds: Gilmore Girls 5 (7 seasons, weak S7), The West Wing 5, The Office 5, Parks and Recreation 5, The Rookie 5, Brooklyn Nine-Nine 5. Do not dock for season count — dock only for a momentum complaint.
- **The 4/5 boundary is noisy.** **The Diplomat** (binge **4**) and **The Handmaid's Tale** (binge **5**) carry near-identical notes ("five star bingeable at the end of seasons although not always at the start"). Treat a one-level difference at the top as within noise, and do not fine-tune predictions there.

### The ramp — every bingeability reason must say WHEN it picks up

User-requested, Sep 2026: *"sometimes it's helpful if I need to get through the first
few episodes before it starts to get good."* Hook and sustain are already tracked
above, but the single 1-5 score hides the thing that actually decides whether a slow
show gets watched — **how long the patience window is, and whether it pays**.

**Every `predictedBingeabilityReason` MUST end with a ramp clause in one of these four
fixed forms.** No improvising a fifth:

| Form | Use when | Example |
| ---- | -------- | ------- |
| `Grabs from ep 1.` | hook ≈ sustain, no patience needed | most comedies, procedurals |
| `Slow open — picks up from ep N; worth it.` | weak hook, real payoff waiting | Dark (binge 4, "the start took a little to get into") |
| `Slow open — picks up from ep N, but the payoff is thin.` | weak hook, no arc behind it | Monk (binge-equivalent 3, abandoned at ep 8) |
| `Front-loaded — strongest early, fades from S N.` | hook fine, run-average drags it down | Upload, Westworld (both scored 3 on exactly this) |

Rules for the clause:

- **Give a number, not an adjective.** "Picks up from ep 3" is usable; "picks up
  eventually" is not. If the real answer is a season boundary, say `picks up from S2`.
- **The ramp is about the HOOK; the verdict is about the PAYOFF.** They can disagree,
  and when they do that disagreement is the useful part — a weak hook with a real
  payoff is *commit*, a weak hook with nothing behind it is *don't force it*. This is
  the same split the stick-with-it verdict in the star reason expresses; keep the two
  consistent within a show.
- **Never dock the star rating for a slow start alone** — the ceiling rule and the
  payoff check below still govern. The ramp is navigation, not a penalty.
- **Read the ramp off the data, never off the format (user-raised, Nov 2026).**
  *"I'm noticing you're putting… grabs from ep 1, and I'm wondering if that's just an
  algorithmic repetition."* It was. `Grabs from ep 1.` ended 143 of 210 reasons and
  126 of the 179 rows in the 2026-09-16 backfill, which inferred the ramp from genre
  and format. Checking four Disney+ "Grabs" calls against per-episode scores, three
  were wrong. **Justified**: episodic until ep 9, S2 is the peak. **VisionQuest**:
  climbs from ep 4. **High Potential**: S2 scores lower all season, so it is
  front-loaded. Devs' "picks up from ep 3" had no support either: the pickup is ep 7.
  **Rule:** run `npx tsx scripts/episode-scores.ts <tmdbId>`, read the shape (pilot vs
  the rest, a step up at ep N, a later season's mean below S1's), and confirm it with
  one review search. `Grabs from ep 1.` is a finding, used only when the pilot scores
  at or above the run with no early dip. A "strong pilot, then a weak stretch" show is
  not Grabs. Write `Slow open — picks up from ep N` for the episode where the run
  recovers, and say in the body that the pilot lands (Justified). Per-episode votes
  are thin (10-50), so treat a 0.1-0.2 wobble as noise and look for a sustained step.

**Therefore: a weak hook is only a drag when there is no payoff waiting.** Never cap a prediction for slow-start alone — check the payoff signal first (jaw-drop reveals/resolution is a stated core love). This is exactly what the stick-with-it verdict in the prediction reason exists to express: "weak hook, but commit — the payoff is real" (Dark) vs "weak hook, nothing coming — don't force it" (Monk).

Observed mean star rating by level, for reference (selection-biased, do not read as weights): binge 3 → 3.83★ (n=18) · binge 4 → 4.05★ (n=29) · binge 5 → 4.32★ (n=36).

**Episode RUNTIME is an unrecorded binge driver (added 2026-09-23).** Both of the only two validated binge points are short-form, and the user named runtime unprompted: The Other Bennet Sister — *"hugely easy to binge because the episodes were only 30 minutes long, so it was low commitment but still high enjoyment"* (scored 5) — and Malcolm in the Middle, whose own predicted reason leaned on episode count. Note the distinction: **episode COUNT is already used, episode LENGTH is not.** There is no `runtime` column in the schema, so length is hand-waved per show and can never be validated. Until a column exists, state episode length explicitly in any bingeability reason where it is a factor, so the claim is at least auditable. A ~30-minute episode is a genuine commitment reducer independent of season length.

### Weights — NOT in the formula

| Predicted bingeability | Status |
|---|---|
| 5 | +0.3★ **provisional, not applied** (observed gap over binge-3 baseline: +0.42) |
| 4 | +0.2★ **provisional, not applied** (observed: +0.13) |
| 3 | 0 |
| 2 / 1 | **RETIRED** — cannot be validated (low end will not be scored); use the structural hook proxies below instead |

**Do not add a bingeability term to the prediction formula.** It would risk double-counting what the IMDB/Trakt base already captures, and that overlap is currently untestable. Bingeability's role is **diagnostic and interpretive**: it explains prediction misses and sharpens the stick-with-it verdict.

**Hook proxies (these ARE in the formula).** Low-hook risk is already carried by the structural modifiers, which is why no separate bingeability penalty is needed: the conditional 4+ seasons longevity bonus, the conditional together-procedural bonus (serialised spine required), the "nothing happens"/weak-payoffs penalty, and drop pattern 8 (quiet abandonment). Estimate `predictedBingeability` from the same structure — serialised spine vs pure case-of-the-week, episode length, cold-start back-catalogue size, momentum — and record it as commentary only.

**Ceiling rule (retained):** high bingeability alone never justifies a prediction above 4★. A 4.5★+ call needs a separate craft/payoff signal — that is the "not sufficient" half above.

---

## Rating Source Correlations

| Source | Correlation | Use |
|--------|-------------|-----|
| IMDB | 0.46 | Primary |
| Trakt | 0.47 | Primary |
| TMDB | 0.43 | Backup |
| RT Critics | 0.18 | Ignore |
| RT Audience | 0.13 | Ignore |

RT scores measure consensus, not quality. Many dropped shows had 95%+ RT scores.

### RT Critics vs Audience Divergence (when 20+ point gap)

| Genre | Side With | Record | Action |
|-------|-----------|--------|--------|
| Sci-Fi/Fantasy | Critics | 9-0 | Trust critics, ignore low audience |
| Drama | Critics | 15-7 | Usually critics |
| Action/Adventure | Critics | 6-1 | Trust critics |
| Comedy | Mixed | 3-2 | Case by case |
| **Mystery/Crime** | **Audience** | **0-4** | Low audience = real warning |

---

## Prediction Reason Format

- **Start with rating**: "Predicted X★: [reasoning]"
- **Length**: 400-600 characters with contextualized reasoning
- **Reference similar shows** with ratings: "Similar to Shrinking (4★) and Hacks (3.5★)"
- **Include series status**: COMPLETE, CANCELLED, Returning, LIMITED
- **Flag risk factors** with episode trial guidance:
  - Character-driven: "Give it 3-4 episodes"
  - Slow-burn/complex: "Commit to 4-5 episodes"
  - Procedurals/comedies: "2 episodes is enough to know"
  - Together with Helen-risk factors: "Strict 2-episode test"
- **Explain solo/together reasoning**
- **Give a stick-with-it verdict** — say whether persisting past a slow start is worth it, and why. State the patience window as an episode number where one exists ("slow until ep 3, then commit"), and keep it consistent with the ramp clause in the bingeability reason (see **The ramp**). This is separate from bingeability: a low-binge show with real payoffs earns "commit, it pays off" (Dark 4.5★, an explicit slow burn); a low-binge show with no arc earns "don't force it" (Monk 3★). Where the two disagree, say so.
- **DO NOT mention streaming platform names** (predictions are platform-agnostic)

**Example** (490 chars):
"Predicted 4★: Seth Rogen and Rose Byrne duo comedy about rekindled friendship. Similar to Hacks 3.5★ (edgier duo comedy, solo viewing). Seth Rogen's comedy style tends toward adult/crude humor - The Studio is also solo for this reason. Not a light easy-watch like Nobody Wants This 4★. The 'destabilizing lives' premise suggests messier adult situations. Duo comedies with edge land 3.5-4★ for you. RT 96% but you diverge on comedy. Season 2 returning. Solo viewing - Seth Rogen's style isn't Helen's niche."

---

## Genre Combinations

**Best:** Drama + Sci-Fi 3.86★, Comedy + Crime 3.75★, War & Politics 3.86★
**Worst:** Action + Comedy 2.50★, Action + Crime 2.83★

## Completion Risk

| Predicted Rating | Drop Risk |
|------------------|-----------|
| 3.5★+ | ~0% |
| 3★ | 17% |
| 2.5★ | 65% |
| 2★ | 100% |

If base calculation yields <3★, seriously consider whether to recommend at all.

## Platform Quality Tiers (minor consideration)

Top: Max, Paramount+, Netflix (3.70-3.75★) | Mid: Disney+, Apple TV+, Stan (3.55-3.58★) | Lower: Prime Video (3.31★)

## Prediction Accuracy (May 2026)

**51-show validated sample (Dec 2026):** MAE: 0.40★ (target ~0.5★) | Bias: -0.21★ (formula already corrects via -0.5★ term) | Within 0.5★: 86%

**Range restriction (measured Aug 2026):** 128 of 214 rated shows sit at 3.5★ or 4★ — 60% inside a half-star band, with only 5 shows ever at 5★. The star scale has ~1.5★ of usable range in practice, so an MAE of 0.57★ is worse than it looks. This is the main argument for tracking bingeability as a second, less compressed axis (see **Bingeability**).

**Key lessons:**
- **The formula loses to "always guess 4★" on point accuracy (measured 2026-09-23, n=23 rated non-dropped shows with a stored prediction).** Formula MAE 0.435★ vs constant-4★ MAE 0.348★; within-0.5★ is TIED at 19/23 (83%); r(predicted, actual) = 0.227, OLS slope 0.37. Dropping the four shows the Aug-31 fixes were derived from widens the gap rather than closing it (0.289★ vs 0.158★). Two honest caveats: MAE measures point accuracy only, not the ranking/flagging job the formula actually does, and n=23 is small and 4★-skewed. **Practical rule: treat a sub-0.5★ difference between two predictions as noise** — do not defend a 3.5★ vs 4★ call on formula arithmetic alone, and do not let a headline MAE of ~0.54★ read as skill when the library clusters at 4★.
- Happy Valley (-2.5★): Led to "purposeful difficulty" framework
- Night Manager: predicted 4.5★, S1 felt two eps too long (3.5★), but S2 lifted it to 4★ (net -0.5★) — pacing bloat dents but doesn't sink a spy thriller that recovers
- The Pitt (-0.5★): Together procedural ceiling at 4★
- The Four Seasons (+0.5★): Slow pacing CAN work with likeable characters + light tone
- Normal People: solo prediction correct; the together attempt was a 2-episode DROP (Helen-fit fail, "nothing happening"). Its 2.5★ is a together-drop, NOT a solo verdict — Tim may still try it solo. Now marked dropped.
- Pluribus (exact): Hit psychological sci-fi sweet spot despite new-series volatility
- **Time (exact rating, watch-mode over-flip)**: predicted 3.5★ → rated 3.5★ together. Rating bang-on; but I'd flipped it to solo on bleak-risk and it worked **together** — the 3-ep length buffered the bleakness. Don't flip short bleak limiteds to solo.
- **A Man on the Inside (exact)**: Schur-warm-exception rule validated — Comedy + Crime backbone + gentle register overrode the Schur-solo default. Predicted 4★ together, rated 4★ together.
- **Daisy Jones & the Six (exact)**: predicted 4★ together → rated 4★ ("easy to binge and watch multiples"). Validates the Hello Sunshine 3.5-4★ floor (now n=6, none dropped) and refines the *why*: pure bingeable momentum + relatable leads carries it even without a mystery/thriller hook. Hits the ~4★ ceiling, not above it.
- **Rosehaven (together rec missed)**: Recommended together on "Australian + light tone"; Helen hated it (pointless/boring, annoying lead). Pure character comedy with no genre backbone = SOLO. Corrected to solo. Don't over-apply the Schur warm-exception to backbone-less comedies.
- **Wonder Man (+0.5)**: predicted 3.5★ → rated 4★ solo (call exact). Marvel completionist plus *personal relatability* (film sets, self-tapes — "felt like I was watching an acting class") lifted it above prediction; "the right amount of quirky" confirms quirky is fine SOLO — the quirky penalty is a together/Helen problem (Rosehaven), not a Tim problem.
- **Broadchurch (exact)**: predicted 4★ → rated 4★ together. Together crime-procedural sweet spot validated at its 4★ ceiling — "I would not watch it on my own but love watching with Helen" is the together-lane thesis in one quote.
- **Alice and Steve (+0.5, pref flip)**: predicted 3.5★ solo → rated 4★ **together** ("really easy binge"; Helen "laughed her head off... loves the Kiwi humor of Jemaine Clement"). Cringe/icky premise ≠ Rosehaven-quirky — the operative dial is the humor register: dry-deadpan leads + relatable midlife friendship/parent stakes + 6-ep binge momentum are together strengths. Don't let critic tone-reads ("icky", "exasperating") outrank the silliness dial and momentum signals.
- **Ghosts (-1.0, pref flip)**: predicted 4★ together → rated 3★ **solo**. Pure validation of two existing rules the Feb-2026 prediction predated: the `Sci-Fi + Comedy → SOLO` branch, and the silliness dial ("the premise is too silly for Helen" — verbatim). Second error: it justified 4★ with **Fisk, a *together* comp**, for a show that is solo. Match the comp class to the watch mode — Tim's solo-comedy bar is Parks/Office/B99, and against that bar "a little bit funny" is 3★.
- **Monk (-1.0)**: predicted 4★ → rated 3★ together, watch mode correct. Three modifiers over-fired at once (4+ seasons +0.3, established classic +0.2, procedural +0.2) on a show that is **purely episodic**. "The show doesn't seem to go anywhere… storytelling feels dated… perhaps it would have been better if we watched it when it was airing." Note the hypothesis this *refutes*: old + long-running is NOT a penalty — The West Wing 5★, Parks 5★, Office 5★, Sherlock 4.5★, Grey's 4★ (22 seasons), Gilmore Girls 4★, The Good Wife 4★ are all pre-2015 with 4+ seasons. The discriminator is the **serialised spine**, not age or length.
- **Matlock (+0.5)**: predicted 3.5★ → rated 4★ together. Same lane and same week as Monk, opposite result, and the reason is explicit in the note: "an easy binge to get straight into… we enjoy the intrigue" vs Monk's "doesn't seem to go anywhere". Also the **first counter-example to the Mystery/Crime "side with audience" rule** (RT 91 critics / 65 audience, still 4★) — record now 1-4. Noted, not overturned.
- **Star Trek: Starfleet Academy (exact)**: predicted 3.5★ → rated 3.5★ solo. Validates holding the Trek franchise floor against a cold audience signal (Trakt 6.3) rather than following it down, and the "sci-fi is never Helen's lane" default.
- **All Her Fault (exact)**: predicted 4★ together → rated 4★ **together**, both rating and watch mode right. Validates the domestic-thriller-together shape end to end: a withheld-answer abduction hook + a relatable mother lead + a contained 8-episode ENDED run, with **no bleak penalty applied** despite child-abduction content. Confirms the "dark but purposeful and contained" carve-out (Adolescence 4★, Little Fires Everywhere 4★) rather than the bleak→solo default.
- **Malcolm in the Middle: Life's Still Unfair (+0.5)**: predicted 3.5★ → rated 4★ solo, watch mode correct. Under-predicted because nothing in the modifier table rewards **nostalgia revival at very low commitment** — "Super easy binge and fun nostalgia it was very easy to watch quickly". A four-episode revival of a comfort show is closer to the comfort-rewatch register (Parks 5★, Office 5★) than to an unproven new comedy. Calibration note only, n=1 — do not add a modifier until a second revival lands.
- **The Day of the Jackal (exact; binge 5→4)**: predicted 4★ together → rated 4★ together, both right. Bingeability over-called at 5 on structure alone (assassin-vs-hunter chase, near-miss episode endings): "although it was highly bingeable and we did consume it all quite quickly, it was still easy to put down." **Fast consumption ≠ compulsion** — 5 is reserved for "couldn't stop"; a propulsive chase shape earns 4 unless there is evidence of genuine can't-put-it-down pull. Also: rooting for a morally grey assassin ("the good guys were not necessarily good") worked together because the chase engine propelled it — consistent with *compelling beats likeable*. Binge overlap now n=3 (2 exact, 1 off-by-one at the noisy 4/5 boundary). Calibration note only — no rescan.
- **The Testaments (exact on all three axes; Oct 2026)**: predicted 4★ together / binge 5 → rated 4★ together / binge 5. "Easy watch even when it wasn't an easy watch… lots to be shocked about, in a compelling way… very easy one to continue to come back to." Validates the dark-but-purposeful together carve-out a second time at full length (Handmaid's Tale 4★ was the comp) — a dystopia with a systemic villain and present-day resonance ("a commentary on society") is propulsion for Helen, not bleakness, so no bleak penalty was right. Sequel-to-a-rated-show is the strongest comp class available: both the star and the binge score were inherited directly from the parent and both landed. Binge overlap now n=4 (3 exact, 1 off-by-one). Pure validation — no rule change, no rescan.
- **Harry Potter is a shared favourite IP — TOGETHER, with the kids (user-raised, Oct 2026)**: "one of my favourite things… Helen and I both enjoy it and we will even watch it with the kids." Treat it like Star Trek and Marvel for rating — the loved-franchise lane (Lower Decks 4.5★, Loki 4.5★, SNW 4★), floor ~4★, not the 3.5★ "followed franchise" floor (Starfleet Academy). But unlike Trek/Marvel it is a **family watch**: the fantasy→solo default is overridden by a franchise Helen loves too. Pre-air prediction set to 4★ together; re-derive once the HBO series airs (25 Dec 2026).
- **We Were the Lucky Ones (exact star and mode; binge 4→5; Nov 2026)**: predicted 4.5★ together / binge 4 → rated 4.5★ together / binge **5**. Two bingeability errors in one call. (1) The reason said "heavy subject matter caps consecutive viewing" — refuted outright: *"even though there were a few times we struggled to want to continue when the content was so dense and sad (WW2) we ended up consuming the entire second half of the series in only a couple of days."* Dark-but-purposeful, hopeful together drama does not cap at 4 — The Testaments 5 and The Handmaid's Tale 5 already said so; do not use subject weight as a binge ceiling when the engine is family survival with hope. (2) The ramp was `Grabs from ep 1.` and the truth was *"did not grab from episode one… it took me about four months to move on to episode two."* That is the Dark shape — weak hook, real payoff — and should have been `Slow open — picks up from ep 2; worth it.` Third genuine hook failure to still land 4.5★ (Dark, now this; Homeland per-season), which re-confirms hook predicts abandonment, not quality. Also the highest WWII + true story + hope result yet (A Small Light 4★, All the Light We Cannot See 4★). Binge overlap now n=5 (3 exact, 2 off-by-one at the 4/5 boundary, one each way). Star is pure validation; the heavy-subject binge cap is logged for rescan.
- **Hacks (re-rate 3.5★ → 4★ solo, binge 4; Nov 2026)**: no prediction to score — rated before predictions existed. The note is the lesson: *"The first couple of seasons were hard to keep going with — I was watching because it was critically acclaimed more than because I liked it. The later seasons I enjoyed a lot more, and I'm keen to get onto S5. Bingeability grew the same way: low early, more like 4/5 by the later seasons."* Three things: RT 99 bought persistence, not enjoyment, for two seasons (consistent with RT r=0.18 — ignore); the 4★ is a verdict on *where the show is now*, which is the watch-next signal (see the next bullet); and four stored reasons anchor on "Hacks 3.5★" (Platonic, Girls, Rake, Youth) — a 0.5★ comp shift is noise by the formula's own rule, logged for rescan anyway because Girls leans on Hacks *and* The Bear, both now 4★. Comedy ceiling intact: 4★ after five seasons, still under the 4.5★ cap.
- **A rating is the FINAL IMPRESSION; a prediction is a START decision — keep the two horizons apart (user-raised, Nov 2026)**: *"it often is rated based on where I ended up… sometimes the final impression left becomes an average, but other times it is where it ended up."* So a rating on an in-progress show is a verdict on the show *as it stands*, and that is exactly the watch-next signal: *"I'm giving it a rating based on the fact that I'm currently watching it and really enjoying it, which is valid and relevant to my watch list."* Never discount an in-progress rating for weak early seasons, and expect it to move either way with the run — Hacks rose 3.5★→4★ as S3-4 landed; Grey's Anatomy 4★ (*"loved… very much in the past… so bored of it right now"*) could fall on the same logic. Predictions face the other way: *"if I have to trudge through three seasons of something, that would probably lean towards a lower rating than if I was already through those three seasons and was heavily enjoying it."* **Rule (provisional, n=1 — Hacks; becomes a modifier row on the second case; refined same day on The Leftovers):** the predicted number is the **end-state** rating, and the prediction text MUST name the likely rating of the weak stretch (*"S1 likely 3.5★"*) so shows can be ranked by which is best to *start* — a show that climbs to 4★ after one weaker season beats a flat 3.5★ the whole way (*"that would help me choose a show like The Leftovers over a different show that might have a consistent 3.5 the whole way through"*). A **one-season** ramp costs nothing on the number. A ramp of **two or more seasons** (the "trudge through three seasons" case — Person of Interest) still drops the cold-start prediction **-0.5★** from the end state. Either way the ramp is written `Slow open — picks up from S N; worth it.` — and the prediction text MUST still say what is waiting at the end (*"a show could be really good in the end… should be part of the prediction or advisory"*), so the stick-with-it verdict carries both the cost and the payoff. The episode-scale rule (never cap for a slow start alone — Dark) is unchanged; this is the seasons-scale case it never had. The same holds in the other direction: *"If there's a 5-star show that is predicted as 5 stars but is going to be a slow start, that should be reflected in the text as well"* — the ramp clause and the stick-with-it verdict are where that lives, and the user records the same shape in the review text when scoring (*"I could have found a 5-star show a bit boring at the start, and I might put that into the rating and into the text"*), so always read a rating alongside its note.
- **VisionQuest (-0.5; binge exact; Nov 2026) — Marvel is a COMPLETION lane centred on 3.5★, not a loved lane with a ~4★ floor.** Predicted 4★ solo / binge 4 → rated 3.5★ solo / binge 4. The prediction inherited WandaVision's 4★ ("parent") and named Agatha All Along 3.5★ as the floor; it landed on the floor: *"the quality of this one just wasn't quite as good… plot lines a little bit unbelievable and the script a little bit cliché"*, yet *"I still really enjoyed it… I will continue to watch Marvel TV series and movies."* The library says the same thing at scale: **14 rated Marvel shows average 3.46★, median 3.5★** — 4★+ only Loki 4.5★, WandaVision 4★, What If...? 4★, Jessica Jones 4★, Wonder Man 4★; 3★ or below Hawkeye, She-Hulk, Secret Invasion, Echo, Daredevil (dropped) and Ms. Marvel 2.5★. 13 of 14 were finished, which is what "completionist" means — it describes *watching them all*, not *loving them all*. The Solo "Loves" bullet lists only the top four, and the Harry Potter bullet above groups Marvel with the ~4★ loved-franchise lane — **for Marvel, this bullet supersedes both.** **Rule:** start a Marvel show at 3.5★ and lift it to 4★+ only with a named reason beyond the IP — formal/high-concept invention (Loki, WandaVision, What If...?) or a personal hook (Wonder Man's acting-world relatability). A follow-on does **not** inherit its parent's rating (Agatha 3.5★ and VisionQuest 3.5★ under WandaVision 4★). The Trakt base does not separate Marvel shows either: VisionQuest 8.6 (mid-air, 1.2k votes) → 3.5★, Wonder Man 7.4 → 4★. Star Trek keeps its own floor (Starfleet Academy exact at 3.5★, SNW 4★, Lower Decks 4.5★) and Harry Potter keeps its ~4★ family-watch call — this corrects Marvel only. Binge overlap now n=7 (5 exact, 2 off-by-one), counting The New Look below.
- **The New Look (-0.5, together DROP; binge exact; Nov 2026)**: predicted 3.5★ together / binge 3 → rated 3★ together, dropped, binge 3. *"Very beautifully made… the pace was too slow to continue. Even though we enjoyed watching it, it didn't merit continuing when there were far better options to continue watching and to start. After realising that the later episodes were even slower than the earlier episodes, this fell out of our rotation."* Two things. (1) **The Completion Risk table's "3.5★+ ~0%" holds for SOLO only**: of rated shows predicted 3.5★+, **0 of 7 solo** were dropped vs **3 of 23 together** (13% — Happy Valley, The Flight Attendant, The New Look). This is the together high-variance finding again, now at the top of the scale: a together 3.5★ is not drop-proof. (2) The warning signs were all in the prediction — critics' "style over substance… scattered story", per-episode scores flat with a softening back half, and "slow pacing is the risk" — and *beautifully made* does not sustain a together show against **opportunity cost** ("far better options"). When a together prediction carries a pacing flag AND the episode data softens late, the stick-with-it verdict must say so outright: *"if it feels slow by ep 2, stop — it gets slower."* The ramp `Grabs from ep 1.` was literally right about the hook (they enjoyed the start) and the binge 3 was exact; the miss was sustain, which the four ramp forms cannot express inside a single season (`Front-loaded` only takes a season number). Calibration note, n=1 — no rescan.
- **Kim's Convenience + Frasier (2023) (stars exact, both PREF FLIPS together → solo; Dec 2026) — the "Family sitcom format → TOGETHER (exception)" branch of the comedy decision tree is RETIRED.** Kim's predicted 3.5★ together → rated 3.5★ **solo** (*"had all the right ingredients, but it never grabbed me"*); Frasier (2023) predicted 3★ together → rated 3★ **solo**. Both reasons cited that exception plus "Helen's dry, grounded register", and both were right on stars and wrong on mode. The library never backed the branch: of seven rated family/network sitcoms, **five are solo** (Schitt's Creek 4★, Arrested Development 4★, Malcolm: Life's Still Unfair 4★, Kim's 3.5★, Frasier (2023) 3★), and the two together ones, Modern Family 3.5★ and The Big Bang Theory 3.5★, both cap at 3.5★. **Rule (supersedes the tree's family-sitcom line and the Helen "Family sitcoms — broader appeal" bullet):** a sitcom defaults **SOLO**, dry-wit register included. This is the Rosehaven pure-comedy rule extended to the family format. Comedy goes together when it is a **dramedy with real-life stakes**: Shrinking 4★, Fisk 4★, The Four Seasons 4★, A Man on the Inside 4★, Alice and Steve 4★. A broad network sitcom can still work together, but it tops out at 3.5★ and is never the default.
- **The Chair Company (-1.0; binge 4→2) + It's Always Sunny in Philadelphia (-0.5; binge 4→3) + Curb Your Enthusiasm (+0.5) + Cunk on... (exact) (Dec 2026) — solo comedy is graded on LAUGHS and COMFORT.** Chair Company predicted 4★ solo / binge 4 → rated 3★ / binge 2: *"I really struggled with it… the character was so annoying, and it just wasn't as funny as it should have been."* The prediction compared Tim Robinson's absurdist cringe with Parks and The Office, which are comfort comedies and the wrong comp class (the Ghosts lesson again), and let RT 100 and the HBO launch hype carry the number. Always Sunny predicted 4★ → 3.5★: *"pretty funny, but it's not a go-to… it isn't a comfort watch, which is what I usually enjoy a comedy for."* Its 46 episodes watched were filler (*"only… when I'm bored with nothing else to watch"*), not a vote — don't read heavy viewing as liking. Cunk exact at 4★ / binge 4: *"absolutely hilarious… a really easy comfort watch."* Curb 4★ (pred 3.5★): *"later seasons… very funny."* **Rule:** a solo comedy earns 4★ only on evidence of big laughs or comfort-watch status (Cunk, Curb, Jury Duty 4★, the original Frasier 4★ — *"would have been a comfort watch back in the day"*); "pretty funny" is 3–3.5★. Cringe is neither a penalty nor a lift: Curb 4★ and Chair Company 3★ share a register and are separated by laugh rate. And **an annoying lead hurts Tim's solo watches too** — Wonder Man's "quirky is fine solo" does not stretch to *annoying*.
- **Breaking Bad (-0.5; binge 4→3; Dec 2026) — sustain is required for 5★, not for 4.5★.** Predicted 5★ solo / binge 4 → rated 4.5★ solo / binge 3: *"The main reason it isn't 5 stars is that the bingeability isn't super high, even though the acting is superior and it's expertly made… it's not a comfort watch."* It is the first show at ≥4.5★ with binge below 4, so the Bingeability section's "All 21 shows rated ≥4.5★ score binge ≥4 — no exceptions" now reads **23 of 24 scored**. Tim names the binge axis as what separates 5★ from 4.5★, and the record agrees: all five 5★ shows score binge 5. **Rule:** a 5★ prediction needs a binge estimate of ≥4. At 4.5★, binge ≥4 is the norm but not a requirement — expertly made prestige drama can reach 4.5★ at binge 3 — but it is 1 of 24, so never predict that combination on purpose. The Bear (4★ / binge 3) remains the case where craft did not clear 4.5★.
- **Bingeability 4 is over-called on structure (Dec 2026, 20 newly scored overlaps).** Of six shows predicted binge 4, only Cunk on... held; Breaking Bad, Always Sunny, 24 and Yellowjackets scored 3 and The Chair Company 2. Predicted 3s held 11 of 13 (Star Wars: The Clone Wars 3→2, The Last Thing He Told Me 3→4). The 4s were awarded on shape — serialised prestige, short runtimes, a cliffhanger engine — but Tim's 4 means *easy to keep going*: Cunk is a *"really easy comfort watch"*, and Last Thing's 4 is Helen's binge (*"Helen… enjoyed binging it more than I did"*). Three misses say the opposite outright: Breaking Bad *"not a comfort watch"*, 24 *"starting another season always felt like such a mammoth thing"*, Yellowjackets *"I was waiting for it to grab me and it never did."* Default heavy prestige drama, long network seasons (20+ episodes) and acquired-taste comedy to **binge 3**, and give 4 only on positive ease or comfort evidence. Caveat: most of this batch were shows Tim stopped partway, which skews low — retest once five more *finished* shows predicted at 4 are scored. Binge overlap now n=27 (17 exact, 26 within one). Calibration note — no rescan.
- **Acclaim buys persistence, not enjoyment — now n=6 (Dec 2026).** Hacks S1-2 was the first case; this review adds five, all at 3–3.5★. Atlanta 3.5★ (exact): *"felt like an obligation watch because I know how critically acclaimed it is."* 24 3★ (pred 3.5★): *"because it's so popular… finishing it became an obligation watch."* Yellowjackets 3★ (pred 3.5★): *"Maybe it will one day, because it's so highly rated elsewhere."* Star Wars: The Clone Wars 3.5★ (exact; binge 3→2): *"I hear many things about this… it feels like an effort."* The Chair Company 3★ (pred 4★): *"I might try to finish it because it was predicted so highly"* — **a high prediction works on Tim exactly like acclaim.** Reputation keeps a show in rotation; it has never moved a rating up. Never add stars for reputation (consistent with RT r=0.18), and when a reason leans on acclaim, the stick-with-it verdict must say what Tim will actually get from the show. Calibration note — no rescan.
- **Quiet abandonment lands at 3–3.5★, not a strict 3★ floor (Dec 2026, n=6).** Six shows lost to the backlog this review with no complaint beyond inertia, all predicted within 0.5★. The ones actively enjoyed before they faded got **3.5★**: Van der Valk (pred 3★; *"There's no reason we didn't continue it other than the other shows on our list"*), KEVIN CAN F**K HIMSELF (exact; *"I enjoy the premise… it didn't grip me enough to continue"*), Kim's Convenience (exact). The ones that never gripped got **3★**: The Hardacres (exact; *"our enthusiasm ran out because it didn't grip us"*), Unstable (exact; S1 alone 3.5★), Modern Love Tokyo (exact). Read drop pattern 8's "3★ floor" as a 3–3.5★ band, split on whether the show was enjoyed before it lost out. The stalled-shows heuristic held: of the eight `data/stalled-shows.json` titles rated this review, seven landed ≤3.5★ (24, The Clone Wars, The Hardacres, Van der Valk, Frasier (2023), Kim's, Unstable); the exception, Curb Your Enthusiasm 4★, came off the list. Across the whole list, 14 of 16 rated titles are ≤3.5★ (Fringe and Mad Men 4★ are the others). Pure validation — no rescan.
- **Second nostalgia revival lands flat — no revival modifier (Dec 2026).** The Malcolm bullet held off until a second revival landed. Frasier (2023): predicted 3★ → rated 3★ solo, *"If this were a brand-new show I wouldn't love it, but I have a lot of nostalgia for the original Frasier"* (the original is 4★ / binge 4). One revival rose (Malcolm 4★) and one sat at its own merit, so nostalgia makes a revival an *easy* watch, not a better one. Rate a revival on its own merits; no modifier.
- **Validations (Dec 2026):** The Last Thing He Told Me 3.5★ together (exact) is the seventh Hello Sunshine show — n=7, avg 3.64★, all together, none dropped. The floor holds at 3.5★, and it was carried by Helen (*"Helen enjoyed this more than I did… that's enough to pick it up"*). The Hello Sunshine section's "NOT yet in the library" line is now out of date. The Tattooist of Auschwitz 4★ together (pred 3.5★, +0.5): WWII + true story lands together again (*"A difficult watch because of the content, but gripping enough because of the reality of the story"*), joining A Small Light 4★, All the Light We Cannot See 4★ and We Were the Lucky Ones 4.5★ — don't shade this lane down for grim content. Peaky Blinders set solo (unrated): dark prestige crime stays solo.
- **Predictions lean optimistic when a show might be worth testing (user rule, Dec 2026).** *"This app and all of these predictions are put there to incentivize me or help me figure out what to watch next. If something is potentially good, even if it's questionable, we should be skewing towards the higher end if we think it's worthwhile testing and checking out… although we shouldn't be faking ratings… Otherwise, items that could be good but are not necessarily a sure thing might get lost."* The model case is Band of Brothers (predicted 5★, watching now): *"I'm not sure if it's a 5-star show, but I'm really glad that it was predicted as 5-star because it gave me the opportunity to check if that were true."* The mechanism is the worksheet's **optimistic tie-break** (Step 4): round up one half-star when the evidence supports either value AND there is a named upside path in Tim's own ratings. It never fires on acclaim alone or through a hard cap, and it is always called out in the reason as `Optimistic call:` with the honest range and an exit test (*"One of the reasons we have prediction text is so that those things can be called out"*). The exit test guards against the Chair Company failure, where a high number became a reason to keep going (*"I might try to finish it because it was predicted so highly"*): an optimistic number is an invitation to try, never an obligation to finish. By design, this will push MAE up and bias further negative; judge the rule by how the tagged optimistic calls land, scored separately in `/review-ratings`.

### Library audit (May 2026)

Reviewed all 170 shows rated 3★+ against their predictions. Only ~14 rated shows had a prior prediction to score against; findings:

- **Over-prediction is concentrated in the TOGETHER lane.** Almost every negative miss was a together show: Happy Valley (-2.5), AU The Office (-1.5, solo), Bad Sisters (-1.0), The Flight Attendant (-1.0), The Pitt/Manhunt/Quiz/Night Manager (-0.5 each). The two *under*-predictions were Mad Men (+0.5) and The Four Seasons (+0.5). This is the variance finding in action — the together misses are disappointment/drop-risk we didn't catch, not a systematic scale error.
- **Watch-mode misses: Rosehaven and Time (the latter self-inflicted).** Mad Men and Normal People *vindicate* the solo call: Mad Men was watched **solo first** (pre-Helen), then enjoyed on a **together rewatch** (works both ways; rewatch = positive signal); Normal People was a **2-episode together drop** (Helen-fit fail) — solo prediction correct, the 2.5★ is a together-drop not a solo verdict. The genuine errors: **Rosehaven** (predicted together, is solo) and **Time** — which I over-flipped *to* solo on bleak-drop-risk grounds, but it landed 3.5★ **together** (the 3-ep length buffered the bleakness, see short-buffer caveat above). Lesson: solo/together is the hardest call; don't over-correct off a rule (bleak→solo) without weighing length/commitment.
- **Gentle comedy together — the deciding factor is likeable/relatable characters, not tone.** The Four Seasons 4★ together (couples relationship dramedy Helen relates to) vs Rosehaven together-fail (quirky character comedy, lead Helen found "annoying"). Warm + light ≠ together; *relatable characters* = together.
- **Minor watch-mode outliers in the data** (the user's actual choices, kept as ground truth): 30 Rock and After Life were watched **together** (3.5★ each) despite being workplace/dark comedy that normally default solo — consistent with "together is high-variance; these landed mid," not rule-breakers.
- **5★ list and core genre splits still accurate** against the live DB.

**In-progress:**
- Bad Sisters being re-watched — original 3★ rating may change.
- Rosehaven being watched **solo** by Tim — unrated (wants a few more episodes); together rec already corrected to solo.
- Mad Men recommendation left as "solo" — correct (original watch was solo); it also works as a together rewatch. Not a field to "fix".
