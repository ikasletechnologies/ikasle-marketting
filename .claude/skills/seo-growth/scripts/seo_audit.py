#!/usr/bin/env python3
"""Small, polite SEO crawler. Standard library only. Reads raw HTML (no JavaScript)."""
import argparse, collections, concurrent.futures as cf, datetime, json, os, re, sys, time
import urllib.error, urllib.parse as up, urllib.request as ur, uuid, zlib
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

UA = "Mozilla/5.0 (compatible; SEOAuditScript/1.0)"
TOKEN = "SEOAuditScript"
BOTS = ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot",
        "GPTBot", "ClaudeBot", "Google-Extended"]
MAX_BYTES = 5_000_000
BLOCKED = {401, 403, 405, 429, 999}
SKIP_EXT = re.compile(r"\.(pdf|jpe?g|png|gif|svg|webp|avif|ico|zip|mp4|webm|mp3|css|js|xml|docx?|xlsx?)$", re.I)


def fetch(url, method="GET", timeout=15):
    """Return dict(status, url, headers, body, ms, error); never raises on network errors."""
    t = time.monotonic()
    out = dict(status=None, url=url, headers={}, body=b"", ms=0, error=None)
    try:
        req = ur.Request(url, method=method, headers={"User-Agent": UA, "Accept-Encoding": "gzip",
                                                      "Accept": "text/html,application/xml,*/*;q=0.8"})
        try:
            r = ur.urlopen(req, timeout=timeout)
        except urllib.error.HTTPError as e:
            r = e
        with r:
            out["ms"] = round((time.monotonic() - t) * 1000)
            out["status"], out["url"] = r.status, r.geturl()
            out["headers"] = {k.lower(): v for k, v in r.headers.items()}
            body = r.read(MAX_BYTES) if method == "GET" else b""
        if body[:2] == b"\x1f\x8b":
            body = zlib.decompressobj(31).decompress(body, MAX_BYTES * 4)
        out["body"] = body
    except Exception as e:  # DNS, TLS, timeout, malformed URL
        out["error"] = f"{type(e).__name__}: {getattr(e, 'reason', e)}"
    return out


def norm(url):
    """Drop the fragment and percent-encode unsafe characters."""
    p = up.urlsplit(url)
    return up.urlunsplit((p.scheme.lower(), p.netloc.lower(), up.quote(p.path or "/", safe="/%:@!$&'()*+,;=~-._"),
                          up.quote(p.query, safe="=&%:@!$'()*+,;/?~-._[]"), ""))


def bare(host):
    return (host or "").lower().removeprefix("www.")


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title, self.meta, self.canon, self.lang = "", {}, [], None
        self.h1, self.links, self.imgs, self.noalt, self.ld, self.text = [], [], 0, 0, [], []
        self.base = None
        self._in, self._skip = None, 0

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag == "html":
            self.lang = a.get("lang")
        elif tag == "base" and a.get("href") and not self.base:
            self.base = a["href"]
        elif tag == "title" and not self.title and not self._skip:
            self._in = "title"
        elif tag == "meta":
            k = (a.get("name") or a.get("property") or "").lower()
            if k:
                self.meta.setdefault(k, a.get("content", "").strip())
        elif tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canon.append(a.get("href", ""))
        elif tag == "h1":
            self._in = "h1"
            self.h1.append("")
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"].strip())
        elif tag == "img":
            self.imgs += 1
            self.noalt += "alt" not in a  # alt="" is valid for decorative images
        elif tag == "script" and a.get("type", "").lower() == "application/ld+json":
            self._in = "ld"
            self.ld.append("")
        elif tag in ("script", "style", "noscript", "svg", "template"):
            self._skip += 1

    def handle_endtag(self, tag):
        if self._in == "ld" and tag == "script":
            self._in = None
        elif tag in ("title", "h1") and self._in == tag:
            self._in = None
        elif tag in ("script", "style", "noscript", "svg", "template") and self._skip:
            self._skip -= 1

    def handle_data(self, d):
        if self._in == "ld":
            self.ld[-1] += d
        elif self._skip:
            return
        elif self._in == "title":
            self.title += d
        else:
            if self._in == "h1":
                self.h1[-1] += d
            self.text.append(d)


def parse_robots(txt):
    groups, sitemaps, agents, rules = [], [], [], None
    for line in txt.splitlines():
        k, sep, v = line.split("#")[0].partition(":")
        k, v = k.strip().lower().lstrip("\ufeff"), v.strip()
        if not sep:
            continue
        if k == "sitemap":
            sitemaps.append(v)
        elif k == "user-agent":
            if rules is not None:
                agents, rules = [], None
            agents.append(v.lower())
        elif k in ("allow", "disallow") and agents:
            if rules is None:
                rules = []
                groups.append((agents, rules))
            if v:
                rules.append((k == "allow", v))
    return groups, sitemaps


def allowed(groups, bot, url):
    """Longest matching rule wins; Allow wins ties (RFC 9309)."""
    b = bot.lower()
    rules = [r for ag, rs in groups if b in ag for r in rs]
    if not any(b in ag for ag, _ in groups):
        rules = [r for ag, rs in groups if "*" in ag for r in rs]
    p = up.urlsplit(url)
    path = (p.path or "/") + ("?" + p.query if p.query else "")
    best = (-1, True)
    for ok, pat in rules:
        rx = re.escape(pat.removesuffix("$")).replace(r"\*", ".*") + ("$" if pat.endswith("$") else "")
        if re.match(rx, path):
            best = max(best, (len(pat), ok))
    return best[1]


def read_sitemaps(urls, limit=20):
    found, report, queue, seen = [], [], collections.deque(urls), set()
    while queue and len(seen) < limit:
        u = queue.popleft()
        if u in seen:
            continue
        seen.add(u)
        r = fetch(u)
        row = dict(url=u, status=r["status"], urls=0, error=r["error"])
        report.append(row)
        if r["status"] != 200:
            continue
        try:
            if b"<!ENTITY" in r["body"]:
                raise ValueError("entity declarations not accepted")
            root = ET.fromstring(r["body"])
        except (ET.ParseError, ValueError) as e:
            row["error"] = f"Not valid sitemap XML: {e}"
            continue
        # Direct children only, so image/video <loc> entries are not counted.
        locs = [c.text.strip() for e in root for c in e if c.tag.split("}")[-1] == "loc" and c.text]
        row["urls"] = len(locs)
        if root.tag.split("}")[-1] == "sitemapindex":
            queue.extend(locs)
        else:
            found += locs
    return found, report, len(queue)


def ld_types(o):
    if isinstance(o, list):
        return [t for x in o for t in ld_types(x)]
    if isinstance(o, dict):
        t = o.get("@type", [])
        return ([t] if isinstance(t, str) else list(t)) + ld_types(o.get("@graph", []))
    return []


def analyse(url, r, in_sitemap):
    pg, issues = Page(), []
    add = lambda sev, msg: issues.append([sev, msg])
    row = dict(url=url, final_url=r["url"], status=r["status"], response_ms=r["ms"], issues=issues)
    if r["error"] or r["status"] != 200:
        add("High", f"Page failed: {r['error'] or 'HTTP ' + str(r['status'])}")
        return row, []
    if "html" not in r["headers"].get("content-type", "html"):
        return row, []
    m = re.search(r"charset=[\"']?([\w-]+)", r["headers"].get("content-type", ""))
    try:
        html = r["body"].decode(m[1] if m else "utf-8", "replace")
    except LookupError:
        html = r["body"].decode("utf-8", "replace")
    pg.feed(html)
    pg.close()
    clean = lambda s: " ".join(s.split())
    title, desc = clean(pg.title), clean(pg.meta.get("description", ""))
    words = len(" ".join(pg.text).split())
    robots = " ".join([pg.meta.get("robots", ""), pg.meta.get("googlebot", ""), r["headers"].get("x-robots-tag", "")]).lower()
    noindex = bool(re.search(r"\b(noindex|none)\b", robots))
    base = up.urljoin(r["url"], pg.base or "")
    canon = norm(up.urljoin(base, pg.canon[0])) if pg.canon and pg.canon[0] else None
    if noindex:
        add("High" if in_sitemap else "Medium", "noindex" + (" but listed in sitemap" if in_sitemap else " (confirm it is deliberate)"))
    if "nosnippet" in robots:
        add("Medium", "nosnippet stops search and AI snippets")
    if not title:
        add("High", "Missing title")
    elif not 15 <= len(title) <= 65:
        add("Low", f"Title is {len(title)} characters")
    if not desc:
        add("Medium", "Missing meta description")
    elif not 50 <= len(desc) <= 165:
        add("Low", f"Meta description is {len(desc)} characters")
    if not pg.h1:
        add("Medium", "No H1 in raw HTML")
    elif len(pg.h1) > 1:
        add("Low", f"{len(pg.h1)} H1 tags")
    if not canon:
        add("Medium", "Missing canonical")
    elif canon != norm(r["url"]):
        add("Medium", f"Canonical points to {canon}")
    if len(pg.canon) > 1:
        add("Medium", "Multiple canonical tags")
    if "viewport" not in pg.meta:
        add("High", "Missing mobile viewport tag")
    if not pg.lang:
        add("Low", "Missing html lang")
    if pg.noalt:
        add("Low", f"{pg.noalt} of {pg.imgs} images have no alt attribute")
    if not (pg.meta.get("og:title") and pg.meta.get("og:image")):
        add("Low", "Missing og:title or og:image")
    if words < 50:
        add("High", f"Only {words} words in raw HTML: possible client-side rendering, verify in a browser")
    types = []
    for block in pg.ld:
        try:
            types += ld_types(json.loads(block))
        except ValueError as e:
            add("High", f"Invalid JSON-LD: {e}")
    if up.urlsplit(r["url"]).scheme != "https":
        add("High", "Not served over HTTPS")
    links = []
    for h in pg.links:
        if h.startswith("#") or re.match(r"(?!https?:)[a-z][a-z0-9+.-]*:", h, re.I):
            continue
        try:
            u = norm(up.urljoin(base, h))
            if up.urlsplit(u).hostname:
                links.append(u)
        except ValueError:
            add("Low", f"Malformed link: {h[:80]}")
    row.update(title=title, description=desc, h1=[clean(x) for x in pg.h1], canonical=canon, noindex=noindex,
               words=words, images=pg.imgs, schema=sorted(set(map(str, types))))
    return row, links


def check_link(u):
    r = fetch(u, "HEAD", 10)
    if r["error"] or (r["status"] or 0) >= 400:  # many servers mishandle HEAD
        r = fetch(u, "GET", 15)
    s = r["status"]
    kind = "error" if s is None else "blocked" if s in BLOCKED else "broken" if s >= 400 else "ok"
    return dict(url=u, status=s, kind=kind, error=r["error"])


def pagespeed(url):
    q = [("url", url), ("strategy", "mobile")] + [("category", c) for c in ("performance", "seo", "accessibility")]
    if os.environ.get("PAGESPEED_API_KEY"):
        q.append(("key", os.environ["PAGESPEED_API_KEY"]))
    r = fetch("https://www.googleapis.com/pagespeedonline/v5/runPagespeed?" + up.urlencode(q), timeout=120)
    if r["status"] != 200:
        return dict(error=r["error"] or f"HTTP {r['status']}" + (" (quota: set PAGESPEED_API_KEY)" if r["status"] == 429 else ""))
    try:
        d = json.loads(r["body"])
        lh = d["lighthouseResult"]
        lab = {k: lh["audits"].get(a, {}).get("displayValue") for k, a in
               dict(LCP="largest-contentful-paint", CLS="cumulative-layout-shift", TBT="total-blocking-time",
                    FCP="first-contentful-paint").items()}
        scores = {k: round(v["score"] * 100) for k, v in lh["categories"].items() if v.get("score") is not None}
        field = {k: dict(p75=v.get("percentile"), rating=v.get("category"))
                 for k, v in d.get("loadingExperience", {}).get("metrics", {}).items()}
        return dict(scores=scores, lab=lab, field=field or "No field data for this URL",
                    field_is_whole_origin=d.get("loadingExperience", {}).get("origin_fallback", False))
    except (ValueError, KeyError) as e:
        return dict(error=f"Unexpected response: {e}")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("url")
    ap.add_argument("--max-pages", type=int, default=25)
    ap.add_argument("--max-links", type=int, default=150)
    ap.add_argument("--delay", type=float, default=0.3, help="seconds between page requests")
    ap.add_argument("--no-external", action="store_true")
    ap.add_argument("--psi", action="store_true", help="run PageSpeed Insights (sends URL to Google)")
    ap.add_argument("--out", default=".")
    a = ap.parse_args()
    start = norm(a.url if re.match(r"https?://", a.url, re.I) else "https://" + a.url)
    home = fetch(start)
    if home["error"]:
        sys.exit(f"Could not open {start}: {home['error']}")
    final = norm(home["url"])
    p = up.urlsplit(final)
    origin, site = f"{p.scheme}://{p.netloc}", bare(p.hostname)
    issues = []

    rb = fetch(origin + "/robots.txt")
    is_html = "html" in rb["headers"].get("content-type", "")
    groups, sm = [], []
    if rb["status"] == 200 and not is_html:
        groups, sm = parse_robots(rb["body"].decode("utf-8", "replace"))
    elif rb["status"] == 200:
        issues.append(["Medium", "robots.txt returns an HTML page, not a robots file"])
    elif rb["status"] and rb["status"] < 500:
        issues.append(["Low", f"No robots.txt (HTTP {rb['status']}); crawlers treat this as allow all"])
    else:
        issues.append(["High", f"robots.txt failed ({rb['error'] or rb['status']}); Google may stop crawling"])
    bots = {b: allowed(groups, b, final) for b in BOTS}
    if not bots["Googlebot"]:
        issues.append(["Critical", "robots.txt blocks Googlebot from the start page"])
    if groups and not sm:
        issues.append(["Low", "robots.txt does not list a sitemap"])

    urls, sm_report, sm_left = read_sitemaps([up.urljoin(origin, s) for s in sm] or [origin + "/sitemap.xml"])
    if not urls:
        issues.append(["Medium", "No usable sitemap found"])
    urls = list(dict.fromkeys(norm(u) for u in urls))
    smset = set(urls)
    off = [u for u in urls if up.urlsplit(u).netloc != p.netloc]
    if off:
        issues.append(["Medium", f"{len(off)} sitemap URLs use another host, e.g. {off[0]}"])

    hosts = {}
    if p.port is None:
        for scheme in ("http", "https"):
            for h in (site, "www." + site):
                r = fetch(f"{scheme}://{h}/", "HEAD", 10)
                hosts[f"{scheme}://{h}/"] = r["error"] or r["url"]
        ends = {up.urlsplit(v)[:2] for v in hosts.values() if v.startswith("http")}
        if len(ends) > 1:
            issues.append(["High", "http/https/www versions do not all redirect to one host"])

    probe = fetch(f"{origin}/seo-audit-{uuid.uuid4().hex}")
    if probe["status"] == 200:
        issues.append(["Medium", "Unknown URLs return 200 instead of 404 (soft 404)"])

    pages, sources, seen, skipped = [], collections.defaultdict(set), {final}, []
    queue = collections.deque([final])
    from_sitemap = collections.deque(u for u in urls if u not in off)
    crawled_final = set()
    while (queue or from_sitemap) and len(pages) < a.max_pages:
        if queue:
            u = queue.popleft()
        else:
            u = from_sitemap.popleft()
            if u in seen:
                continue
            seen.add(u)
        if u != final and not allowed(groups, TOKEN, u):
            skipped.append(u)
            continue
        if pages:
            time.sleep(a.delay)
        r = home if u == final else fetch(u)
        end = norm(r["url"])
        if bare(up.urlsplit(end).hostname) != site or end in crawled_final:
            continue
        crawled_final.add(end)
        row, links = analyse(u, r, u in smset or end in smset)
        if u in smset and end != u:
            row["issues"].append(["Medium", f"Sitemap URL redirects to {end}"])
        pages.append(row)
        print(f"[{len(pages)}/{a.max_pages}] {row['status']} {u}", file=sys.stderr)
        for l in links:
            sources[l].add(u)
            lp = up.urlsplit(l)
            if lp.netloc == p.netloc and l not in seen and not SKIP_EXT.search(lp.path):
                seen.add(l)
                queue.append(l)

    for key in ("title", "description"):
        groups_by = collections.defaultdict(list)
        for x in pages:
            if x.get(key) and not x.get("noindex"):
                groups_by[x[key]].append(x["url"])
        for v, us in groups_by.items():
            if len(us) > 1:
                issues.append(["Medium", f"Duplicate {key} on {len(us)} pages: \"{v[:70]}\" ({', '.join(us[:5])})"])

    internal = lambda u: bare(up.urlsplit(u).hostname) == site
    known = {x["url"]: x["status"] for x in pages}
    cand = [u for u in sources if u not in known and (internal(u) or not a.no_external)
            and (not internal(u) or allowed(groups, TOKEN, u))]
    cand.sort(key=lambda u: not internal(u))
    with cf.ThreadPoolExecutor(5) as ex:
        links = list(ex.map(check_link, cand[:a.max_links]))
    links += [dict(url=u, status=s, kind="broken", error=None) for u, s in known.items()
              if u in sources and s and s >= 400 and s not in BLOCKED]
    bad = [dict(l, found_on=sorted(sources[l["url"]])[:5]) for l in links if l["kind"] != "ok"]

    data = dict(site=origin, start_url=start, final_url=final, date=datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
                pages_checked=len(pages), pages_limit_reached=bool(queue or from_sitemap), links_checked=len(links),
                links_not_checked=max(0, len(cand) - a.max_links), skipped_by_robots=skipped, site_issues=issues,
                bots_allowed_on_start_page=bots, sitemaps=sm_report, sitemap_files_not_read=sm_left, sitemap_urls=len(urls),
                host_versions=hosts, problem_links=bad, pages=pages, pagespeed=pagespeed(final) if a.psi else "Not run")
    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(a.out, "audit.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    esc = lambda s: str(s).replace("|", "\\|").replace("\n", " ")
    md = [f"# Raw audit data: {origin}", "",
          f"{data['date']} | {len(pages)} pages{' (page limit reached)' if data['pages_limit_reached'] else ''} | "
          f"{len(links)} links tested, {data['links_not_checked']} not tested | {len(urls)} sitemap URLs", "",
          "## Issues", "", "| Severity | Issue | Pages |", "|---|---|---|"]
    merged = collections.defaultdict(list)
    for s, m in issues:
        merged[(s, m)].append("site-wide")
    for x in pages:
        for s, m in x["issues"]:
            merged[(s, m)].append(x["url"])
    order = ["Critical", "High", "Medium", "Low"]
    for (s, m), us in sorted(merged.items(), key=lambda i: (order.index(i[0][0]), -len(i[1]))):
        more = f" +{len(us) - 5} more" if len(us) > 5 else ""
        md.append(f"| {s} | {esc(m)} | {esc(', '.join(us[:5]))}{more} |")
    md += ["", "## Problem links", "", "`blocked` usually means bot protection, not a broken link.", "",
           "| Kind | Status | Link | Found on |", "|---|---|---|---|"]
    md += [f"| {l['kind']} | {esc(l['status'] or l['error'])} | {esc(l['url'])} | {esc(', '.join(l['found_on']))} |" for l in bad]
    md += ["", "## Crawler access (start page)", "", "| Bot | Allowed |", "|---|---|"]
    md += [f"| {b} | {'yes' if ok else 'NO'} |" for b, ok in bots.items()]
    md += ["", "## Sitemaps", ""] + [f"- {s['url']}: HTTP {s['status']}, {s['urls']} entries {s['error'] or ''}" for s in sm_report]
    md += ["", "## Pages", "", "| URL | Status | Response ms | Words | Title | Schema |", "|---|---|---|---|---|---|"]
    md += [f"| {esc(x['url'])} | {x['status']} | {x['response_ms']} | {x.get('words', '')} | {esc(x.get('title', ''))} | {', '.join(x.get('schema', []))} |" for x in pages]
    md += ["", "## PageSpeed (mobile)", "", "```json", json.dumps(data["pagespeed"], indent=2), "```", ""]
    with open(os.path.join(a.out, "audit.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(md))
    print(os.path.abspath(os.path.join(a.out, "audit.md")))


if __name__ == "__main__":
    main()
