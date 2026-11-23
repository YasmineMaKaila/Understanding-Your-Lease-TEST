#!/usr/bin/env node
/* ===========================================================================
   generate-narration.mjs — records the Listen narration in ElevenLabs' Jessica
   voice, one MP3 per term, into assets/audio/, and writes manifest.json.

   Run from the repository root (Node 18 or newer, no dependencies):

     node tools/generate-narration.mjs --dry-run      # list clips + character count, no API calls
     ELEVENLABS_API_KEY=sk_... node tools/generate-narration.mjs
     ELEVENLABS_API_KEY=sk_... node tools/generate-narration.mjs --lease=tx            # one lease only
     ELEVENLABS_API_KEY=sk_... node tools/generate-narration.mjs --only=monthly-rent   # one test clip

   Clips are namespaced by lease: assets/audio/<lease>/<term-id>.mp3, manifest key
   `<lease>/<term-id>`. --lease=tx records the Texas lease and leaves Georgia's clips alone.

   Only clips whose copy changed since the last run are re-recorded (each clip
   is fingerprinted from its exact script, voice and model). --force re-records
   everything. Clips for terms that no longer qualify are deleted.

   The API key is read from the environment only. It is never written to any
   file and never reaches the browser.
   =========================================================================== */
import { mkdir, readFile, writeFile, readdir, unlink, access } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { LEASES, LEASE_ORDER } = await import(pathToFileURL(path.join(ROOT, 'js/leases.js')).href);
const { VOICE, AUDIO_DIR, narrationScript, narrationHash, hasNarration } =
  await import(pathToFileURL(path.join(ROOT, 'js/narration.js')).href);

const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry-run');
const FORCE = args.has('--force');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).trim();
const LEASE_ONLY = (process.argv.find((a) => a.startsWith('--lease=')) || '').slice(8).trim();
const OUT = path.join(ROOT, AUDIO_DIR);
const MANIFEST = path.join(OUT, 'manifest.json');
const KEY = process.env.ELEVENLABS_API_KEY;

const exists = (p) => access(p).then(() => true, () => false);

let manifest = { voice: VOICE, clips: {} };
try { manifest = JSON.parse(await readFile(MANIFEST, 'utf8')); } catch { /* first run */ }
manifest.clips ||= {};

/* Clips are namespaced by lease: key `<lease>/<id>`, file `assets/audio/<lease>/<id>.mp3`.
   Sixteen hotspot ids are shared between the Georgia and Texas leases, so a flat namespace
   would overwrite one lease's recordings with the other's — and the stale sweep at the foot
   of this file would then delete whatever survived. js/app.js reads the same shape. */
const allTerms = LEASE_ORDER
  .filter((lease) => !LEASE_ONLY || lease === LEASE_ONLY)
  .flatMap((lease) =>
    LEASES[lease].pages.flatMap((p) => p.hotspots.map((h) => ({ lease, page: p.page, h }))))
  .filter(({ h }) => hasNarration(h));
const terms = ONLY ? allTerms.filter(({ h }) => h.id === ONLY) : allTerms;
if (LEASE_ONLY && !LEASES[LEASE_ONLY]) {
  console.error(`No lease "${LEASE_ONLY}". Known leases: ${LEASE_ORDER.join(', ')}.`);
  process.exit(1);
}
if (ONLY && !terms.length) {
  console.error(`No term with id "${ONLY}". Term ids are listed by --dry-run.`);
  process.exit(1);
}

let chars = 0;
const todo = [];
for (const { lease, page, h } of terms) {
  const script = narrationScript(h);
  const hash = narrationHash(h);
  const key = `${lease}/${h.id}`;
  const file = `${lease}/${h.id}.mp3`;
  const current = manifest.clips[key]?.hash === hash && await exists(path.join(OUT, file));
  if (FORCE || !current) { todo.push({ lease, page, h, script, hash, key, file }); chars += script.length; }
}

console.log(`${terms.length} terms have narration · ${todo.length} to record · ${chars.toLocaleString()} characters`);
if (DRY) {
  todo.forEach(({ lease, page, h, script }) =>
    console.log(`  ${lease}  p${page}  ${h.id.padEnd(30)} ${String(script.length).padStart(5)} chars`));
  process.exit(0);
}
if (todo.length && !KEY) {
  console.error('Set ELEVENLABS_API_KEY in the environment to record. Nothing was changed.');
  process.exit(1);
}

await mkdir(OUT, { recursive: true });
for (const { lease, h, script, hash, key, file } of todo) {
  await mkdir(path.join(OUT, lease), { recursive: true });
  process.stdout.write(`  recording ${lease}/${h.id} … `);
  let res;
  try {
    res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE.id}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({
          text: script,
          model_id: VOICE.model,
          voice_settings: { stability: 0.55, similarity_boost: 0.75, style: 0, use_speaker_boost: true },
        }),
      },
    );
  } catch (e) {
    console.error(`network error: ${e.message}. Check your connection; a rerun resumes where this stopped.`);
    process.exit(1);
  }
  if (!res.ok) {
    console.error(`failed (${res.status}): ${await res.text()}`);
    process.exit(1);           // manifest is saved after every clip, so a rerun resumes
  }
  await writeFile(path.join(OUT, file), Buffer.from(await res.arrayBuffer()));
  manifest.clips[key] = { file, hash, chars: script.length };
  manifest.voice = VOICE;
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log('done');
}

/* remove clips for terms that no longer exist (skipped on a single-term test run) */
if (ONLY) {
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Test clip done: ${AUDIO_DIR}${todo[0] ? todo[0].file : ONLY + '.mp3'}`);
  process.exit(0);
}
const keep = new Set(allTerms.map(({ lease, h }) => `${lease}/${h.id}`));
for (const id of Object.keys(manifest.clips)) {
  if (keep.has(id)) continue;
  await unlink(path.join(OUT, manifest.clips[id].file)).catch(() => {});
  delete manifest.clips[id];
  console.log(`  removed stale clip ${id}`);
}
for (const lease of LEASE_ORDER) {
  const dir = path.join(OUT, lease);
  if (!await exists(dir)) continue;
  for (const f of (await readdir(dir)).filter((n) => n.endsWith('.mp3'))) {
    const rel = `${lease}/${f}`;
    if (Object.values(manifest.clips).some((c) => c.file === rel)) continue;
    await unlink(path.join(dir, f));
    console.log(`  removed orphan file ${rel}`);
  }
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log('Narration is up to date.');
