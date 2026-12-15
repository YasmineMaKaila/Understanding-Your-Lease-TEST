/*  leases.js — the lease registry.
 *
 *  Each entry bundles one lease's content module with the metadata the picker needs.
 *  Adding a third lease means adding a data module and one entry here; app.js does not change.
 *
 *  `shape` is the state's outline as an SVG path, fitted to a 0 0 100 100 viewBox.
 *  It is drawn from the US Census/d3 Albers projection (npm us-atlas, states-albers-10m)
 *  and simplified, so the silhouettes are the real boundaries rather than an approximation.
 *  It is decorative: the card's own text names the lease, and the icons are aria-hidden.
 *
 *  `id` is also the narration namespace. Clip keys are `<id>/<hotspotId>` and clip files live
 *  in assets/audio/<id>/, because 16 hotspot ids are shared between the Georgia and Texas
 *  leases — "parties", "rent", "animals" and so on. Without the namespace a Georgia recording
 *  would play over a Texas term, and the generator's stale-clip sweep would delete the other
 *  lease's clips on every run.
 */

import * as ga from './lease-data.js';
import * as tx from './lease-data-tx.js';

function entry(id, meta, mod) {
  return {
    id,
    ...meta,
    fiction:  mod.FICTION,
    keyTerms: mod.KEY_TERMS,
    summary:  mod.SUMMARY,
    pages:    mod.LEASE,
    pageCount: mod.LEASE.length,
    termCount: mod.LEASE.reduce((n, p) => n + p.hotspots.length, 0),
  };
}

export const LEASES = {
  ga: entry('ga', {
    label: 'Georgia',
    state: 'GA',
    shape: 'M2.3 5.8L46.8 0.0L46.8 1.3L43.6 5.2L43.7 7.6L50.3 11.4L52.9 11.4L56.1 17.3L60.0 22.0L64.1 23.9L66.1 25.3L67.5 28.0L70.5 29.1L73.3 31.4L73.0 33.2L74.9 34.2L75.0 35.4L76.7 36.0L76.9 37.2L82.4 39.8L82.4 41.4L84.3 43.4L85.0 47.9L89.7 50.9L91.7 54.6L91.2 55.7L92.3 58.3L97.7 59.6L97.6 60.8L96.0 61.4L95.8 62.3L96.4 62.4L95.5 63.7L94.1 63.5L94.5 65.9L93.5 67.1L92.3 67.0L93.5 67.7L93.8 69.3L93.3 70.9L91.6 71.6L93.3 71.7L91.9 75.3L92.2 78.9L90.5 80.8L90.5 83.4L89.2 84.5L90.8 84.2L91.1 90.2L85.8 90.3L81.2 89.1L80.9 90.2L79.9 90.2L79.9 93.1L81.0 95.0L80.9 99.6L78.6 100.0L77.0 95.5L26.7 99.0L25.7 98.2L22.4 90.6L20.9 89.0L21.2 81.5L18.6 74.6L19.8 70.6L19.4 67.9L22.1 64.7L19.9 63.7L20.4 61.4L15.2 52.1L2.3 5.8Z',
    form: 'Georgia / National Apartment Association official form, July 2025',
    formShort: 'NAA form',
  }, ga),

  tx: entry('tx', {
    label: 'Texas',
    state: 'TX',
    shape: 'M30.7 1.0L52.2 2.2L51.5 19.9L53.6 21.6L55.8 21.7L56.0 21.0L57.3 23.2L61.3 23.8L62.5 24.8L65.2 24.0L65.4 25.3L66.5 25.5L66.2 26.3L67.0 26.8L68.8 25.6L70.7 27.1L71.9 26.3L72.7 28.0L73.5 26.0L75.2 27.1L76.5 26.6L78.3 28.4L80.1 26.9L84.1 26.2L86.2 26.7L86.6 25.9L93.1 29.6L95.5 29.5L95.8 43.6L97.5 45.6L97.4 47.1L100.0 52.3L98.4 56.7L98.8 61.1L97.1 63.2L97.8 64.5L95.5 64.8L90.5 67.5L92.7 66.0L90.4 65.9L91.1 64.5L90.6 63.7L89.0 64.4L88.6 65.8L89.4 66.3L89.6 68.0L87.5 69.7L90.9 67.7L85.8 72.0L78.5 75.8L72.9 80.6L70.5 84.8L69.8 88.1L71.4 96.9L70.5 92.8L69.8 92.6L69.9 85.5L72.2 80.5L74.6 78.1L77.4 76.7L77.3 76.0L75.4 76.9L74.7 76.1L74.5 77.7L73.4 78.6L72.6 78.1L71.2 78.9L72.7 78.7L71.4 81.3L69.0 80.7L70.8 82.4L69.5 85.8L68.7 86.2L68.7 85.4L67.8 86.5L69.4 86.3L69.2 92.1L70.4 96.7L71.5 97.1L71.5 98.0L69.7 99.0L67.4 97.4L62.5 96.8L57.9 94.0L55.8 93.7L53.1 88.0L52.7 83.2L49.9 80.9L49.5 79.3L46.7 76.4L44.0 68.9L38.6 62.8L31.4 61.3L31.0 62.2L28.6 62.4L26.9 66.7L24.8 68.8L22.4 68.1L14.7 62.3L11.9 53.1L8.5 50.5L0.2 40.8L0.3 39.2L27.2 41.7L30.7 1.0Z',
    form: 'TAA Official Statewide Form 25-A/B-1/B-2, revised October 2025',
    formShort: 'TAA form',
  }, tx),
};

export const LEASE_ORDER = ['ga', 'tx'];
export const DEFAULT_LEASE = 'ga';

/** Read a lease id from ?lease= or the hash, falling back to the default. */
export function initialLeaseId() {
  try {
    const u = new URL(window.location.href);
    const q = (u.searchParams.get('lease') || u.hash.replace('#', '')).toLowerCase();
    if (Object.prototype.hasOwnProperty.call(LEASES, q)) return q;
  } catch (_) { /* file:// or an odd URL — fall through */ }
  return DEFAULT_LEASE;
}
