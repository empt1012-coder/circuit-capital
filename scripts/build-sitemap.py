#!/usr/bin/env python3
"""Regenerate the sitemaps from the HTML files in the repo.

Writes sitemap-pages.xml (urlset), sitemap.xml (same content, kept for old submissions),
sitemap.txt (one URL per line) and sitemap-index.xml (index that points at sitemap-pages.xml).

A page is listed only if it is indexable and its canonical URL is its own URL:
no noindex robots meta, no canonical pointing elsewhere, not under kits/ or partials/,
not 404.html. lastmod keeps the value already in sitemap-pages.xml/sitemap.xml for a URL,
and uses the file's last git commit date for a new URL (YYYY-MM-DD).

Run from the repo root:  python3 scripts/build-sitemap.py [--check]
--check exits 1 if the files on disk differ from what would be written.
"""
import pathlib, re, subprocess, sys, datetime
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://circuits.fit"
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
SKIP_DIRS = {"kits", "partials", "node_modules", ".git", "netlify", "scripts", "assets", "css", "js", "data", "downloads"}
SKIP_FILES = {"404.html"}


def url_for(p: pathlib.Path) -> str:
    rel = p.relative_to(ROOT).as_posix()
    if rel == "index.html":
        return BASE + "/"
    if rel.endswith("/index.html"):
        return BASE + "/" + rel[: -len("index.html")]
    return BASE + "/" + rel


def read_old():
    old = {}
    for name in ("sitemap-pages.xml", "sitemap.xml"):
        f = ROOT / name
        if not f.exists():
            continue
        for u in ET.parse(f).getroot():
            loc = lm = None
            for c in u:
                tag = c.tag.split("}")[-1]
                if tag == "loc":
                    loc = (c.text or "").strip()
                elif tag == "lastmod":
                    lm = (c.text or "").strip()
            if loc and lm and re.fullmatch(r"\d{4}-\d{2}-\d{2}", lm):
                old.setdefault(loc, lm)
    return old


def git_date(p: pathlib.Path) -> str:
    try:
        out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", str(p)], cwd=ROOT,
                             capture_output=True, text=True, check=True).stdout.strip()
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", out):
            return out
    except Exception:
        pass
    return datetime.date.today().isoformat()


def indexable(text: str, own: str) -> bool:
    for m in re.finditer(r"<meta\s+[^>]*name=[\"']robots[\"'][^>]*>", text, re.I):
        if "noindex" in m.group(0).lower():
            return False
    m = re.search(r"<link\s+[^>]*rel=[\"']canonical[\"'][^>]*>", text, re.I)
    if m:
        h = re.search(r"href=[\"']([^\"']+)[\"']", m.group(0))
        if h and h.group(1).rstrip() != own:
            return False
    return True


def collect():
    old = read_old()
    rows = []
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT)
        if any(part in SKIP_DIRS for part in rel.parts[:-1]) or p.name in SKIP_FILES:
            continue
        own = url_for(p)
        text = p.read_text(encoding="utf-8", errors="ignore")
        if not indexable(text, own):
            continue
        rows.append((own, old.get(own) or git_date(p)))
    return rows


def order(rows):
    # keep the existing order for known URLs (newest-first as before), append new ones after sorting by date desc
    prev = []
    f = ROOT / "sitemap.xml"
    if f.exists():
        prev = [(u.find(f"{{{NS}}}loc").text or "").strip() for u in ET.parse(f).getroot()]
    pos = {u: i for i, u in enumerate(prev)}
    known = sorted([r for r in rows if r[0] in pos], key=lambda r: pos[r[0]])
    new = sorted([r for r in rows if r[0] not in pos], key=lambda r: (r[1], r[0]), reverse=True)
    return new + known


def render(rows):
    urlset = ['<?xml version="1.0" encoding="UTF-8"?>', f'<urlset xmlns="{NS}">']
    for loc, lm in rows:
        urlset += ["  <url>", f"    <loc>{loc}</loc>", f"    <lastmod>{lm}</lastmod>", "  </url>"]
    urlset.append("</urlset>")
    pages = "\n".join(urlset) + "\n"
    newest = max(lm for _, lm in rows)
    index = "\n".join([
        '<?xml version="1.0" encoding="UTF-8"?>',
        f'<sitemapindex xmlns="{NS}">',
        "  <sitemap>",
        f"    <loc>{BASE}/sitemap-pages.xml</loc>",
        f"    <lastmod>{newest}</lastmod>",
        "  </sitemap>",
        "</sitemapindex>",
    ]) + "\n"
    txt = "\n".join(loc for loc, _ in rows) + "\n"
    return {"sitemap-pages.xml": pages, "sitemap.xml": pages, "sitemap-index.xml": index, "sitemap.txt": txt}


def main():
    rows = order(collect())
    files = render(rows)
    if "--check" in sys.argv:
        bad = [n for n, c in files.items() if not (ROOT / n).exists() or (ROOT / n).read_text(encoding="utf-8") != c]
        print(f"{len(rows)} URLs;", "out of date: " + ", ".join(bad) if bad else "sitemaps up to date")
        sys.exit(1 if bad else 0)
    for n, c in files.items():
        (ROOT / n).write_text(c, encoding="utf-8", newline="\n")
    print(f"wrote {len(rows)} URLs to {', '.join(files)}")


if __name__ == "__main__":
    main()
