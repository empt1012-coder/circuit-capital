#!/usr/bin/env python3
"""Internal link check: every local href/src in every .html page must resolve to a file
(or a Netlify redirect/extensionless path), and #anchors must exist on the target page."""
import re, sys, pathlib, urllib.parse
root = pathlib.Path('.').resolve()
redir = set()
if (root/'_redirects').exists():
    for l in (root/'_redirects').read_text().splitlines():
        s = l.split()
        if len(s) >= 2 and not l.startswith('#'): redir.add(s[0].rstrip('/*'))
bad = 0; n = 0
ids_cache = {}
def ids(f):
    if f not in ids_cache: ids_cache[f] = set(re.findall(r'\bid="([^"]+)"', f.read_text(encoding='utf-8', errors='ignore')))
    return ids_cache[f]
for p in sorted(root.rglob('*.html')):
    if any(x in p.parts for x in ('kits', 'node_modules')): continue
    t = p.read_text(encoding='utf-8', errors='ignore')
    for m in re.finditer(r'\b(?:href|src)="([^"]+)"', t):
        u = m.group(1)
        if re.match(r'(https?:|mailto:|tel:|data:|javascript:|//)', u) or u.startswith('{'): continue
        path, _, frag = u.partition('#'); path = path.split('?')[0]
        n += 1
        if not path: tgt = p
        else:
            tgt = (root/path.lstrip('/')) if path.startswith('/') else (p.parent/urllib.parse.unquote(path))
            tgt = tgt.resolve()
            if tgt.is_dir(): tgt = tgt/'index.html'
            if not tgt.exists():
                rp = '/' + str(tgt.relative_to(root)).replace('\\','/') if str(tgt).startswith(str(root)) else ''
                if rp in redir or rp.rstrip('/') in redir or (tgt.with_suffix('.html')).exists(): continue
                print(f'BROKEN {p.relative_to(root)} -> {u}'); bad += 1; continue
        if frag and tgt.suffix == '.html' and frag not in ids(tgt):
            print(f'BAD ANCHOR {p.relative_to(root)} -> {u}'); bad += 1
print(f'checked {n} local links, {bad} broken')
sys.exit(1 if bad else 0)
