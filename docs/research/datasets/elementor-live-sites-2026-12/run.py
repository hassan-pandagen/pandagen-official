"""Elementor live-site scan: what the home page HTML and PageSpeed Insights show on public
Elementor sites. Same method as ../divi-live-sites-2026-12, plus heading and DOM checks.

Method
1. Collect site links from Elementor's public "Showcase" blog posts (2018 to 2022, the
   posts listed under elementor.com/blog/category/showcase/).
2. Keep a site only if its home page HTML still loads /wp-content/plugins/elementor/ today
   and shows at least 100 words of text (this drops placeholder pages, such as a default
   WordPress "Hello world" install). The first 30 such sites, in alphabetical order of host,
   are tested.
3. From the home page HTML as served (before JavaScript): the Elementor version from the
   generator meta tag, whether Elementor Pro loads, the number of H1 headings, how many
   times the heading outline skips a level going down (for example H2 straight to H4), the
   number of visible words and the number of links.
4. Run PageSpeed Insights (mobile, performance) once per home page and record the score,
   LCP, TBT, CLS, DOM element count, JavaScript transfer size and total page weight.

Sites are written to results.csv by ID only. The ID-to-domain map is written to the path
given as the second argument, which must be outside the repository.

Usage: py -3.13 run.py <env-file-with-PAGESPEED-key> <private-map-path>
A site can have no performance score when PageSpeed can't measure one metric. On 18 December
2026 one site's Speed Index failed on every run with "Chrome didn't collect any screenshots
during the page load"; its other metrics are kept.
One run per page, lab data, one date. Showcase sites were picked by Elementor as good
examples, so this is not a random sample of Elementor sites and not an Elementor benchmark.
"""
import concurrent.futures as cf
import csv
import json
import os
import re
import sys
import urllib.parse
import urllib.request

UA = {"User-Agent": "site-research-script/1.0"}
HERE = os.path.dirname(os.path.abspath(__file__))
CATEGORY = "https://elementor.com/blog/category/showcase/"
SKIP = ("elementor.com", "elementor.careers", "facebook.", "twitter.", "x.com", "youtube.", "instagram.",
        "linkedin.", "pinterest.", "wordpress.org", "google.", "gravatar", "w3.org", "schema.org", "apple.com",
        "tiktok.", "wp.com", "cloudflare", "gmpg.org", "bsky.", "threads.", "github.com", "spotify.",
        "stkl.it", "sticklight.", "envato", "dribbble", "behance")


def get(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.geturl(), r.read().decode("utf-8", "replace")


def key_from(env_path):
    for line in open(env_path, encoding="utf-8"):
        if line.startswith("PAGESPEED") and "=" in line:
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no PAGESPEED key in env file")


def showcase_posts():
    posts = set()
    for page in ("", "page/2/", "page/3/", "page/4/"):
        try:
            html = get(CATEGORY + page)[1]
        except Exception:
            continue
        for link in re.findall(r'href="(https://elementor\.com/blog/[a-z0-9-]+/)"', html):
            if "/category/" not in link and not link.endswith("/feed/"):
                posts.add(link)
    return sorted(posts)


def candidates():
    def fetch(post):
        try:
            return get(post)[1]
        except Exception:
            return ""

    posts = showcase_posts()
    with cf.ThreadPoolExecutor(8) as ex:
        pages = list(ex.map(fetch, posts))
    print(sum(1 for p in pages if p), "showcase posts read")
    hosts = {}
    for html in pages:
        for link in re.findall(r'href="(https?://[^"\s]+)"', html):
            host = urllib.parse.urlparse(link).netloc.lower()
            if not host or any(s in host for s in SKIP):
                continue
            hosts.setdefault(host.removeprefix("www."), "https://" + host + "/")
    return hosts


def headings(html):
    body = re.sub(r"(?is)<(script|style|noscript|template)\b.*?</\1>", "", html)
    levels = [int(h) for h in re.findall(r"(?i)<h([1-6])\b", body)]
    skips = sum(1 for a, b in zip(levels, levels[1:]) if b > a + 1)
    return levels.count(1), skips, len(levels)


def text_and_links(html):
    body = re.sub(r"(?is)<(script|style|noscript|template|head)\b.*?</\1>", " ", html)
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    links = len(re.findall(r"(?i)<a\b[^>]*\bhref=", body))
    return words, links


def check_elementor(item):
    host, url = item
    try:
        final, html = get(url, 25)
    except Exception:
        return None
    if "/wp-content/plugins/elementor/" not in html:
        return None
    m = re.search(r'(?i)<meta[^>]+name="generator"[^>]+content="Elementor ([0-9][0-9.]*)', html)
    h1, skips, total = headings(html)
    words, links = text_and_links(html)
    if words < 100:
        return None
    return {"host": host, "url": final, "elementor_version": m.group(1) if m else "",
            "elementor_pro": "yes" if "/wp-content/plugins/elementor-pro/" in html else "no",
            "h1_count": h1, "heading_skips": skips, "headings_total": total,
            "html_words": words, "html_links": links}


def psi(url, key):
    q = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?" + urllib.parse.urlencode(
        {"url": url, "category": "performance", "strategy": "mobile", "key": key})
    _, body = get(q, 150)
    lh = json.loads(body)["lighthouseResult"]
    a = lh["audits"]

    def num(name):
        return a.get(name, {}).get("numericValue")

    dom = num("dom-size") or num("dom-size-insight")
    if dom is None:
        blob = json.dumps(a.get("dom-size-insight", {}).get("details", {}))
        m = re.search(r'"(?:totalElements|value)":\s*([0-9]+)', blob)
        dom = int(m.group(1)) if m else None
    js = 0
    for i in (a.get("network-requests", {}).get("details", {}) or {}).get("items", []):
        if isinstance(i, dict) and i.get("resourceType") == "Script":
            js += i.get("transferSize", 0) or 0
    return {
        "lighthouse": lh.get("lighthouseVersion", ""),
        # PSI returns no score when one metric fails; keep that blank rather than 0.
        "performance_score": "" if lh["categories"]["performance"]["score"] is None else round(lh["categories"]["performance"]["score"] * 100),
        "lcp_ms": round(num("largest-contentful-paint") or 0),
        "tbt_ms": round(num("total-blocking-time") or 0),
        "cls": round(num("cumulative-layout-shift") or 0, 3),
        "dom_elements": round(dom) if dom is not None else "",
        "js_kib": round(js / 1024),
        "total_kib": round((num("total-byte-weight") or 0) / 1024),
    }


def main():
    key = key_from(sys.argv[1])
    private_map = sys.argv[2]
    hosts = candidates()
    print(len(hosts), "candidate hosts")
    with cf.ThreadPoolExecutor(12) as ex:
        found = [r for r in ex.map(check_elementor, hosts.items()) if r]
    found.sort(key=lambda r: r["host"])
    print(len(found), "confirmed Elementor home pages")
    found = found[:30]

    def one(row):
        try:
            return row, psi(row["url"], key)
        except Exception as e:
            return row, {"error": str(e)[:80]}

    with cf.ThreadPoolExecutor(4) as ex:
        done = list(ex.map(one, found))
    fields = ["id", "elementor_version", "elementor_pro", "h1_count", "heading_skips", "headings_total",
              "html_words", "html_links",
              "lighthouse", "performance_score", "lcp_ms", "tbt_ms", "cls", "dom_elements", "js_kib", "total_kib"]
    with open(os.path.join(HERE, "results.csv"), "w", newline="", encoding="utf-8") as f, \
            open(private_map, "w", newline="", encoding="utf-8") as pm:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        n = 0
        for row, data in done:
            if "error" in data:
                print("skipped (PSI error)")
                continue
            n += 1
            sid = "E%02d" % n
            pm.write("%s,%s\n" % (sid, row["url"]))
            w.writerow({"id": sid, **{k: row[k] for k in fields[1:8]}, **data})
    print(n, "rows written")


if __name__ == "__main__":
    main()
