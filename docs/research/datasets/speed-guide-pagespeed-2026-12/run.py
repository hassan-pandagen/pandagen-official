"""PageSpeed Insights runs for one page. Usage: PAGESPEED_API_KEY=... python run.py URL mobile|desktop
A repeat of the same URL within a short time returns Google's cached run, so change the query string (?run=2)."""
import json, os, sys, urllib.parse, urllib.request
q = urllib.parse.urlencode({"url": sys.argv[1], "strategy": sys.argv[2], "category": "performance", "key": os.environ["PAGESPEED_API_KEY"]})
r = json.load(urllib.request.urlopen("https://www.googleapis.com/pagespeedonline/v5/runPagespeed?" + q, timeout=90))["lighthouseResult"]
print(r["fetchTime"], r["lighthouseVersion"], r["categories"]["performance"]["score"], r["audits"]["largest-contentful-paint"]["numericValue"])
