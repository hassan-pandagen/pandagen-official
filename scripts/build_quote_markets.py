import csv, json, sys
root = sys.argv[1]
def rows(p): return list(csv.DictReader(open(f"{root}/docs/research/datasets/{p}", encoding="utf-8")))
num = lambda v: float(v) if "." in v else int(v)
yes = lambda v: v.strip().lower().startswith("yes")
def fiverr(tier):
    r = [x for x in rows("fiverr-gigs-2026-12-01/gigs.csv") if x["tier"] == tier]
    return {"listings": len(r), "entry": sorted(num(x["basic_usd"]) for x in r), "top": sorted(num(x["premium_usd"]) for x in r),
            "states": {"hosting": sum(yes(x["hosting_in_price"]) for x in r), "ownership": sum(yes(x["code_ownership_stated"]) for x in r),
                       "redirects": sum(yes(x["redirects_as_a_step"]) for x in r), "support": sum(yes(x["support_days_any_package"]) for x in r)}}
up = [x for x in rows("upwork-projects-2026-12-01/projects.csv") if x["kind"] == "website build"]
days = lambda v: "day" in v
upwork = {"listings": len(up), "entry": sorted(num(x["starter_usd"]) for x in up), "top": sorted(num(x["advanced_usd"]) for x in up if x["advanced_usd"]),
          "states": {"hosting": sum(yes(x["hosting_or_domain_stated"]) for x in up), "ownership": sum(yes(x["ownership_stated"]) for x in up),
                     "redirects": sum(yes(x["redirects_stated"]) for x in up), "support": sum(days(x["support_stated"]) for x in up)}}
cl = json.load(open(f"{root}/docs/research/datasets/nextjs-agencies-2026-12-05/clutch-listings.json", encoding="utf-8"))
mins = sorted(p["minimumProjectSizeUsd"] for p in cl["profiles"] if p["agency"] != "PandaCodeGen")
out = {
 "_comment": "Built from docs/research/datasets (fiverr-gigs-2026-12-01, upwork-projects-2026-12-01, nextjs-agencies-2026-12-05). Pinned to those files by src/lib/cost-check/__tests__/quoteCheck.test.mjs. Webflow partner prices are added at run time from webflow-partner-price-index.json.",
 "markets": [
  {"id": "upwork", "label": "Upwork Project Catalog website packages", "read": "2026-12-01", "entryLabel": "Starter package", "topLabel": "Top package", **upwork},
  {"id": "fiverr", "label": "Fiverr website gigs", "read": "2026-12-01", "entryLabel": "Basic package", "topLabel": "Premium package", **fiverr("Fiverr")},
  {"id": "fiverrPro", "label": "Fiverr Pro website gigs", "read": "2026-12-01", "entryLabel": "Basic package", "topLabel": "Premium package", **fiverr("Fiverr Pro")},
  {"id": "nextjsAgency", "label": "Next.js agencies with a Clutch profile", "read": cl["retrievedOn"], "entryLabel": "Minimum project size", "listings": len(mins), "entry": mins},
 ],
 "ownPricing": [{"maxPages": 7, "fromUsd": 1500, "plan": "Starter"}, {"maxPages": 20, "fromUsd": 3500, "plan": "Growth"}, {"maxPages": None, "fromUsd": 5000, "plan": "Scale"}],
}
json.dump(out, open(f"{root}/src/data/website-quote-markets.json", "w", encoding="utf-8", newline="\n"), indent=2)
print(json.dumps(out["markets"], indent=None))
