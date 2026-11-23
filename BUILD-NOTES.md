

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

**`Important to Know` keeps its label, and sits below the disclosures.** In the mock the line
under the facts table is an unlabelled caption. In this data that field is the brief's *"callout
for something particularly important"* and often runs to a paragraph, so demoting it to grey
caption text would bury it. It was first placed in the mock's position, directly under the facts;
on 23 November it was moved to follow the disclosure stack, so the panel reads takeaway → facts →
disclosures → Important to Know → flags → See also. It keeps its callout styling and label.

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
