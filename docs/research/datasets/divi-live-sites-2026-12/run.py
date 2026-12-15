"""Divi live-site scan: what PageSpeed Insights reports on public Divi home pages.

Method
1. Collect site links from Elegant Themes' public monthly "Divi Design Showcase" blog
   posts (2019 to 2021) plus the "10 community submissions" post.
2. Keep a site only if its home page HTML still references /wp-content/themes/Divi/
   today. The first 40 confirmed sites, in alphabetical order of host, are tested.
3. Read the Divi version from the theme's public style.css header.
4. Run PageSpeed Insights (mobile, performance) once per home page and record the
   LCP element type, image-delivery savings, render-blocking requests and CLS.

Sites are written to results.csv by ID only. The ID-to-domain map is written to the
path given as the second argument, which must be outside the repository.

Usage: py -3.13 run.py <env-file-with-PAGESPEED-key> <private-map-path>
One run per page, lab data, one date. Not a Divi benchmark.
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
INDEX = "https://www.elegantthemes.com/blog/divi-resources/divi-design-showcase"
SKIP = ("elegantthemes", "facebook.", "twitter.", "x.com", "youtube.", "instagram.", "linkedin.",
        "pinterest.", "wordpress.org", "google.", "gravatar", "w3.org", "schema.org", "apple.com",
        "tiktok.", "wp.com", "cloudflare", "gmpg.org", "bsky.", "threads.")


def get(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.geturl(), r.read().decode("utf-8", "replace")


def key_from(env_path):
    for line in open(env_path, encoding="utf-8"):
        if line.startswith("PAGESPEED") and "=" in line:
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no PAGESPEED key in env file")


MONTHS = ("january february march april may june july august september october november december").split()


def showcase_posts():
    posts = [INDEX]
    for year in (2019, 2020, 2021):
        for month in MONTHS:
            posts.append("%s-new-submissions-from-%s-%d" % (INDEX, month, year))
    return posts


def candidates():
    hosts = {}
    def fetch(post):
        try:
            return get(post)[1]
        except Exception:
            return ""

    with cf.ThreadPoolExecutor(8) as ex:
        pages = list(ex.map(fetch, showcase_posts()))
    print(sum(1 for p in pages if p), "showcase posts read")
    for html in pages:
        for link in re.findall(r'href="(https?://[^"\s]+)"', html):
            host = urllib.parse.urlparse(link).netloc.lower()
            if not host or any(s in host for s in SKIP):
                continue
            hosts.setdefault(host.removeprefix("www."), "https://" + host + "/")
    return hosts


def check_divi(item):
    host, url = item
    try:
        final, html = get(url, 25)
    except Exception:
        return None
    if "/wp-content/themes/Divi/" not in html:
        return None
    version = ""
    try:
        base = "{0.scheme}://{0.netloc}".format(urllib.parse.urlparse(final))
        _, css = get(base + "/wp-content/themes/Divi/style.css", 20)
        m = re.search(r"Version:\s*([0-9][0-9.]*)", css[:1500])
        version = m.group(1) if m else ""
    except Exception:
        pass
    return host, final, version


def psi(url, key):
    q = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?" + urllib.parse.urlencode(
        {"url": url, "category": "performance", "strategy": "mobile", "key": key})
    _, body = get(q, 150)
    lh = json.loads(body)["lighthouseResult"]
    a = lh["audits"]

    def num(name):
        return a.get(name, {}).get("numericValue")

    def items(name):
        d = a.get(name, {}).get("details", {})
        out = list(d.get("items", []))
        for sub in d.get("items", []):
            if isinstance(sub, dict) and "items" in sub:
                out.extend(sub["items"])
        return out

    lcp_node = ""
    for name in ("lcp-breakdown-insight", "largest-contentful-paint-element"):
        blob = json.dumps(a.get(name, {}).get("details", {}))
        m = re.search(r'"snippet":\s*"((?:[^"\\]|\\.)*)"', blob)
        if m:
            lcp_node = json.loads('"' + m.group(1) + '"')
            break
    low = lcp_node.lower()
    if low.startswith("<img") or low.startswith("<picture"):
        lcp_type = "image tag"
    elif "background" in low and "url(" in low:
        lcp_type = "background image"
    elif lcp_node:
        lcp_type = "text or other element"
    else:
        lcp_type = "not reported"

    img = a.get("image-delivery-insight", {}) or a.get("uses-responsive-images", {})
    img_savings = (img.get("details", {}) or {}).get("overallSavingsBytes")
    if img_savings is None:
        img_savings = sum(i.get("wastedBytes", 0) for i in items("image-delivery-insight") if isinstance(i, dict))
    rb = [i for i in items("render-blocking-insight") or items("render-blocking-resources") if isinstance(i, dict) and i.get("url")]
    rb_divi = [i for i in rb if "/themes/Divi/" in i["url"] or "/et-cache/" in i["url"]]
    return {
        "lighthouse": lh.get("lighthouseVersion", ""),
        "performance_score": round((lh["categories"]["performance"]["score"] or 0) * 100),
        "lcp_ms": round(num("largest-contentful-paint") or 0),
        "tbt_ms": round(num("total-blocking-time") or 0),
        "cls": round(num("cumulative-layout-shift") or 0, 3),
        "lcp_element": lcp_type,
        "image_savings_kib": round((img_savings or 0) / 1024),
        "render_blocking_requests": len(rb),
        "render_blocking_divi_css": len(rb_divi),
        "total_kib": round((num("total-byte-weight") or 0) / 1024),
    }


def main():
    key = key_from(sys.argv[1])
    private_map = sys.argv[2]
    hosts = candidates()
    print(len(hosts), "candidate hosts")
    with cf.ThreadPoolExecutor(12) as ex:
        divi = [r for r in ex.map(check_divi, hosts.items()) if r]
    divi.sort()
    print(len(divi), "confirmed Divi home pages")
    divi = divi[:40]

    def one(row):
        host, url, version = row
        try:
            return host, url, version, psi(url, key)
        except Exception as e:
            return host, url, version, {"error": str(e)[:80]}

    with cf.ThreadPoolExecutor(4) as ex:
        done = list(ex.map(one, divi))
    fields = ["id", "divi_version", "divi_major", "lighthouse", "performance_score", "lcp_ms", "tbt_ms", "cls",
              "lcp_element", "image_savings_kib", "render_blocking_requests", "render_blocking_divi_css", "total_kib"]
    with open(os.path.join(HERE, "results.csv"), "w", newline="", encoding="utf-8") as f, \
            open(private_map, "w", newline="", encoding="utf-8") as pm:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        n = 0
        for host, url, version, data in done:
            if "error" in data:
                print("skipped (PSI error)")
                continue
            n += 1
            sid = "D%02d" % n
            pm.write("%s,%s\n" % (sid, url))
            w.writerow({"id": sid, "divi_version": version, "divi_major": version.split(".")[0] if version else "", **data})
    print(n, "rows written")


if __name__ == "__main__":
    main()
