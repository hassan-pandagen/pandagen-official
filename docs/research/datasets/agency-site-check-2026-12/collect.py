"""What agency sites show a buyer before the first call (22 Dec 2026).
Agencies: the ones already named in our two published agency comparisons, plus our own site.
Per site: home page, any same-site link whose address or text mentions pricing, whether a dollar or euro figure
appears on it, and whether outbound links on the first work/case-study page still answer."""
import json, re, sys, urllib.request, urllib.error
from urllib.parse import urljoin, urlparse
from concurrent.futures import ThreadPoolExecutor
UA={'User-Agent':'Mozilla/5.0 (compatible; link-check/1.0)'}
SITES=sys.argv[1:]  # domains are passed in, so no company is named in this repo
def get(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=20) as r: return r.status,r.geturl(),r.read(3_000_000).decode('utf-8','replace')
    except urllib.error.HTTPError as e: return e.code,u,''
    except Exception as e: return type(e).__name__,u,''
def links(b,h): return [(urljoin(b,a),re.sub('<[^>]+>',' ',t).strip().lower()) for a,t in re.findall(r'(?is)<a\b[^>]*href="([^"#]+)"[^>]*>(.*?)</a>',h)]
def run(d):
    st,u,h=get('https://www.'+d); 
    if not h: st,u,h=get('https://'+d)
    o={'site':d,'home_status':st}
    if not h: return o
    same=[l for l in links(u,h) if d in urlparse(l[0]).netloc]
    pr=[l[0] for l in same if re.search(r'pric(e|ing)|/cost|/plans',l[0].lower()+' '+l[1][:40])]
    o['pricing_link']=pr[0] if pr else None
    if pr:
        t=re.sub(r'(?s)<(script|style).*?</\1>|<[^>]+>',' ',get(pr[0])[2]); m=re.search(r'[$€£]\s?\d[\d,.]*k?',t); o['figure']=m.group(0) if m else None
    w=[l[0] for l in same if re.search(r'/(work|case-stud|portfolio|projects|our-work)',l[0].lower())]
    o['work_link']=w[0] if w else None
    return o
with ThreadPoolExecutor(7) as ex: R=list(ex.map(run,SITES))
# print only: anonymise before saving to dataset.json
print(json.dumps(R,indent=1))
