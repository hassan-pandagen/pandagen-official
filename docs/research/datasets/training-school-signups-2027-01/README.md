# How US training schools take sign-ups and payments (1 January 2027)

Used on /blog/how-training-schools-take-signups-and-payments.

- Sample: 157 Google Maps and local searches, such as "CNA training school Charlotte NC", across 35 kinds of school. We kept 424 websites whose name or Google category says they teach, with addresses in at least 38 states. Not a random sample.
- Method: a script found each website, followed robots.txt and read up to nine pages of it. `signals.py` lists every booking tool, payment service, cart, pay button and form it looked for. Every school with no payment found was then opened in a real browser, along with the schools counted as paying only because of a bare cart link. The doubtful ones were settled by opening their enroll, book and pay pages. The list in `signals.py` missed a few systems, such as Zoho Bookings and a driving school portal, so we corrected those schools after seeing the pages. We didn't contact any school.
- Result: 98 have a booking or scheduling system, 129 have a cart, payment link or pay button and no booking system, 158 have a form or appointment request and no way to pay that we could find, and 39 give only a phone number, email or address. So 197 of 424 (46%) had no online payment that we could find. The other 227 (54%) had a way to pay or book online, although some of those only sell a book or reserve a tour.
- Counted generously: one pay button or cart anywhere we looked counts as online payment, even if it only sells a book or a supply kit. A scheduling tool counts even if it books tours or salon services.
- Left out: colleges and universities, yoga studios, dealers, associations, schools whose website we couldn't find or read, and A Step Above Medical, which is a PandaCodeGen client.
- Limits: a payment page that opens only after a form is sent, or behind a login, would be missed. A few websites didn't open properly in the browser, so for those we rely on the script's reading. It's one row per website, so a school with two websites counts twice. We didn't ask about sales, and nothing here shows what a form costs a school.

`schools.csv` and `dataset.json` hold the same rows. School names, websites and places are removed. CC BY 4.0: use it with a credit to PandaCodeGen.
