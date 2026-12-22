"""Top WordPress.org search results for "request a quote" (plugin directory API, public)."""
import html, json, re, sys, urllib.parse, urllib.request
sys.stdout.reconfigure(encoding="utf-8")
q = {"action": "query_plugins", "search": "woocommerce request a quote", "per_page": "20",
     "fields[description]": "1", "fields[sections]": "1", "fields[short_description]": "1", "fields[active_installs]": "1"}
u = "https://api.wordpress.org/plugins/info/1.2/?" + "&".join(
    f"request[{k}]={v}" if k in ("action",) else f"request[{k.split('[')[0]}]" + (f"[{k.split('[')[1]}" if "[" in k else "") + "=" + urllib.parse.quote(v)
    for k, v in q.items())
u = u.replace("request[action]=", "action=")
d = json.load(urllib.request.urlopen(u, timeout=60))
rows = []
for p in d["plugins"]:
    text = html.unescape(re.sub(r"<[^>]+>", " ", p.get("description", "") or ""))
    rows.append({"slug": p["slug"], "name": html.unescape(p["name"]), "active_installs": p["active_installs"],
                 "last_updated": p["last_updated"], "tested": p["tested"], "description": re.sub(r"\s+", " ", text)})
json.dump(rows, open(sys.argv[1], "w", encoding="utf-8"), indent=1, ensure_ascii=False)
for r in rows: print(r["slug"], r["active_installs"], r["last_updated"][:10], r["tested"], len(r["description"]))
