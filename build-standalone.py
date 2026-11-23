#!/usr/bin/env python3
"""
build-standalone.py — folds the whole project into one index-standalone.html for
checking before upload. It opens straight off disk by double-clicking; nothing is
fetched from the network.

  * css/styles.css          -> inline <style>, with ../assets/… turned into data: URLs
  * assets/*.webp (GA)      -> data: URLs on each Georgia page's `image`
  * assets/tx/*.webp        -> data: URLs on each Texas page's `image`
  * assets/*/text/*.txt     -> inlined as `pageText`, so Read this page as text works on file://
  * assets/audio/manifest.json -> inlined, so Listen does not try to fetch it
  * js/lease-data.js        -> inline, renamed GA_*
  * js/lease-data-tx.js     -> inline, renamed TX_*
  * js/leases.js            -> inline, its two imports replaced by the renamed consts
  * js/narration.js         -> inline, its exports made module-local
  * js/app.js               -> inline (its two import statements are dropped)

Both lease data modules export the same four names, so each is renamed on the way in;
js/leases.js then binds them back together exactly as it does in the served project.

Run from the project root:  python3 build-standalone.py
"""
import base64, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
p = lambda *a: os.path.join(ROOT, *a)

html   = open(p('index.html'), encoding='utf-8').read()
css    = open(p('css', 'styles.css'), encoding='utf-8').read()
app_js = open(p('js', 'app.js'), encoding='utf-8').read()
reg_js = open(p('js', 'leases.js'), encoding='utf-8').read()
nar_js = open(p('js', 'narration.js'), encoding='utf-8').read()

LEASE_MODULES = [('GA', 'lease-data.js'), ('TX', 'lease-data-tx.js')]
EXPORTS = ['FICTION', 'KEY_TERMS', 'SUMMARY', 'LEASE']

# ---- fold each lease's page images and transcripts into its data model -------
pages_bytes = 0
modules = []
for prefix, fname in LEASE_MODULES:
    src = open(p('js', fname), encoding='utf-8').read()

    m = re.search(r'export const LEASE = (\[.*?\n\]);', src, re.S)
    if not m:
        sys.exit(f'could not find the LEASE export in js/{fname}')
    lease = json.loads(m.group(1))

    for pg in lease:
        raw = open(p(pg['image']), 'rb').read()
        pages_bytes += len(raw)
        pg['image'] = 'data:image/webp;base64,' + base64.b64encode(raw).decode('ascii')
        pg['pageText'] = open(p(pg['pageTextUrl']), encoding='utf-8').read()

    src = src[:m.start(1)] + json.dumps(lease, ensure_ascii=False) + src[m.end(1):]

    for name in EXPORTS:                       # export const FICTION = … -> const GA_FICTION = …
        src = re.sub(rf'^export const {name} = ', f'const {prefix}_{name} = ', src, flags=re.M)

    # a trailing `export default LEASE;` would collide with app.js's own `let LEASE`
    src = re.sub(r'^export default .*?;\s*$', '', src, flags=re.M)
    modules.append(src)

# ---- make the shared modules module-local -----------------------------------
nar_js = re.sub(r'^export (const|function) ', r'\1 ', nar_js, flags=re.M)

reg_js = re.sub(r"^import \* as (ga|tx) from '\./[^']+';\s*$", '', reg_js, flags=re.M)
reg_js = re.sub(r'^export (const|function) ', r'\1 ', reg_js, flags=re.M)
binding = ('const ga = { FICTION: GA_FICTION, KEY_TERMS: GA_KEY_TERMS, '
           'SUMMARY: GA_SUMMARY, LEASE: GA_LEASE };\n'
           'const tx = { FICTION: TX_FICTION, KEY_TERMS: TX_KEY_TERMS, '
           'SUMMARY: TX_SUMMARY, LEASE: TX_LEASE };\n')

app_js = re.sub(r"^import \{[^}]*\} from '\./leases\.js';\s*$", '', app_js, flags=re.M)
app_js = re.sub(r"^import \{[^}]*\} from '\./narration\.js';\s*$", '', app_js, flags=re.M | re.S)
app_js = re.sub(r"^import \{[\s\S]*?\} from '\./narration\.js';\s*$", '', app_js, flags=re.M)

# the manifest is fetched at runtime; on file:// that fetch fails, so inline it
manifest = open(p('assets', 'audio', 'manifest.json'), encoding='utf-8').read()
app_js = app_js.replace(
    "      .then((r) => (r.ok ? r.json() : { clips: {} }))",
    "      .then((r) => (r.ok ? r.json() : INLINE_MANIFEST))")
app_js = app_js.replace(
    "      .catch(() => ({ clips: {} }));",
    "      .catch(() => INLINE_MANIFEST);")

# ---- inline the brand assets ------------------------------------------------
# Once the CSS is inlined into the document its "../assets/…" paths no longer resolve,
# and index.html's own asset paths have no server to resolve against on file://.
MIME = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.webp': 'image/webp', '.svg': 'image/svg+xml',
        '.otf': 'font/otf', '.ttf': 'font/ttf', '.woff': 'font/woff', '.woff2': 'font/woff2'}

def data_url(rel):
    ext = os.path.splitext(rel)[1].lower()
    raw = open(p(rel), 'rb').read()
    return len(raw), f'data:{MIME.get(ext, "application/octet-stream")};base64,' + \
                     base64.b64encode(raw).decode('ascii')

brand = 0
for ref in sorted(set(re.findall(r'url\("\.\./(assets/[^"]+)"\)', css))):
    n, url = data_url(ref)
    brand += n
    css = css.replace(f'url("../{ref}")', f'url("{url}")')

for ref in sorted(set(re.findall(r'(?:src|href)="(assets/(?!tx/|audio/)[^"]+)"', html))):
    if ref.endswith('.webp'):
        continue                               # page images are already inlined in the data
    n, url = data_url(ref)
    brand += n
    html = html.replace(f'"{ref}"', f'"{url}"')

# ---- stitch -----------------------------------------------------------------
bundle = (f'const INLINE_MANIFEST = {manifest.strip()};\n\n'
          + '\n'.join(modules) + '\n' + nar_js + '\n' + binding + reg_js + '\n' + app_js)

html = html.replace('<link rel="stylesheet" href="css/styles.css">',
                    '<style>\n' + css + '\n</style>')
html = html.replace('<script type="module" src="js/app.js"></script>',
                    '<script type="module">\n' + bundle + '\n</script>')
html = html.replace('<title>Understanding Your Lease — Interactive Guide</title>',
                    '<title>Understanding Your Lease — Interactive Guide (standalone)</title>')

out = p('index-standalone.html')
open(out, 'w', encoding='utf-8').write(html)
print(f'wrote {os.path.relpath(out, ROOT)}  '
      f'({os.path.getsize(out)/1024/1024:.2f} MB; {pages_bytes/1024:.0f} KB of lease pages + '
      f'{brand/1024:.0f} KB of brand assets inlined)')
