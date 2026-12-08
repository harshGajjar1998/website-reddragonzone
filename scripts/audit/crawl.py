import re, json, sys, html, concurrent.futures as cf, urllib.request, urllib.parse, collections, ssl
SITE = "https://deepskyblue-alligator-608845.hostingersite.com"
CMS = "https://darkcyan-antelope-337839.hostingersite.com"
UA = {"User-Agent": "site-audit/1.0"}
ctx = ssl.create_default_context()
def get(url, body=True):
    req = urllib.request.Request(url, headers=UA, method="GET" if body else "HEAD")
    try:
        with urllib.request.urlopen(req, timeout=40, context=ctx) as r:
            return r.status, (r.read().decode("utf-8", "replace") if body else ""), r.geturl()
    except urllib.error.HTTPError as e:
        return e.code, "", url
    except Exception as e:
        return f"ERR {type(e).__name__}", "", url
sm = get(SITE + "/sitemap.xml")[1]
pages = sorted(set(re.findall(r"<loc>(.*?)</loc>", sm)))
extra = ["/", "/support/", "/support/search/", "/compare/", "/blog/", "/this-page-does-not-exist/"]
pages += [SITE + p for p in extra if SITE + p not in pages]
print("pages", len(pages), file=sys.stderr)

ATTR = re.compile(r'''<(a|img|link|script|source|video)\b[^>]*?\b(href|src|srcset)="([^"]+)"''', re.I)
refs = collections.defaultdict(set)   # target -> pages that use it
page_status = {}
def scan(p):
    st, body, final = get(p)
    page_status[p] = (st, final)
    out = set()
    for tag, attr, val in ATTR.findall(body):
        val = html.unescape(val)
        cands = [c.strip().split(" ")[0] for c in val.split(",")] if attr.lower() == "srcset" else [val]
        for c in cands:
            if not c or c.startswith(("#", "mailto:", "tel:", "javascript:", "data:")): continue
            u = urllib.parse.urljoin(p, c).split("#")[0]
            if u.startswith((SITE, CMS)): out.add((tag.lower(), u))
    # links inside the RSC payload (client-rendered menus, cards)
    for c in re.findall(r'href\\":\\"(/[^"]*?)\\"', body):
        out.add(("a", urllib.parse.urljoin(SITE, c).split("#")[0]))
    return p, out
with cf.ThreadPoolExecutor(12) as ex:
    for p, out in ex.map(scan, pages):
        for tag, u in out: refs[u].add(p)
print("targets", len(refs), file=sys.stderr)
def check(u):
    if u in page_status: return u, page_status[u][0]
    st, _, _ = get(u, body=False)
    if st in (403, 405) or (isinstance(st, str)): st, _, _ = get(u)
    return u, st
bad = {}
with cf.ThreadPoolExecutor(16) as ex:
    for u, st in ex.map(check, list(refs)):
        if st != 200: bad[u] = st
res = {"pages": len(pages), "targets": len(refs),
       "bad_pages": {p: s for p, s in page_status.items() if s[0] != 200},
       "bad": {u: {"status": s, "count": len(refs[u]), "on": sorted(refs[u])[:3]} for u, s in sorted(bad.items())}}
json.dump(res, open("links.json", "w"), indent=1)
print("bad targets", len(bad), "bad pages", len(res["bad_pages"]), file=sys.stderr)
