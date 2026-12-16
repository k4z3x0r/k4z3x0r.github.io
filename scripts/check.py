from pathlib import Path
import json

root = Path(__file__).resolve().parents[1] / 'public'
for name in ['index.html','app.js','style.css','mark.svg','terrain.svg','social.png','preview.mp4','robots.txt','sitemap.xml']:
    assert (root/name).stat().st_size > 0, name
d = json.loads((root/'data.json').read_text('utf8'))
assert len(d['projects']) == 6 and len(d['apps']) >= 1
assert d['rules'] and d['patches'] and d['hashes'] and d['history']
assert all(row[0] and set(row[1]) <= d['apps'].keys() for row in d['patches'])
assert all(isinstance(app[2],bool) for app in d['apps'].values())
assert all(r['url'].startswith('https://github.com/k4z3x0r/') for p in d['projects'] for r in p['releases'])
print('Đã kiểm tra dữ liệu và tài nguyên tĩnh.')
