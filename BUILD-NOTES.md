

---

## Explanation panel — Understand / Notice / Apply / Explore

The right-hand panel was restructured to the supplied concept on 23 November. Only the panel
changed: the document viewer, the hotspots, navigation, branding, the Thanks screen, the SOE
links and the Listen feature all behave exactly as before.

### The order a resident now reads

1. **Understand** — the reference, the title and **Listen** on one row, then one plain-language
   takeaway. The takeaway is the approved `meaning` text, used verbatim; no copy was rewritten.
2. **Notice** — `In this example lease`, a short label/value table of the concrete figures the
   provision turns on, followed by `Important to Know` where the term has one.
3. **Apply** — the worked example, in a disclosure that opens on request.
4. **Explore** — key terms and why it matters, the lease excerpt, and related SOEs, each in its
   own disclosure.

Flags and `See also` stay fully visible below the disclosures: a surfaced conflict must not be
something a resident has to open a panel to find.

### Two deliberate departures from the mock

**`Important to Know` keeps its label.** In the mock the line under the facts table is an
unlabelled caption. In this data that field is the brief's *"callout for something particularly
important"* and often runs to a paragraph, so demoting it to grey caption text would bury it. It
sits in the mock's position — directly under the facts — but keeps its callout styling and label.

**`Related SOEs` is a disclosure, not a single link.** The mock shows one link; terms here carry
up to five SOEs, so the summary reads `Related SOEs (3)` and opens the list. Each link keeps its
number, title, section and the external-link affordance.

### Schema

One new optional field, `facts`, an array of `[label, value]` pairs. A term without it simply
omits the block — nothing is faked to fill the shape. Two other optional fields the renderer
reads: `exampleTitle`, which replaces the default `An example` summary, and the existing
`importantToKnow`.

### The reference eyebrow

The data stores bare numbers (`"6"`, `"7 (continued)"`), so the pill read as a loose digit and
announced as one. The renderer now spells it as `Paragraph 6` unless the stored value already
begins with Paragraph, Lease Details, Parties or Signature. The data was not touched.

**Contrast fix while measuring this.** The pill's `#0092BD` background measured **3.59:1**
against its white text at 10.35px — below AA for small text, and present in the build as shipped.
It is now `#00768f`, the same cyan already used for SOE hover, at **5.27:1**.

### Facts awaiting sign-off

Every pair below is drawn from a value already approved in the data — the `FICTION` map, or a
figure already written into that term's own `meaning`, `example`, `whyItMatters`,
`importantToKnow` or `leaseLanguage`. Nothing was inferred from the lease image or from general
practice, and the injector refused to write any value it could not find in that term's own copy
(it reported zero unverified). **9 Georgia terms carry facts (20 rows); 18 Texas terms carry
facts (38 rows).** The remaining terms have no sourceable figures and show no table.

One thing to decide: on **Parties** (both leases) the facts table and the example say the same
thing. Either is redundant — tell me which to drop.

### Georgia

| Term | Label | Value |
| --- | --- | --- |
| Parties | Residents | Jordan Parker and Alex Rivera |
|  | Owner | Oakridge Residential Partners, LLC |
| Occupants | Occupant listed | Maya Parker |
|  | Guest stay limit | 3 consecutive days |
| Lease Term and Renewal | Term begins | September 10, 2026 |
|  | Term ends | 11:59 p.m. September 30, 2027 |
|  | Notice to end | 60 days |
| Security Deposit | Security deposit | $500.00 |
|  | Held at | Peachtree State Bank & Trust |
| Rent, Late Charges, and Prorated Rent | Monthly rent | $1,675.00 |
|  | Due date | 1st of each month |
|  | Late charge | 10% of monthly rent |
| Early Move-Out and Reletting Charge | Reletting charge | $1,675.00 |
|  | Capped at | 100% of the highest monthly rent |
| Move-Out Notice | Written notice required | 60 days |
| Deposit Return | Security deposit | $500.00 |
|  | Returned within | 30 days |
| Disclosure Notice — Who to Contact | Management company | Meridian Residential Management LLC |
|  | Community | Oakridge Apartments |
|  | Phone | (770) 555-0134 |

### Texas

| Term | Label | Value |
| --- | --- | --- |
| Parties and Occupants | Residents | Riley Morgan and Sam Delgado |
|  | Occupant | Nico Morgan |
|  | Owner | Bluebonnet Commons Partners, L.P. |
| The Apartment | Apartment | 318 |
|  | Address | 2500 Ridgeline Commons Drive |
|  | City | Frisco, TX 75034 |
| Initial Lease Term | Begins | October 10, 2026 |
|  | Ends | 11:59 p.m. on September 30, 2027 |
| Monthly Base Rent and Prorated Rent | Monthly base rent | $1,540.00 |
|  | First month prorated | $1,092.96 |
|  | Daily rate | $49.68 |
| Security Deposit | Security deposit | $400.00 |
| Notice of Termination or Intent to Move Out | Written notice required | 60 days |
| Late Fees and Returned Payment Fee | Initial late fee | 10% of one month's base rent |
|  | Late after | 11:59 p.m. on the 3rd |
|  | Returned or rejected payment | $75.00 |
| Reletting Charge, Early Termination Option, and Violation Charges | Reletting charge | $1,309.00 |
|  | Early termination fee | $3,080.00 |
|  | Animal violation | $100.00, then $10.00 per day per animal |
| Additional Rent, Utilities, and Other Charges | Trash | $10.00 a month |
|  | Pest control | $6.00 a month |
|  | Stormwater, rent and ancillary billing fee | $6.00 a month |
|  | Utility connection or transfer | $50.00 |
| Late Fees and Returned Payment Fee | Initial late fee | 10% |
|  | Rent late after | the 3rd |
|  | Rejected payment | $75.00 |
| Security Deposit, Refunds and Deductions | Security deposit | $400.00 |
| Insurance | Required liability limit | $300,000.00 per occurrence |
| Reletting, Early Lease Termination, and Delay of Occupancy | Reletting charge | $1,309.00 |
|  | Capped at | 85% of the highest monthly Rent |
|  | Early termination fee | $3,080.00 with 60 days' notice |
| Notice of Convictions, Registration, Odors and Noise | Notice required within | 15 days |
| Animals, Removal, and Violation Charges | Initial violation charge | $100.00 |
|  | Daily charge | $10.00 per day per animal |
| Our Right to Terminate, and Property Closure | Damage or unsafe repairs | at least 7 days' written notice |
|  | Demolition or closure | at least 30 days' written notice |
| Eviction | Notice to Vacate | at least 24 hours, in writing |
| Representatives' Authority and Move-Out Notice | Written move-out notice | 60 days |


### Verification

* Stepped every term on every page of both leases — 50 Georgia, 56 Texas — with no console
  errors and a takeaway present on all 106.
* Disclosures are real `<details>`: reachable by Tab, toggled by Enter, with a 3px focus outline,
  and findable by the browser's own in-page search.
* The takeaway carries a screen-reader label (`What this means:`) so it is not announced as a
  bare sentence.
* Chevron rotation, not colour, signals open state.
* Every new panel string measured for contrast with all translucent ancestors composited onto
  white; all pass AA.
* Responsive 360–1440px, reduced-motion, and the whole earlier suite re-run: unchanged.

---

## 14 December — SOE 284, and what Listen reads

### SOE 284 (Security Deposit Refunds) added to Condition of the Premises and Alterations

Added to **both leases** — Georgia page 5 (now three SOE links: 180 Move-In Process, 112 Alarm
Systems, 284) and Texas page 4 (its first SOE link of any kind).

Two things in the SOE itself decided this, rather than inference:

* **It applies in Texas.** Its Standard reads *"Community Managers are responsible for knowing
  their **state and local laws** for resident security deposits and are responsible for processing
  security deposit refunds accordingly."* It is a Cortland-wide standard that defers to state law;
  nothing in it is scoped to a state.
* **It belongs on this term.** Its *Notes and Materials* list names the **Inventory Condition
  Form** — which is precisely what Condition of the Premises and Alterations explains, and the
  record move-out deductions are measured against.

Security Deposit was the other candidate. It was not chosen because Georgia's Security Deposit
already carries SOE 142 (Collecting Security Deposits), and SOE 284 is already on both Deposit
Deductions and Deposit Return on page 8 — so Condition of the Premises was the gap.

Source: `/sites/AssetPortal/SOE/2-Resident/284-Security Deposit Refunds.pdf`, last updated
10 March 2023.

### Listen now reads the takeaway and the example

`narrationSections()` in `js/narration.js` changed from four sections to two:

| | Before | Now |
|---|---|---|
| Read aloud | Lease language → What this means → Why it matters → Important to know | What this means → Example |

The lease excerpt, Key Term, Why It Matters, Important to Know, the facts table, SOE links, review
flags and provenance are not narrated. A listener gets the plain-language takeaway and, where
there is one, the worked example; everything else is on the page to read.

All 106 terms still get a Listen button, because every term has a takeaway.

**Cost fell by 63%.** Nothing had been recorded — `manifest.json` held zero clips and there were
no MP3s on disk — so no clip had to be re-recorded.

| | Clips | Characters before | Characters now |
|---|---|---|---|
| Georgia | 50 | 40,424 | 8,623 |
| Texas | 56 | 33,645 | 18,821 |
| **Both** | **106** | **74,069** | **27,444** |

`asText()` was removed from `js/narration.js`; it existed only to flatten `importantToKnow`, which
is no longer narrated.

### Two Georgia strings that are now spoken

Scanning the narrated fields turned up two sentences where a find-and-replace appears to have
dropped the word "Paragraph", leaving a bare number mid-sentence. Both are in `example`, which was
not narrated before and is now:

* `rent` — *"a late charge of 10% of monthly rent, which **6** caps at ten percent"*
* `early-moveout` — *"The reletting charge is $1,675.00, which **11** caps at 100%…"*

Both read as *"which six caps at ten percent"* aloud. The fix is one word in each
(`6` → `Paragraph 6`, `11` → `Paragraph 11`) and changes no legal meaning, but this is approved
Georgia copy, so it has been left alone pending a decision. Texas has none of these.

### Verification

Responsive 360–1440px on both leases with nothing over the lease and no horizontal scroll;
every term on every page stepped (50 Georgia, 56 Texas) with a Listen button on all 106;
disclosures still keyboard-reachable and toggled by Enter; no console or network errors.

### Picker cards enlarged, with state silhouettes

The two-letter chip is replaced by the state's outline, and the cards grew to suit it.

* Grid columns `255px` → `320px`; card padding `14.4px` → `19.8px`; icon `38px` → `76px`
  (`58px` under 460px wide); label `13.5px` → `14.85px`; blurb `12.6px` → `13.05px`.
* The outlines are the real boundaries, not drawn by hand: taken from the npm `us-atlas`
  package (`states-albers-10m`, the US Census/d3 Albers projection), decoded from TopoJSON,
  trimmed of coastal specks below 0.4% of the main ring, fitted to a `0 0 100 100` viewBox and
  simplified with Douglas–Peucker at 0.55 units. Georgia 164 → 71 points, Texas 534 → 105;
  704 and 1,046 characters of path data, inline, no new asset or request.
* They live in `js/leases.js` as a `shape` field, so a third lease supplies its own the same
  way; `stateIcon()` in `js/app.js` renders it.
* Cortland navy `#002D72` throughout — 34% opacity at rest, 50% on hover, full when selected.
  The silhouette is decorative and `aria-hidden`: the card's text names the lease, and
  selection is still carried by the border, the tint and the "— selected" suffix, not by the
  icon.
* Picker text re-measured for contrast at the new sizes; lowest is 4.56:1 against 4.5.

**Blurb and page/term counts removed from the cards.** Each card is now the silhouette, the
lease name and the form name — three things, no prose. The card dropped from 158px to 110px
tall (92px on phones). The `blurb` field went with it from `js/leases.js`, since nothing else
read it; `pageCount` and `termCount` stay in the registry as derived values. The screen-reader
announcement was trimmed to match what the card shows, so a listener is not told counts a
sighted user no longer sees.

**The recording workflow was never installed.** `_9` shipped it at `tools/record-narration.yml`;
GitHub only runs workflows from `.github/workflows/`, so it had never run — which matches the
empty manifest. It is now at `.github/workflows/record-narration.yml`, and three things were
fixed: the `folder` input defaulted to the stale `lease-explainer-github-ready_7`, there was no
way to pick a lease (it recorded both), and there was no way to preview. It now takes
`folder` (default `.`), `lease` (`tx` / `ga` / `both`, default `tx`), an optional `only` term and
a `dry_run` checkbox that lists what would be recorded without calling the API. The API key stays
where it was: the repository secret `ELEVENLABS_API_KEY`, never in any file.

The README's narration section still described the old four-section script and was corrected.

**Spoken lead-ins, 15 December.** The narration introduced each section with a flat
`"What this means."` / `"Example."`. It now says **"So what does this mean?"** and
**"In this example:"**. The question mark is deliberate — it gives the voice a rising
intonation and keeps it conversational. `narrationScript()` no longer appends a full stop
after the lead, since the leads carry their own punctuation.

`"An example is"` was considered and rejected: every `example` field is already a complete
sentence, so it would have read *"An example is Monthly base rent is $1,540.00."*

These leads are spoken only. The panel's own headings are set in `js/app.js` and did not change.

Totals moved slightly: Texas 18,821 → **19,365** characters, Georgia 8,623 → **9,061**.
Every clip's fingerprint changed with the wording, so the one test clip already recorded
(`tx/rent-prorated`) is now stale and re-records on the next run — 354 characters.

**The three Georgia strings, fixed.** All were in text that the new narration speaks aloud.

* `rent` — *"which **6** caps at ten percent"* → *"which **Paragraph 6** caps at ten percent"*
* `early-moveout` — *"which **11** caps at 100%"* → *"which **Paragraph 11** caps at 100%"*
* `security-deposit` — *"Peachtree State Bank **&** Trust"*

The first two restore a word a find-and-replace had dropped; neither changes legal meaning.

The ampersand was handled differently — in `speakable()` rather than in the data:

```js
.replace(/\s&\s/g, ' and ')                        // "Bank & Trust" reads as "and"
```

"&" is the correct way to write a bank's name, so the screen still shows *Peachtree State
Bank & Trust* in both the example and the facts table; only the spoken version says "and".
The rule covers any ampersand in either lease, now or later, rather than one string.

Totals after the fix: Georgia 9,061 → **9,083** characters (two × "Paragraph " plus "and" for
"&"), Texas unchanged at **19,365**, both **28,448**. Georgia and Texas both now lint clean —
no bare paragraph numbers, section symbols, Latin abbreviations, runs of capitals or stray
ampersands in any of the 106 scripts.

**Panel header, 15 December.** Three changes, none of which touch `js/narration.js`, so every
recorded clip keeps its fingerprint and nothing needs re-recording.

* The paragraph pill is now outlined in **#0092BD** — the exact colour that outlines the
  selected provision on the lease — rather than filled. Filling it and keeping white text
  measures 3.59:1, below AA for text that small; outlined, with navy text on white, it is
  12.98:1. Outlining also rhymes with the document, where the provision is outlined in that
  colour rather than filled.
* The ring around the Listen button while playing is gone.
* The "Stop reading" caption is gone — the span is no longer created at all.

With no ring and no caption, the playing state is carried by `aria-pressed`, the accessible
name ("Stop listening: Parties"), the tooltip, a slight dimming of the icon, and the audio
itself. Nothing was relying on colour alone before or after.

The masthead lease switch was moved onto the same **#0092BD** the same way: the selected
segment carries a 1.5px ring and a 14% tint of it with navy text, measuring **11:1**, rather
than a solid fill with white text at 3.59:1. The check mark stays, so selection is never
carried by colour alone.
