"""Starting prices published in Webflow's Certified Partner directory.

Reads every page of https://webflow.com/certified-partners/browse (one request a second) and
records, per partner card: business type (Agency / Freelancer), tier (Enterprise, Premium),
country, whether it is accepting projects, and the "Starting at" minimum project price.
Partner names are used only to drop duplicates and are not saved.

Run:  py -3.13 docs/research/datasets/webflow-partner-prices/collect.py
Writes partners-YYYY-MM-DD.json beside this file, prints the summary, and writes the figures
/blog/webflow-true-cost shows to src/data/webflow-partner-prices.json.
`--summary-only` rebuilds that file from the newest saved run. First run: 5 Dec 2026.
"""
import collections, csv, datetime, html, json, re, statistics, sys, time, urllib.request
from pathlib import Path

BASE = "https://webflow.com/certified-partners/browse?5b5090bd_page={}"
HERE = Path(__file__).parent
SITE_DATA = HERE.parents[3] / "src" / "data" / "webflow-partner-prices.json"
CSV_OUT = HERE.parents[3] / "public" / "resources" / "webflow-partner-starting-prices.csv"
INDEX_OUT = HERE.parents[3] / "src" / "data" / "webflow-partner-price-index.json"


def get(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (research; one request per second)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8")


def field(card: str, name: str) -> list[str]:
    return [html.unescape(re.sub(r"<[^>]+>", "", v)).strip()
            for v in re.findall(rf'fs-cmsfilter-field="{name}"[^>]*>(.*?)</', card, flags=re.S)]


def parse(page: str) -> list[dict]:
    rows = []
    for card in page.split('class="experts-item_link')[1:]:
        price = re.search(r"Starting at\s*</span>\s*<span[^>]*>\$([\d,]+)\s*USD", card)
        name = field(card, "expert-name")
        rows.append({
            "key": name[0] if name else None,
            "type": (field(card, "business-type") or [None])[0],
            "country": (field(card, "country") or [None])[0],
            "enterprise": 'experts-item_enterprise-distinction-wrapper w-condition-invisible' not in card,
            "premium": bool(re.search(r'PremiumBadge\.svg"[^>]*class="experts-item_tier-badge"', card)),
            "accepting": "Accepting new projects" in card,
            "starting": int(price.group(1).replace(",", "")) if price else None,
        })
    return rows


def main() -> None:
    first = get(BASE.format(1))
    pages = int(re.search(r'page-count[^>]*>\s*\d+\s*/\s*(\d+)', first).group(1))
    seen, rows = set(), []
    for n in range(1, pages + 1):
        page = first if n == 1 else get(BASE.format(n))
        for r in parse(page):
            if r["key"] in seen:
                continue
            seen.add(r["key"])
            rows.append({k: v for k, v in r.items() if k != "key"})
        time.sleep(1)
    day = datetime.date.today().isoformat()
    (HERE / f"partners-{day}.json").write_text(json.dumps({"collected": day, "pages": pages, "partners": rows}, indent=1), encoding="utf-8")

    def summary(label, prices):
        if not prices:
            return
        q = statistics.quantiles(prices, n=4)
        print(f"{label:<28} n={len(prices):>5}  median ${statistics.median(prices):>7,.0f}  "
              f"middle half ${q[0]:,.0f}-${q[2]:,.0f}  min ${min(prices):,}  max ${max(prices):,}")

    priced = [r for r in rows if r["starting"]]
    print(f"{len(rows)} partners on {pages} pages, {len(priced)} with a starting price")
    summary("All", [r["starting"] for r in priced])
    for t in ("Agency", "Freelancer"):
        summary(t, [r["starting"] for r in priced if r["type"] == t])
    summary("Enterprise partners", [r["starting"] for r in priced if r["enterprise"]])
    summary("United States", [r["starting"] for r in priced if r["country"] == "United States"])
    summary("Outside the US", [r["starting"] for r in priced if r["country"] and r["country"] != "United States"])
    bands = [(0, 1000), (1000, 5000), (5000, 10000), (10000, 20000), (20000, 50000), (50000, 10**9)]
    for lo, hi in bands:
        c = sum(1 for r in priced if lo <= r["starting"] < hi)
        print(f"  ${lo:,} to under ${hi:,}: {c} ({c / len(priced):.0%})")


def write_site_summary() -> None:
    run = sorted(HERE.glob("partners-*.json"))[-1]
    d = json.loads(run.read_text(encoding="utf-8"))
    priced = [r for r in d["partners"] if r["starting"]]

    def stats(prices):
        q = statistics.quantiles(prices, n=4)
        return {"n": len(prices), "median": statistics.median(prices), "q1": q[0], "q3": q[2]}

    groups = {
        "all": priced,
        "agency": [r for r in priced if r["type"] == "Agency"],
        "freelancer": [r for r in priced if r["type"] == "Freelancer"],
        "enterprise": [r for r in priced if r["enterprise"]],
        "us": [r for r in priced if r["country"] == "United States"],
        "outsideUs": [r for r in priced if r["country"] and r["country"] != "United States"],
    }
    under = lambda limit: round(100 * sum(1 for r in priced if r["starting"] < limit) / len(priced))
    out = {
        "collected": d["collected"], "source": "https://webflow.com/certified-partners/browse",
        "partners": len(d["partners"]), "priced": len(priced),
        "summary": {k: stats([r["starting"] for r in v]) for k, v in groups.items()},
        "percentUnder": {"5000": under(5000), "10000": under(10000), "20000": under(20000)},
        "noCountry": sum(1 for r in priced if not r["country"]),
    }
    SITE_DATA.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print("wrote", SITE_DATA)

    # Full distributions for the quote-check connector tool: [price, listings] pairs per group,
    # countries only where 30+ partners list a price (fewer is too thin to compare against).
    countries = collections.Counter(r["country"] for r in priced if r["country"])
    index_groups = dict(groups) | {c: [r for r in priced if r["country"] == c] for c, n in countries.items() if n >= 30}
    index = {
        "collected": d["collected"], "source": out["source"], "minCountry": 30,
        "groups": {k: sorted(collections.Counter(r["starting"] for r in v).items()) for k, v in index_groups.items()},
    }
    INDEX_OUT.write_text(json.dumps(index, separators=(",", ":")) + "\n", encoding="utf-8")
    print("wrote", INDEX_OUT)

    # The citable download linked from the post: totals only, no partner names.
    labels = {"all": "All partners with a starting price", "agency": "Agencies", "freelancer": "Freelancers",
              "enterprise": "Enterprise-labelled partners", "us": "Based in the United States", "outsideUs": "Based elsewhere"}
    rows = [[f"Starting prices in Webflow's Certified Partner directory, read {d['collected']}. Source: {out['source']}"],
            [f"{out['partners']} listings, {out['priced']} with a starting price, {out['noCountry']} of those with no country. "
             "Self-reported minimum project prices in USD, not invoices. Compiled by PandaCodeGen: https://www.pandacodegen.com/blog/webflow-true-cost"],
            [], ["Group", "Listings", "Median starting price (USD)", "Lower quartile (USD)", "Upper quartile (USD)"]]
    rows += [[labels[k], v["n"], f"{v['median']:.0f}", f"{v['q1']:.0f}", f"{v['q3']:.0f}"] for k, v in out["summary"].items()]
    rows += [[], ["Starting price below (USD)", "Share of listings (%)"]] + [[k, v] for k, v in out["percentUnder"].items()]
    with CSV_OUT.open("w", encoding="utf-8", newline="") as f:  # csv quotes the notes so Excel keeps each in one cell
        csv.writer(f, lineterminator="\n").writerows(rows)
    print("wrote", CSV_OUT)


if __name__ == "__main__":
    if "--summary-only" not in sys.argv:
        main()
    write_site_summary()
