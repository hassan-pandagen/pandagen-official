"""Share of WordPress sites by core version and PHP version, from WordPress.org's public stats API.
Run: python collect.py   (writes dataset.json next to this file)"""
import datetime, json, pathlib, urllib.request

API = "https://api.wordpress.org/stats/{}/1.0/"
SUPPORTED_PHP = {"8.2", "8.3", "8.4", "8.5", "8.6"}  # php.net/supported-versions.php, 22 Dec 2026


def get(kind):
    with urllib.request.urlopen(API.format(kind), timeout=30) as r:
        return {k: float(v) for k, v in json.load(r).items()}


core, php = get("wordpress"), get("php")
version = lambda v: tuple(int(p) for p in v.split("."))
out = {
    "collected": datetime.date.today().isoformat(),
    "source": [API.format("wordpress"), API.format("php")],
    "summary": {
        "core_7_2_or_newer": round(sum(s for v, s in core.items() if version(v) >= (7, 2)), 1),
        "core_7_1": core["7.1"],
        "core_older_than_7_1": round(sum(s for v, s in core.items() if version(v) < (7, 1)), 1),
        "core_older_than_6_0": round(sum(s for v, s in core.items() if version(v) < (6, 0)), 1),
        "php_unsupported": round(sum(s for v, s in php.items() if v not in SUPPORTED_PHP), 1),
        "php_7_4": php["7.4"],
        "php_8_2": php["8.2"],
    },
    "wordpress": core,
    "php": php,
}
pathlib.Path(__file__).with_name("dataset.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
print(json.dumps(out["summary"], indent=1), sum(core.values()), sum(php.values()))
