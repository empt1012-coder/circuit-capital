#!/usr/bin/env python3
"""Affiliate lint: run from the repo root.
- every link to an affiliate domain carries rel="sponsored noopener"
- every rel=sponsored link goes to a known affiliate domain
- every page with an affiliate link has the standard disclosure (class aff-disclosure)
- every Amazon link uses the circuits.fit tracking ID and has an adjacent Amazon disclosure
- no unreplaced placeholder tokens (e.g. MALWAREBYTES_AFF_URL)
"""
import re, sys, pathlib, urllib.parse
AFF = re.compile(r'go\.(nordpass\.io|nordvpn\.net)/|rsbrjk4ik\.com/|idrive\.com/(p=|idrive/signup\?.*p=circuitcap)|idrivee2\.com/partner/|partner\.pcloud\.com/r/|prf\.hn/click/camref:|https?://(?:(?:www\.|smile\.)?amazon\.com|amzn\.to|a\.co)/', re.I)
AMAZON = re.compile(r'https?://(?:(?:www\.|smile\.)?amazon\.com|amzn\.to|a\.co)/', re.I)
AMAZON_DISCLOSURE = 'Paid link: as an Amazon Associate, Circuit &amp; Capital earns from qualifying purchases.'
PLACEHOLDER = re.compile(r'[A-Z]+_AFF_URL')
bad = []
for p in sorted(pathlib.Path('.').rglob('*.html')):
    if any(x in p.parts for x in ('kits', 'node_modules', 'grok-bot-pack')): continue
    t = p.read_text(encoding='utf-8')
    if PLACEHOLDER.search(t): bad.append(f'{p}: placeholder token present')
    has = False
    for m in re.finditer(r'<a\s[^>]*>', t):
        tag = m.group(0)
        h = re.search(r'href="([^"]*)"', tag)
        if not h: continue
        href = h.group(1).replace('&amp;', '&')
        rel = (re.search(r'rel="([^"]*)"', tag) or [None, ''])[1].split()
        if AFF.search(href):
            has = True
            if 'sponsored' not in rel or 'noopener' not in rel: bad.append(f'{p}: affiliate link missing rel sponsored noopener: {href}')
            if AMAZON.search(href):
                parsed = urllib.parse.urlsplit(href)
                qs = urllib.parse.parse_qs(parsed.query, keep_blank_values=True)
                if qs.get('tag') != ['circuitsfit-20']:
                    bad.append(f'{p}: Amazon link must use tag=circuitsfit-20: {href}')
                start = t.rfind('<p', 0, m.start())
                end = t.find('</p>', m.end())
                nearby = t[start:end] if start != -1 and end != -1 else ''
                if AMAZON_DISCLOSURE not in nearby or '</p>' in t[start:m.start()]:
                    bad.append(f'{p}: Amazon link missing adjacent Amazon disclosure: {href}')
        elif 'sponsored' in rel:
            bad.append(f'{p}: rel=sponsored on non-affiliate link: {href}')
    if has and 'aff-disclosure' not in t: bad.append(f'{p}: affiliate links but no standard disclosure')
print('\n'.join(bad) if bad else 'affiliate check: OK')
sys.exit(1 if bad else 0)
