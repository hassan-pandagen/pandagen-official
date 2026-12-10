# Re-runnable: python redirect_test.py old-urls.txt redirects.csv  (old-urls.txt = "url clicks" per line)
import sys, csv, subprocess, os
src, out = sys.argv[1], sys.argv[2]
rows = []
for line in open(src):
    url, clicks = line.split()
    first = subprocess.run(["curl","-s","-o",os.devnull,"-m","20","-A","Mozilla/5.0","-w","%{http_code}",url],capture_output=True,text=True).stdout
    final = subprocess.run(["curl","-s","-L","-o",os.devnull,"-m","30","-A","Mozilla/5.0","-w","%{http_code} %{num_redirects} %{url_effective}",url],capture_output=True,text=True).stdout.split(" ",2)
    rows.append([url, clicks, first, final[0], final[1], final[2]])
with open(out,"w",newline="") as f:
    w=csv.writer(f); w.writerow(["old_url","clicks_before","first_status","final_status","redirect_hops","final_url"]); w.writerows(rows)
from collections import Counter
print(Counter((r[3], r[4]) for r in rows))
for r in rows:
    if r[3]!="200" or r[4] not in ("0","1"): print("CHECK", r)
same = sum(1 for r in rows if r[5].rstrip("/").split("://")[1].replace("www.","") == r[0].rstrip("/").split("://")[1].replace("www.",""))
print("final URL same path as old:", same, "of", len(rows))
