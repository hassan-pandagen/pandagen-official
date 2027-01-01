# How does each school take sign-ups and money? Judged from the HTML of the pages read.py saved.
import json,glob,re,html,collections as C,sys
BOOK={ # class booking or registration systems, most take payment themselves
"Enrollware":r"enrollware\.com","CourseStorm":r"coursestorm\.com","Jumbula":r"jumbula\.com","Bookeo":r"bookeo\.com","Acuity":r"acuityscheduling\.com|squarespacescheduling|as\.me/","Mindbody":r"mindbodyonline|healcode|mindbody\.io","Eventbrite":r"eventbrite\.[a-z.]+/(e|o|checkout|static)|eventbrite\.com/","Sawyer":r"hisawyer\.com","Amilia":r"amilia\.com","Regpack":r"regpack|regpacks","Corsizio":r"corsizio\.com","Arlo":r"arlo\.co|arlocdn","Checkfront":r"checkfront\.com","FareHarbor":r"fareharbor\.com","Xola":r"xola\.(com|app)","Peek":r"peek\.com|book\.peek","Rezdy":r"rezdy\.com","Setmore":r"setmore\.com","SimplyBook":r"simplybook\.(me|it)","Vagaro":r"vagaro\.com","Booksy":r"booksy\.com","GlossGenius":r"glossgenius\.com","Square Appointments":r"squareup\.com/appointments|book\.squareup|app\.squareup\.com/appointments","Momence":r"momence\.com","WellnessLiving":r"wellnessliving\.com","Punchpass":r"punchpass\.com","Ticket Tailor":r"tickettailor|buytickets\.at","TicketLeap":r"ticketleap","Occasion":r"getoccasion","Teachworks":r"teachworks\.com","Driving school system":r"drivescout|schedule2drive|driversed\.com/.*login|tdsm|drivingschoolsoftware|dsm\.?cloud|drivereducators|scheduling\.?driv|drivinglog|drivetrakker","Flight Schedule Pro / Circle":r"flightschedulepro|flightcircle","Events Calendar tickets":r"event-tickets|tribe-tickets","Event Espresso":r"event-espresso|eventespresso","Amelia":r"ameliabooking|wpamelia","Bookly":r"bookly","LatePoint":r"latepoint","Wix Bookings":r"/book-online|/booking-calendar|/service-page/|bookings-service|/bookings-checkout","Wix Events":r"/event-details/|/event-info/","Other booking system":r"outlook\.office(365)?\.com/(owa/calendar|book)|youcanbook\.me|appointy\.com|supersaas\.com|mangomint|arketa\.co|learningstream\.com|cvent\.com|tradeschoolinc\.com|trytn\.com|meevo\.com|cdlpowersuite|driversedsolutions|shopcpr\.heart","ClassJuggler etc.":r"classjuggler|iclasspro|jackrabbit(class|tech)|daysmart|activecommunities|campusce\.net|augusoft|lumens|xenegrade|coursemaker"}
ASK={"Calendly":r"calendly\.com","HighLevel":r"leadconnectorhq|msgsndr|gohighlevel","Google Form":r"docs\.google\.com/forms|forms\.gle","Jotform":r"jotform","Typeform":r"typeform\.com","Cognito":r"cognitoforms","Formstack":r"formstack","Microsoft Form":r"forms\.office\.com"}
COURSE={"Online course platform":r"thinkific\.com|teachable\.com|mykajabi|kajabi|learnworlds|podia\.com|learndash|tutor-lms|lifterlms|talentlms|moodle"}
PAY={"Stripe link":r"(buy|checkout|donate|invoice)\.stripe\.com|book\.stripe","Stripe code":r"js\.stripe\.com","Square":r"square\.link|checkout\.square\.site|squareup\.com/(?!appointments)|\.square\.site|web\.squarecdn|squarecdn","PayPal":r"paypal\.com/(cgi-bin|sdk|ncp|paypalme|donate|instantcommerce|webapps|buttons|us/)|paypal\.me|paypalobjects","Authorize.net":r"authorize\.net","Clover":r"clover\.com","WooCommerce cart":r"[?&]add-to-cart=|^(https?://[^/\n]+)?/([a-z-]+/)?(products?|cart|checkout|view-cart|shopping-cart)([/?.]|$)","Shopify":r"cdn\.shopify\.com|myshopify","Venmo / Cash App":r"venmo\.com|cash\.app","Financing":r"tfctuition|tfcflex|affirm|klarna|sezzle|paymentus|partial\.ly|coverr?a|climb(credit|finco)","Other pay page":r"paylinks\.godaddy|stan\.store|epaypolicy|theceshop\.com|gravity_?forms_?stripe|wpforms-stripe|payhip|gumroad|samcart|clickfunnels|thrivecart|fastspring|paysimple|//pay\.(?!google)|quickbooks\.intuit\.com/(pay|portal)|connect\.intuit\.com|swipesimple|helcim|nmi\.com|tilled|ecwid|bigcommerce"}
MON=r"(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sept?(ember)?|oct(ober)?|nov(ember)?|dec(ember)?)\.?\s+\d{1,2}\b"
def text(b): return re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>"," ",re.sub(r"(?is)<(script|style|svg|noscript).*?</\1>"," ",b))))
def links(b):  # only what a visitor can click, submit to or see in a frame, plus loaded scripts
    return "\n".join(re.findall(r'(?:href|src|action|data-url|data-src|data-href)=["\']([^"\']+)',html.unescape(b)))
def find(D,s): return sorted(k for k,v in D.items() if re.search(v,s,re.I|re.M))
def judge(r):
    pg=r["pages"]; L="\n".join(sorted({x[:300] for _,b in pg for x in links(b).split("\n") if not x.startswith("data:")})); B="\n".join(re.sub(r"[A-Za-z0-9+/=]{400,}","",b) for _,b in pg); T=" ".join(text(b) for _,b in pg)
    o=dict(book=find(BOOK,L+"\n"+"\n".join(u for u,_ in pg)),ask=find(ASK,L),course=find(COURSE,L),pay=find(PAY,L))
    for k in("WooCommerce cart","Stripe code"):
        if k not in o["pay"] and re.search({"WooCommerce cart":r"<(a|button)[^>]*(add_to_cart_button|single_add_to_cart)","Stripe code":PAY["Stripe code"]}[k],B,re.I): o["pay"].append(k)
    B2=[re.sub(r"\s+"," ",re.sub(r"<[^>]+>"," ",x)).strip() for x in re.findall(r"(?is)<(?:a|button)\b[^>]{0,2000}>(.{0,300}?)</(?:a|button)>",B)]
    o["paybtn"]=sorted({x[:50] for x in B2 if len(x)<60 and re.search(r"add to cart|buy now|\bpay (now|online|tuition|here|deposit|your|for)|(make|online) (a )?payment|checkout\b|check out$|^purchase|view cart",x,re.I) and not re.search(r"gift|amazon|product|book store|study|help|how (can|do)|finding|intro|^purchase (from|of)",x,re.I)})[:5]
    if o["paybtn"] and not o["pay"]: o["pay"].append("Cart or pay button")
    o["form"]=any(len(re.findall(r'<(input|textarea|select)\b(?![^>]*type=["\']?(hidden|submit|search|button))',f,re.I))>=3 for f in re.findall(r"(?is)<form\b.*?</form>",B)) or bool(re.search(r"wpforms|gform_wrapper|hsforms|data-testid=.form|wixui-form|sqs-block-form|form-block",B,re.I))
    o["dates"]=len(re.findall(MON,T,re.I))+len(re.findall(r"\b\d{1,2}/\d{1,2}(/\d{2,4})?\b",T))
    o["portal"]=bool(re.search(r"(student|member|client)s?['’]?s?\s*(log ?in|portal)|/student-?(login|portal)",T+L,re.I)); o["price"]=bool(re.search(r"\$\s?\d{2,}",T)); o["chars"]=len(T)
    o["builder"]=next((n for n,p in(("Wix",r"wixstatic|parastorage"),("Squarespace",r"squarespace"),("WordPress",r"wp-content|wp-includes"),("GoDaddy",r"wsimg\.com|godaddy"),("Weebly / Square",r"weebly|editmysite"),("Shopify",r"cdn\.shopify"),("Webflow",r"webflow"),("Duda",r"dudaone|multiscreensite|cdn-website\.com"),("HighLevel",r"leadconnectorhq|msgsndr")) if re.search(p,B,re.I)),"Other")
    pay=[x for x in o["pay"] if x not in("Financing",)]
    o["way"]="1 class booking system" if o["book"] else "2 pays online, no booking system" if pay else "3 form or appointment request, no payment found" if o["ask"] or o["form"] else "4 call, email or visit only"
    o["school"]=len(re.findall(r"\b(class|course|train|student|program|certif|enroll|academy|school|lesson)",T,re.I)); return o
def one(f):
    try: r=json.load(open(f,encoding="utf-8"))
    except ValueError: return None
    if r["status"]!="read": r.pop("pages",None); return r
    return dict({k:v for k,v in r.items() if k!="pages"},urls=[u for u,_ in r["pages"]],**judge(r))
if __name__=="__main__":
    from multiprocessing import Pool
    with Pool(8) as p: R=[x for x in p.imap_unordered(one,glob.glob("raw/*.json"),chunksize=8) if x]
    json.dump(R,open("all.json","w",encoding="utf-8"),indent=0); print(len(R),C.Counter(r["status"] for r in R)); D=[r for r in R if r["status"]=="read"]
    json.dump(D,open("judged.json","w",encoding="utf-8"),indent=0); print(C.Counter(d["way"] for d in D)); print("thin",sum(d["chars"]<800 for d in D),"few school words",sum(d["school"]<8 for d in D))
    for k in("book","ask","pay","course"): print(k,C.Counter(x for d in D for x in d[k]).most_common(30))
    print(C.Counter(d["builder"] for d in D))
