import json, pathlib

base = pathlib.Path('/downloads/codes-app/data')
meta = json.loads((base/'meta.json').read_text())
items = []
import glob
for f in sorted(base.glob('items-*.json')):
    items += json.loads(f.read_text())
cmp_ = json.loads((base/'compare.json').read_text())
for extra in sorted(base.glob('more-*.json')):
    e = json.loads(extra.read_text())
    cmp_['compare'] += e.get('compare', [])
    cmp_['similar'] += e.get('similar', [])
svg = json.loads((base/'svg.json').read_text())
for extra in sorted(base.glob('svg-*.json')):
    svg.update(json.loads(extra.read_text()))

DATA = {
    'app': meta['app'],
    'codes': meta['codes'],
    'chapters': meta['chapters'],
    'items': items,
    'compare': cmp_['compare'],
    'similar': cmp_['similar'],
    'svg': svg,
}

payload = json.dumps(DATA, ensure_ascii=False, indent=1)
(pathlib.Path('/downloads/codes-app')/'data.js').write_text(
    'window.DATA = ' + payload + ';\n', encoding='utf-8')
p2 = pathlib.Path('/downloads/codes-file/src')
p2.mkdir(parents=True, exist_ok=True)
(p2/'data.ts').write_text('export const DATA: any = ' + payload + ';\n', encoding='utf-8')

print('items', len(items), 'compare', len(DATA['compare']), 'similar', len(DATA['similar']), 'svg', len(svg))
print('codes', [c['id'] for c in DATA['codes']])
print('first', items[0]['id'], 'last', items[-1]['id'])
print('bytes data.js', (pathlib.Path('/downloads/codes-app')/'data.js').stat().st_size)
