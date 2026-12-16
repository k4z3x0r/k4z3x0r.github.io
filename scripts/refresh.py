"""Build a public, read-only snapshot. Never evaluate repository content."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
import json
import re
import subprocess
import time

ROOT = Path(__file__).resolve().parents[1]
NAMES = ['kazexor-patches', 'NguyenNgocAnhTu', 'GDrive_Turbo_Copy',
         'VMware-Workstation-Pro-For-broadcom', 'bypass-webfilm', 'K4Z3X0R']


def api(name, route='', raw=False):
    command = ['gh', 'api', f'repos/k4z3x0r/{name}{route}']
    if raw:
        command += ['-H', 'Accept: application/vnd.github.raw+json']
    for attempt in range(3):
        result = subprocess.run(command, capture_output=True, timeout=70)
        if not result.returncode:
            text = result.stdout.decode('utf-8-sig')
            return text if raw else json.loads(text)
        time.sleep(2 ** attempt)
    raise RuntimeError(f'Không đọc được {name}{route}')


def project(name):
    meta = api(name)
    assert not meta['private'] and meta['full_name'].lower() == 'k4z3x0r/' + name.lower()
    recent = api(name, '/releases?per_page=50') if name != NAMES[-1] else []
    records = [dict(tag=r['tag_name'], date=r['published_at'][:10],
                    preview=r['prerelease'], url=r['html_url'])
               for r in recent if not r['draft'] and r['published_at']]
    assert all(r['url'].startswith(meta['html_url'] + '/releases/tag/') for r in records)
    stable = next((r for r in records if not r['preview']), None)
    return dict(name=name, stars=meta['stargazers_count'], branch=meta['default_branch'],
                stable=stable, releases=records[:5], issues=meta['open_issues_count'])


def main():
    with ThreadPoolExecutor(4) as pool:
        projects = list(pool.map(project, NAMES))
    android, ios, drive, vm, film, profile = NAMES
    tag = projects[0]['stable']['tag']
    assert re.fullmatch(r'v\d+\.\d+\.\d+', tag)
    def doc(repo, path, ref):
        return api(repo, f'/contents/{path}?ref={ref}', True)
    catalog = json.loads(doc(android, 'patches-list.json', tag))
    baseline = json.loads(doc(android, 'docs/compatibility/app-baseline.json', tag))
    assert 'v' + catalog['version'] == tag
    apps = {a['packageName']: [a['appName'], a['activeBaseline']['versionName'],
            a['verification']['deviceTested'] is True] for a in baseline['apps']}
    patches = []
    for p in catalog['patches']:
        names = [a['packageName'] for a in p.get('compatiblePackages') or [] if a['packageName'] in apps]
        patches.append([p['name'], names, p.get('category') or ''])
    assert len(patches) > 0 and apps and any(p[1] for p in patches)
    rules = re.findall(r'^\| `([\w.-]+\.list)` \| `([A-Z]+)` \| `(\d+)`',doc(ios,'Rules/README.md','master'),re.M)
    hashes = [line.split(None,1) for line in doc(vm,'scripts/SHA256SUMS','main').splitlines() if line.strip()]
    assert hashes and all(re.fullmatch('[0-9a-f]{64}',h) for h,_ in hashes) and rules
    known = {name for _, name in hashes}
    for name in re.findall(r'\| \*\*Tên file\*\*\s+\| `([^`]+\.(?:dmg|exe|bundle))`',doc(vm, 'README.md', 'main')):
        if name not in known:
            hashes.append([None, name])
            known.add(name)
    history = json.loads(doc(profile, '.github/dashboard/history.json','main'))
    series = [[day, sum(row[n][0] for n in NAMES), sum(row[n][1] for n in NAMES)]
              for day,row in sorted(history.items()) if set(NAMES) <= row.keys()]
    assert series
    result = dict(updated=datetime.now(timezone.utc).isoformat(), projects=projects,
                  apps=apps, patches=patches, rules=rules, hashes=hashes, history=series[-91:])
    (ROOT/'public/data.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')),encoding='utf8')
    print(tag, len(patches),len(apps),len(rules),len(hashes),len(series))


if __name__ == '__main__':
    main()
