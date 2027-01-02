import os, json, re, shutil, difflib
p = r'G:\novaplay'
cdir = os.path.join(p, 'covers')
os.makedirs(cdir, exist_ok=True)

for drv in ['F:\\', 'G:\\']:
    if not os.path.exists(drv): continue
    for r, ds, _ in os.walk(drv):
        if 'covers' in ds and os.path.abspath(os.path.join(r, 'covers')) != os.path.abspath(cdir):
            src_c = os.path.join(r, 'covers')
            for f in os.listdir(src_c):
                if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                    dst_f = os.path.join(cdir, f)
                    if not os.path.exists(dst_f): shutil.copy2(os.path.join(src_c, f), dst_f)

norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
covs = {norm(os.path.splitext(f)[0]): f'covers/{f}' for f in os.listdir(cdir) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))}
cov_keys = list(covs.keys())

bad = {'index.html', 'chatgpt-ai.html', 'code editor.html', 'emulator.js.html', 'emulator_js.html', 'gd_wasm.html', 'makeyourowngeogd.htm', 'sandstone.htm'}
games, matched = [], 0

for r, _, fs in os.walk(p):
    if any(x in r.lower() for x in ['covers', '.git']): continue
    for f in sorted(fs):
        fl = f.lower()
        if not fl.endswith(('.html', '.htm')) or fl in bad: continue
        b = os.path.splitext(f)[0]
        nb = norm(b)
        img = covs.get(nb)
        if not img and cov_keys:
            close = difflib.get_close_matches(nb, cov_keys, n=1, cutoff=0.65)
            if close: img = covs[close[0]]
        if img: matched += 1
        else: img = 'icon.png'
        en = b.replace('_', ' ').replace('-', ' ').title()
        rel = os.path.relpath(os.path.join(r, f), p).replace('\\', '/')
        games.append({'title': en, 'en': en, 'ar': '', 'category': 'أركيد', 'image': img, 'url': rel})

with open(os.path.join(p, 'games_data.js'), 'w', encoding='utf-8') as out:
    out.write('const gamesList = ' + json.dumps(games, ensure_ascii=False, indent=4) + ';')

print(f'Covers Found: {len(covs)} | Total Games: {len(games)} | Matched Covers: {matched}')
