# Do class registration tools let AI crawlers in? (23 Dec 2026)

Used on /blog/class-registration-software-vs-custom-booking-system.

- Sample: the eight tools compared on that page. One plain curl request to each vendor's own robots.txt.
- 7 of 8 returned a readable file (CPR Enroll, JoinCPR, ClassByte, CourseStorm, Regpack, Bookwhen, Acuity Scheduling). None of the seven blocks GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot or PerplexityBot. Three name AI crawlers and allow them (CPR Enroll, JoinCPR, Regpack).
- The eighth answered our request with a 403, so it is not counted either way.
- Limits: this is the vendor's own site. A school's booking page can sit on another address, and a firewall can block a bot that robots.txt allows.
- Repeat: `curl -sL https://<vendor site>/robots.txt` for each vendor.
