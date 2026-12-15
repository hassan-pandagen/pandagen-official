// Draft translation, pending native review before external citation.
//
// Factual rule for this file: every figure, package price, payment split,
// support window and performance statement must match the English source
// exactly. The 90+ Lighthouse figure is a lab acceptance target checked before
// handover. It is never to be described as "garantiert" or as a guarantee of a
// score, a ranking or a revenue outcome.

import type { Dictionary } from "./types";
import { reviewQuote } from "@/data/reviews";

// Owner-confirmed hosting terms, 8 October 2026; shared by every German surface.
import { PHONE, SUPPORT_CALENDAR_DAYS } from "@/data/company-facts";
const HOSTING_POLICY = "Bei einem Wartungs- oder SEO-Paket ist das Hosting auf unserem Vercel-Konto enthalten, wenn Sie es wünschen. Ohne Paket läuft die Website auf einem Hosting-Konto in Ihrem Namen; Sie bezahlen den Anbieter direkt. Auf Wunsch oder zum Ende der Zusammenarbeit wird das Hosting auf ein Konto in Ihrem Namen übertragen.";

const de: Dictionary = {
  nav: {
    home: "Startseite",
    services: "Leistungen",
    pricing: "Preise",
    contact: "Kontakt",
    about: "Über uns",
    blog: "Blog",
  },
  common: {
    ctaPrimary: "Mit den Gründern sprechen",
    ctaCompact: "Nachricht senden",
    ctaSecondary: "Beispiel-Leistungsumfänge ansehen",
    faqHeading: "Häufige Fragen",
    languageLabel: "Sprache",
    englishSourceNote:
      "Die englischen Seiten bleiben die Referenzfassung dieser Website und enthalten sämtliche Inhalte, einschließlich des Blogs.",
    englishSourceLinkLabel: "Diese Seite auf Englisch ansehen",
    skipToContent: "Zum Hauptinhalt springen",
  },

  home: {
    meta: {
      // 14 Nov 2026: follows the English homepage lead (websites and business systems).
      title: "Websites und Business-Systeme | PandaCodeGen",
      description:
        "Websites und Business-Systeme direkt mit den Gründern: Portale, Buchungen, Zahlungen und Verwaltung. Individuelle Websites ab 1.500 $. Der Code gehört Ihnen.",
    },
    hero: {
      eyebrow: "Fester Umfang · Mit den Gründern · Kein Pflicht-Abo",
      title: "Websites und Business-Systeme, die",
      titleAccent: "manuelle Arbeit sparen.",
      lead:
        "Arbeiten Sie direkt mit Hassan und Imran an einer Website, einem Kundenportal oder einem verbundenen Arbeitsablauf, der zu Ihrem Unternehmen passt. Bündeln Sie Buchungen, Zahlungen und die tägliche Verwaltung, mit vereinbartem Umfang, klaren laufenden Kosten und individuellem Code, der Ihnen gehört. Individuelle und WordPress-Websites ab 1.500 $.",
    },
    heroActions: {
      system: "Das Schulungssystem ansehen",
      call: "15-Minuten-Gespräch buchen",
    },
    summary:
      "PandaCodeGen erstellt Websites und Business-Systeme: Kundenportale, Online-Buchung und Zahlungen sowie verbundene Verwaltungsabläufe. Außerdem erstellen wir WordPress-Websites, wenn sie zum Vorhaben passen, sowie individuelle Websites und Software. Die Gründer begleiten neue Projekte, Verbesserungen und Migrationen. Seiten, Funktionen, Zugänge, laufende Kosten und Übergabe werden vor Arbeitsbeginn vereinbart.",
    sections: [
      {
        title: "Ein Zeitplan für Ihr Projekt",
        body:
          "Für Starter planen wir 1 bis 2 Wochen, für Growth 2 bis 4 und für Scale 3 bis 6. Inhalte, Integrationen und Ihre Freigaben bestimmen die tatsächlichen Termine. Vor dem Start vereinbaren wir die Seiten, Funktionen und Prüfschritte. Hassan verantwortet die technische Umsetzung, Imran Positionierung und Kundenreise.",
        bullets: [
          "Schriftlicher Leistungsumfang und feste Ansprechpartner",
          "Prüfbare Zwischenstände vor dem Livegang",
          "Einführung in den Editor und schriftliche Dokumentation",
        ],
      },
      {
        title: "Eine dokumentierte Migration vor dem Livegang",
        body:
          "Kein Dienstleister kontrolliert Suchmaschinen-Rankings. Was vermeidbares Risiko senkt, ist ein dokumentierter Ablauf: vollständige URL-Inventur, ein Weiterleitungsplan, der jede alte Adresse auf ihre neue Seite führt, Übernahme von Schema-Markup und Metadaten, Neuerzeugung der Sitemap, konsistente Canonicals, ein stufenweiser DNS-Wechsel und Überwachung in der Search Console nach dem Livegang.",
        bullets: [
          "Ihre bisherige Website bleibt online, bis die neue verifiziert ist.",
          "Ein Rückfallweg wird vor dem Umschalten dokumentiert.",
          "Verantwortlichkeiten für Livegang, Messung und Rückfall sind schriftlich festgehalten, nicht stillschweigend vorausgesetzt.",
        ],
      },
      {
        title: "Performance-Ziel bei der Übergabe",
        body:
          "Jedes Projekt trägt einen Lighthouse-Zielwert von 90+ auf Mobilgeräten und Desktop, für die im schriftlichen Leistungsumfang benannten repräsentativen Seiten, geprüft über drei aufgezeichnete Durchläufe vor der Übergabe. Das ist ein im Labor gemessenes Abnahmeziel: keine Zusicherung eines Scores, eines Rankings, eines Umsatzes oder von Core Web Vitals aus Felddaten, nachdem Skripte Dritter ergänzt wurden.",
      },
      {
        title: "Eigentum und Kosten",
        body:
          "Sie erhalten das Code-Repository, die Umgebungen und die Zugänge. Eigentums- und Lizenzbedingungen stehen im Angebot, und bekannte Kosten Dritter werden vor der Freigabe dokumentiert, damit keine Abhängigkeit erst nach dem Livegang auffällt.",
      },
    ],
    faq: [
      {
        q: "Was kostet eine Migration von WordPress zu Next.js?",
        a: "Individuelle Websites beginnen bei 1.500 US-Dollar für bis zu 7 Seiten (Starter) und bei 3.500 US-Dollar für 8 bis 20 Seiten mit einem passenden Inhaltsmodell und Migrationsplan (Growth). Scale beginnt bei 5.000 US-Dollar für mehr als 20 Seiten, große Kataloge, Abonnements, individuelle Bestellabläufe oder mehrere Sprachen. Ein kleiner Shop fällt nicht automatisch unter Scale. Bei einer Migration bestimmen auch Inhalte, Datenübernahme und Integrationen den Aufwand. Wir vereinbaren den Leistungsumfang und den festen Preis vor dem Start.",
      },
      {
        q: "Verliere ich bei der Migration meine Rankings?",
        a: "Kein Dienstleister kontrolliert Suchmaschinen-Rankings, deshalb kann niemand seriös zusichern, dass sie erhalten bleiben. Vermeidbares Risiko senkt ein dokumentierter Ablauf: URL-Inventur, ein Weiterleitungsplan, der jede alte Adresse auf ihre neue Seite führt, Übernahme von Schema-Markup und Metadaten, Neuerzeugung der Sitemap, konsistente Canonicals, stufenweiser DNS-Wechsel und Überwachung nach dem Livegang.",
      },
      {
        q: "Arbeiten Sie mit Shopify-Shops?",
        a: "Ja. Wir bauen individuelle Shopify-Storefronts in Headless-Architektur: Ihre Kundschaft sieht ein schnelles, individuelles Frontend, während Sie Produkte und Bestellungen weiterhin in Shopify verwalten. Der Geschwindigkeitsgewinn hängt vom Shop ab, deshalb messen wir Ihren Ausgangswert vor dem Angebot.",
      },
      {
        q: "Warum nicht einfach schnelleres WordPress-Hosting oder ein Caching-Plugin?",
        a: "Das kann die richtige Lösung sein. Wenn ein Bild, ein Plugin oder das Hosting die Ursache ist, empfehlen wir zuerst eine gezielte Verbesserung. Ein Umzug lohnt sich, wenn wichtige Abläufe oder Integrationen an der bestehenden Plattform scheitern. Wir vergleichen beide Wege anhand Ihrer Website und der laufenden Kosten, bevor Sie entscheiden.",
      },
    ],

    continuity: {
      eyebrow: "Der Migrationsstandard",
      title: "Der Neubau ist neu.",
      titleAccent: "Die wichtigen Abläufe werden geprüft.",
      lead:
        "Vor dem Umschalten erfassen wir wichtige URLs, Formulare, Bestellabläufe und Messereignisse. Für jeden Bereich vereinbaren wir einen Test und eine verantwortliche Person. So prüfen Sie vor dem Livegang, ob die vereinbarten Abläufe funktionieren.",
      ledgerTitle: "Migrations-Kontinuitätsregister",
      ledgerNote: "Die Übergabesicht für Systeme, die während eines Neubaus nicht ausfallen dürfen.",
      badge: "Vor dem Livegang definiert",
      columns: {
        area: "Kontinuität",
        control: "Kontrollfläche",
        evidence: "Für Kunden lesbarer Nachweis",
      },
      rows: [
        {
          area: "Such-Kontinuität",
          control: "URLs, Canonicals und indexierbare Inhalte",
          evidence: "Inventur und Weiterleitungsspezifikation",
        },
        {
          area: "Umsatz-Kontinuität",
          control: "Formulare, Checkout-Pfade und Integrationen",
          evidence: "Ende-zu-Ende-Testprotokoll auf der Staging-Umgebung",
        },
        {
          area: "Mess-Kontinuität",
          control: "Analytics, Einwilligung und Conversion-Ereignisse",
          evidence: "Ausgangswerte und QA-Protokoll der Ereignisse",
        },
        {
          area: "Betriebs-Kontinuität",
          control: "DNS, Verantwortliche für den Livegang, Überwachung und Rückfall",
          evidence: "Launch-Runbook mit benannten Verantwortlichen",
        },
      ],
      caption:
        "Beispielhafte Übergabestruktur. Ihr angenommener Leistungsumfang legt die tatsächlichen Systeme, Prüfungen, Verantwortlichkeiten und Abnahmenachweise fest.",
    },

    build: {
      eyebrow: "Unsere Expertise",
      title: "Websites und Software für",
      titleAccent: "Ihre täglichen Aufgaben.",
      lead:
        "Drei Schwerpunkte, ein Ziel: Ihr Geschäft schneller, günstiger im Betrieb und schwerer zu übersehen zu machen. Wir inventarisieren Seiten, Inhalte, Analytics, Formulare und Integrationen, bevor die Bauarbeit beginnt, und prüfen die Umschaltung anschließend gegen schriftliche Abnahmekriterien.",
      pillars: [
        {
          title: "Migrationen und Neubauten",
          body:
            "Ist Ihre WordPress-, Wix-, Squarespace- oder Webflow-Website langsam, fragil oder teuer im Unterhalt? Wir überführen sie in individuellen Code, mit URL-Inventur, Weiterleitungsplan und Prüfung vor dem Umschalten.",
          bullets: [
            "Bei einem vollständigen Wechsel entfällt der bisherige WordPress-Betrieb",
            "Sicherheitsupdates für Next.js, Bibliotheken und angebundene Dienste werden weiter eingeplant",
            "Übernahme von Inhalten, Metadaten und Weiterleitungen inbegriffen",
          ],
        },
        {
          title: "Webanwendungen und Dashboards",
          body:
            "Für Verantwortliche, die mehr als eine Website brauchen: Kundenportale, interne Dashboards, KI-gestützte Werkzeuge und Oberflächen, die zuerst für mobile Geräte entworfen werden.",
          bullets: [
            "Läuft auf iPhone und Android",
            "KI-gestützte Abfrage Ihrer eigenen Daten",
            "Zahlungen, Abonnements und Administrationsoberflächen in Echtzeit",
          ],
        },
        {
          title: "Hochperformanter Handel",
          body:
            "Wir erstellen oder verbessern Ihren Shopify- oder WooCommerce-Shop. Wenn die Anforderungen es rechtfertigen, entwickeln wir eine individuelle Storefront mit dem passenden bestehenden Backend.",
          bullets: [
            "Schluss mit monatlichen Gebühren für überflüssige Apps",
            "Anbindung an den Shopify- oder WooCommerce-Bestand",
            "Kaufprozess, der auf Ihren Katalog zugeschnitten ist",
          ],
        },
      ],
      platformsLabel: "Häufige Ausgangsplattformen",
      platforms: [
        "WordPress",
        "Shopify",
        "WooCommerce",
        "Wix",
        "Squarespace",
        "Webflow",
        "GoHighLevel",
      ],
    },

    audience: {
      eyebrow: "Für wen wir arbeiten",
      title: "Beginnen Sie mit der Ausgangslage.",
      lead:
        "Das sind häufige Ausgangslagen. Wir untersuchen die passendste, bevor wir einen Neubau, eine Migration oder eine Integration empfehlen.",
      signalLabel: "Ausgangslage",
      approachLabel: "Unser Vorgehen",
      segments: [
        {
          signal: "Die Berichte aus bezahlten Kampagnen decken sich nicht mit den tatsächlichen Anfragen oder Verkäufen.",
          approach:
            "Wir prüfen Browser- und Serverereignisse, Einwilligung, Attributionsgrenzen und Plattformdiagnosen, bevor wir Änderungen am Tracking vorschlagen.",
        },
        {
          signal: "Kundinnen und Kunden springen irgendwo zwischen Produktsuche und abgeschlossenem Checkout ab.",
          approach:
            "Wir messen Seitenperformance und Checkout-Pfad, benennen die belegbaren Ursachen und kalkulieren nur die Änderungen, die die Belege rechtfertigen.",
        },
        {
          signal: "Die aktuelle Website-Plattform erzeugt messbare Performance- oder Wartungsgrenzen.",
          approach:
            "Wir kartieren URLs, Inhalte, Integrationen, DNS, Analytics, Rückfallbedarf und Plattformkosten, bevor wir Optimierung oder Migration empfehlen.",
        },
        {
          signal: "Abonnierte Werkzeuge überschneiden sich, erzeugen Handarbeit oder lassen sich als Gesamtpaket schwer bewerten.",
          approach:
            "Wir inventarisieren Abonnements und Ersatzkosten und empfehlen individuelle Software nur dort, wo der erwartete Nutzen Bau und Wartung rechtfertigt.",
        },
        {
          signal: "Wichtige Inhalte sind für Such- und Antwortsysteme schwer auffindbar, deutbar oder zuordenbar.",
          approach:
            "Wir prüfen Crawlbarkeit, Entitätsklarheit, strukturierte Daten, Antwortformatierung und Quellenqualität. Aufnahme und Zitierung entscheiden weiterhin Dritte.",
        },
        {
          signal: "Eine Agentur braucht Engineering-Kapazität mit klaren Rollen und nachvollziehbarer Kommunikation.",
          approach:
            "Wir halten Lieferrollen, Markenauftritt, Vertraulichkeit, Freigaben, Zeitannahmen und kommerzielle Bedingungen in der Partnervereinbarung fest.",
        },
      ],
    },

    process: {
      title: "Vom ersten Gespräch bis zum",
      titleAccent: "Livegang.",
      lead: "Vier prüfbare Phasen, in denen die wichtigen Entscheidungen vor dem Livegang festgehalten werden.",
      stepLabel: "Schritt",
      steps: [
        {
          number: "01",
          title: "Discovery",
          body:
            "Wir inventarisieren die bestehenden URLs, Inhalte, Formulare, Analytics, Integrationen und messbaren Ausgangswerte, bevor wir einen Migrationsumfang empfehlen.",
        },
        {
          number: "02",
          title: "Architektur",
          body:
            "Wir dokumentieren, was bleiben, umziehen, angebunden oder ersetzt werden soll, dazu Abhängigkeiten, Risiken, Abnahmekriterien und Betriebskosten.",
        },
        {
          number: "03",
          title: "Umsetzung",
          body:
            "Die neue Implementierung wird in prüfbaren Zwischenständen geliefert, damit Inhalte, Verhalten, Integrationen und Sonderfälle vor dem Umschalten validiert werden können.",
        },
        {
          number: "04",
          title: "Livegang",
          body:
            "Vor dem Umschalten prüfen wir Weiterleitungen, Formulare, Analytics, Barrierefreiheit, Metadaten, Überwachung und den Rückfallweg gegen die freigegebene Launch-Checkliste.",
        },
      ],
    },

    controls: {
      eyebrow: "Entscheidungskontrollen",
      title: "Die kaufmännischen Annahmen sichtbar machen.",
      lead:
        "Ein individueller Build ist nicht automatisch günstiger, schneller oder passender als eine gemanagte Plattform. Der nützliche Vergleich betrifft den dokumentierten Leistungsumfang, das Betriebsmodell, das Risiko und die Messmethode für genau diese Website.",
      items: [
        {
          number: "01",
          title: "Inventur vor Architektur",
          body:
            "URLs, Inhalte, CMS-Modelle, Formulare, Integrationen, Analytics, Anforderungen an Barrierefreiheit, Beteiligte und Umschaltbedingungen sichten, bevor ein Technologie-Stack gewählt wird.",
        },
        {
          number: "02",
          title: "Gesamtkosten vergleichen",
          body:
            "Aktuelle und geplante Kosten für Plattform, Apps, Hosting, Datenbank, E-Mail, Observability, Zahlungen, Support und Migration anhand datierter Anbieterpreise und Nutzungsannahmen dokumentieren.",
        },
        {
          number: "03",
          title: "Abnahme gegen schriftliche Belege",
          body:
            "Leistungen, Ausschlüsse, Testbedingungen, Eigentum, Lizenzen, Änderungssteuerung, Gewährleistung, Support, Rechtsbehelfe und Übergabe gehören ins Angebot.",
        },
      ],
    },

    founders: {
      eyebrow: "Das Team",
      title: "Von den Gründern gebaut,",
      titleAccent: "nicht ausgelagert.",
      lead:
        "Wenn Sie ein Gespräch buchen, antwortet Hassan. Er schreibt den Code. Imran verantwortet Marketing und Kundenreise. Ihr Vertragspartner ist unsere US-Gesellschaft; die Gründer arbeiten aus Karachi, Pakistan. Sie sprechen direkt mit den Personen, die Ihr Projekt betreuen.",
      people: [
        {
          name: "Hassan Jamal",
          role: "Mitgründer und leitender Ingenieur",
          bio:
            "Entwirft die Architekturen und schreibt den Code. Die Person aus dem Erstgespräch ist die Person, die das Projekt umsetzt.",
          tags: [
            "WordPress-Migrationen",
            "E-Commerce-Umsetzungen",
            "Performance-Optimierung",
            "Individuelle Plattformen",
          ],
        },
        {
          name: "Imran Raza Ladhani",
          role: "Mitgründer und Marketingleiter",
          bio:
            "Hat PandaCodeGen gemeinsam mit Hassan gegründet und verantwortet das Marketing: Positionierung, Website-Botschaften und Kundenreise. Seine Perspektive als Inhaber von Panda Patches fließt in die Arbeit ein.",
          tags: [
            "Positionierung",
            "Kundenreise",
            "E-Commerce",
            "Marketingstrategie",
          ],
        },
      ],
      note: "Die Code-Beiträge sind öffentlich und auf GitHub überprüfbar.",
    },

    antiAgency: {
      eyebrow: "Der Engineering-Standard",
      title: "Ein Team, das Verantwortung übernimmt.",
      lead:
        "Website, Backend, SEO und Tracking sollen zusammenarbeiten. Für die von uns umgesetzten oder betreuten Leistungen haben Sie ein Team als Ansprechpartner. Wir untersuchen Probleme, erklären die Ursache und koordinieren die Behebung mit beteiligten Anbietern. Laufende Betreuung wird im Wartungs- oder SEO-Paket vereinbart.",
      pillars: [
        {
          title: "Gründer statt Kundenbetreuung",
          body:
            "Sie arbeiten direkt mit dem Mitgründer und Ingenieur, der Ihre Website baut: eine feste Ansprechperson von der Discovery bis zum Livegang. Keine Ticket-Warteschlangen, keine Dienstleister, die mitten im Projekt verschwinden.",
        },
        {
          title: "Kein Outsourcing",
          body:
            "Wir lagern nicht aus. Jede Zeile Code stammt von unseren eigenen Ingenieuren, denselben Personen, mit denen Sie im Erstgespräch sprechen.",
        },
        {
          title: "Das geistige Eigentum liegt bei Ihnen",
          body:
            `Wir übergeben den vollständigen Quellcode. ${HOSTING_POLICY} Ein monatliches Paket ist nicht vorgeschrieben.`,
        },
      ],
      ctaTitle: "Bereit, mit Ingenieuren statt mit Kundenbetreuung zu arbeiten?",
      ctaBody: "Nennen Sie uns Ihre aktuelle Plattform, Ihr größtes Risiko und den angestrebten Zeitplan.",
    },

    proof: {
      eyebrow: "Belege statt Inszenierung",
      title: "Kundenstimmen mit einer Quelle,",
      titleAccent: "die Sie selbst öffnen können.",
      lead:
        "Keine Stockfotos, keine rotierenden Sterne, keine anonymen Ergebnisbehauptungen. Das sind kurze Auszüge aus öffentlichen Bewertungsseiten, verlinkt, damit Sie den vollständigen Zusammenhang selbst nachlesen können.",
      quoteLanguageNote:
        "Die Bewertungen stehen unübersetzt in ihrer Veröffentlichungssprache Englisch, damit sie dem publizierten Wortlaut entsprechen.",
      record: {
        label: "Kundenprojekt",
        value: "22 Tage",
        title: "Projekt MyCustomPatches, unabhängiger Kunde",
        body:
          "Jede Seite, jedes Produkt und jeder Blogbeitrag wurde in rund 22 Tagen auf einen individuellen Next.js-Build migriert, mit Crawl-Prüfung in der Search Console vor der DNS-Umstellung. Die Performance-Zahlen dieses Projekts sind zurückgezogen, bis sie abgeglichen sind. Die Hosting-Kosten sind endgültig zurückgezogen: es wurden keine Rechnungen aufbewahrt, es gibt also nichts abzugleichen.",
      },
      quotes: [
        {
          // Sourced from reviews.ts, not retyped. A verbatim quote is the one
          // string on the site that must never differ between surfaces, and it
          // stays in English on the translated pages because translating what
          // someone said turns a quotation into a paraphrase.
          quote: reviewQuote("mycustompatches"),
          source: "Verifizierte Clutch-Bewertung",
          detail: "März 2026",
          href: "https://clutch.co/profile/panda-code-gen#reviews",
        },
        {
          quote: reviewQuote("a-step-above-medical"),
          source: "Dillon Lynch, A Step Above Medical auf Clutch",
          detail: "25. Oktober 2026",
          href: "https://clutch.co/profile/panda-code-gen#reviews",
        },
        {
          quote: "They worked with me to make a website that I could afford.",
          source: "James Peace auf Trustpilot",
          detail: "März 2026",
          href: "https://www.trustpilot.com/review/pandacodegen.com",
        },
      ],
      clutchLabel: "Clutch-Bewertungen",
      trustpilotLabel: "Trustpilot-Bewertungen",
      affiliation: {
        label: "Eigentumsverhältnis, klar gekennzeichnet",
        title: "Panda Patches gehört Imran Raza Ladhani, Mitgründer von PandaCodeGen.",
        body:
          "Wir haben die Plattform gebaut. Das Projekt steht hier als Betriebserfahrung, nicht als Empfehlung eines unabhängigen Kunden.",
      },
    },

    closing: {
      title: "Sprechen wir über Ihre Migration.",
      body:
        "Beschreiben Sie Ihre aktuelle Plattform, das größte Risiko und den angestrebten Zeitplan. Annahmen und offene Fragen dokumentieren wir vor jeder Kalkulation, und wir sagen es Ihnen, wenn die Reparatur der bestehenden Website die bessere Antwort ist.",
    },
  },

  services: {
    meta: {
      title: "WordPress-Websites, Webentwicklung und Migration | PandaCodeGen",
      description:
        "WordPress-Websites, individuelle Websites und Onlineshops. Direkt mit den Gründern, mit schriftlichem Angebot und einer Live-Einführung in die Bearbeitung.",
    },
    hero: {
      eyebrow: "Was wir bauen",
      title: "Leistungen und",
      titleAccent: "Architektur.",
      lead:
        "Eine neue Website, eine Verbesserung oder eine Migration: Wir stimmen die passende Arbeit auf Ihr Unternehmen und Ihr Budget ab.",
    },
    summary:
      "PandaCodeGen erstellt WordPress-Websites, wenn sie zum Vorhaben passen, sowie individuelle Websites und Software. Die Gründer begleiten neue Projekte, Verbesserungen und Migrationen. Seiten, Funktionen, Zugänge, laufende Kosten und Übergabe werden vor Arbeitsbeginn vereinbart.",
    sections: [
      {
        title: "01 · WordPress-Websites und Migrationen",
        body:
          "Sie brauchen eine einfache WordPress-Website? Die bauen wir ebenfalls. Bei einer bestehenden Website prüfen wir, was sich verbessern lässt und wann eine Migration zu einer individuellen Lösung sinnvoll wäre. Sie entscheiden, nachdem wir die Möglichkeiten und Kosten erklärt haben.",
        bullets: [
          "Seiten, Formulare und Inhalte im Angebot festgelegt",
          "Hosting, Lizenzen und Updates mit klaren Zuständigkeiten",
          "Bei Migrationen: Inhalte, URLs und Weiterleitungen geplant",
          "Schriftliche Anleitung und Live-Demo der vereinbarten Bearbeitungsschritte",
        ],
      },
      {
        title: "02 · Webanwendungen und Dashboards",
        body:
          "Für Gründerinnen und Gründer, die mehr als eine Website brauchen. Wir bauen Kundenportale, interne Dashboards, KI-Werkzeuge und mobiltaugliche Anwendungen.",
        bullets: [
          "Läuft auf iPhone und Android",
          "KI-gestützte Abfrage Ihrer eigenen Daten",
          "Zahlungen und Abonnements",
          "Administrationsoberflächen in Echtzeit",
        ],
      },
      {
        title: "03 · Hochperformante Shops",
        body:
          "Wir prüfen Katalog, Checkout und Bestellabläufe und vergleichen gezielte Verbesserungen mit einer individuellen Storefront. Ihr Shopify- oder WooCommerce-Backend kann erhalten bleiben, wenn es zum Projekt passt.",
        bullets: [
          "Schluss mit monatlichen Gebühren für überflüssige Apps",
          "Individuelle Upsell-Logik",
          "Anbindung an den Shopify- oder WooCommerce-Bestand",
          "Kaufprozess, der auf Ihren Katalog zugeschnitten ist",
        ],
      },
      {
        title: "Festpreis für den schriftlichen Leistungsumfang",
        body:
          "Drei Stufen, keine Abrechnung nach Stunden: Starter ab 1.500 $, Growth ab 3.500 $ und Scale ab 5.000 $. Alles Größere wird nach einem Gespräch kalkuliert. Eine übliche Zahlungsoption sind 30 % zum Projektstart und 70 % zum Liefermeilenstein, der in den angenommenen Projektbedingungen definiert ist; ein anderer Zahlungsplan kann schriftlich vereinbart werden.",
      },
      {
        title: "Wie die Performance geprüft wird",
        body:
          "Die angenommenen Projektbedingungen benennen die repräsentativen Seiten und die reproduzierbaren Testbedingungen für Mobilgeräte und Desktop. Jeder der drei aufgezeichneten Lighthouse-Durchläufe vor der Übergabe muss je vereinbarter Seite und Profil 90 oder mehr erreichen. Das ist ein Laborabnahmeziel und keine Zusicherung von Core Web Vitals aus Felddaten, von Rankings oder von Umsatz.",
      },
    ],
    faq: [
      {
        q: "Von welchen Plattformen migrieren Sie?",
        a: "WordPress, WooCommerce, Wix, Squarespace, Webflow, GoHighLevel und Shopify sowie bestehende Individualentwicklungen. Der Umfang richtet sich nach URL- und Inhaltsvolumen, Content-Modell, Integrationen und Umschaltrisiko, nicht nach der Seitenzahl allein.",
      },
      {
        q: "Kann ich mein CRM oder mein Commerce-Backend behalten?",
        a: "Ja, das ist ein häufiger Fall. In einer Headless-Architektur wird die Storefront-Schicht durch individuellen Code ersetzt, während Ihr bestehendes Backend Produkte, Bestellungen und Zahlungen weiterführt.",
      },
      {
        q: "Was passiert vor einem Angebot?",
        a: "Wir sichten die aktuelle Plattform und die URLs, das Hauptziel, den Umfang von Inhalten und Traffic, die notwendigen Integrationen, den Zeitplan, den Budgetrahmen und bekannte Einschränkungen. Annahmen und offene Fragen werden vor jeder Kalkulation dokumentiert.",
      },
    ],
  },

  pricing: {
    meta: {
      title: "Preise und Leistungsumfang für Websites | PandaCodeGen",
      description:
        "WordPress- und individuelle Websites ab 1.500 $. Reparaturen und Verbesserungen nach Umfang. Preis und Leistungen werden vor Arbeitsbeginn schriftlich vereinbart.",
    },
    hero: {
      eyebrow: "Vertragliche Klarheit",
      title: "Eine Website für Ihr Unternehmen.",
      titleAccent: "Ein klarer Preis im schriftlichen Angebot.",
      lead:
        "Wählen Sie das nächstgelegene Startpaket und ergänzen oder streichen Sie Seiten und Funktionen in einem schriftlichen Angebot. Eine übliche Zahlungsstruktur sind 30 % zum Projektstart und 70 % zum Liefermeilenstein, der in den angenommenen Projektbedingungen definiert ist; für ein bestimmtes Projekt kann ein anderer schriftlicher Zahlungsplan vereinbart werden.",
    },
    summary:
      "Individuelle Websites und Onlineshops von PandaCodeGen beginnen bei 1.500 $ (Starter), 3.500 $ (Growth) und ab 5.000 $ (Scale). Für WordPress-Websites gelten dieselben Einstiegspreise. Reparaturen und gezielte Verbesserungen werden nach ihrem jeweiligen Umfang angeboten. Alles Größere wird nach einem Gespräch kalkuliert. Der Preis steht fest, sobald der schriftliche Umfang vereinbart ist. Änderungen des Umfangs und Preises benötigen vorab Ihre schriftliche Freigabe. Es gibt keine Mindestprojektgröße. Eine übliche Zahlungsstruktur ist 30 % zum Start und 70 % beim Liefermeilenstein; die angenommenen Bedingungen legen den Zahlungsplan fest. Code, Designdateien und Konten gehören am Ende Ihnen. Monatliche Leistungen wie KI-SEO oder laufender Support sind optional und werden separat kalkuliert. Der Preis hängt von der Menge an Inhalten, den Integrationen und dem ab, was ohne Bruch übernommen werden muss, nicht von der Seitenzahl allein. Ihr schriftliches Angebot nennt den genauen Betrag.",
    tiersHeading: "Beispielhafte Startpakete",
    currencyNote:
      "Alle Beträge in US-Dollar (USD). Währung, Steuern und Fälligkeiten werden in den angenommenen Projektbedingungen festgehalten.",
    tiers: [
      {
        name: "Starter",
        price: "Ab 1.500 $",
        priceNote: "Startpaket · exakter Umfang im Angebot",
        fit: "Websites kleiner Unternehmen, bis zu 7 Seiten.",
        features: [
          "Bis zu 7 individuelle Seiten, mit den im Umfang aufgeführten Templates und Inhaltsverantwortlichkeiten",
          "Ein Redaktionswerkzeug für Ihre Texte, Bilder und Geschäftsangaben, für Ihre Seiten eingerichtet, dokumentiert und mit Einweisung",
          "Next.js-Deployment mit dokumentiertem Repository, dokumentierten Umgebungen und Übergabeverantwortlichkeiten",
          "Lighthouse-Zielwert 90+ auf Mobilgeräten und Desktop für die vereinbarten repräsentativen Seiten",
          "Drei aufgezeichnete Durchläufe vor der Übergabe je vereinbarter Seite und Profil; jeder Durchlauf muss das Ziel erreichen",
          "Mobile-First umgesetzt: zuerst für kleine Bildschirme entworfen, dann nach oben skaliert",
          "Hosting- und Drittanbieteroptionen vor der Freigabe dokumentiert",
          `${SUPPORT_CALENDAR_DAYS.starter} Kalendertage kostenloser Support ab dem Livegang; der Umfang steht im Angebot`,
        ],
      },
      {
        name: "Growth",
        price: "Ab 3.500 $",
        priceNote: "Startpaket · exakter Umfang im Angebot",
        fit: "8 bis 20 Seiten, CMS, vollständige Migration.",
        features: [
          "Individuelle Website mit 8 bis 20 Seiten: Leistungsseiten, Fallstudien und Ressourcen",
          "Sanity-CMS-Integration: Ihr Team pflegt Inhalte, ohne Code anzufassen",
          "Blog-Migration mit URL-Inventur, Weiterleitungskarte, Erhalt der Metadaten und Überwachung nach dem Livegang",
          "Lighthouse-Zielwert 90+ auf Mobilgeräten und Desktop, mit drei bestandenen Durchläufen je vereinbarter Seite und Profil",
          "Hosting- und Drittanbieterkosten vor der Freigabe aufgeführt",
          `${SUPPORT_CALENDAR_DAYS.upgraded} Kalendertage kostenloser Support ab dem Livegang; der Umfang steht im Angebot`,
        ],
      },
      {
        name: "Scale",
        price: "Ab 5.000 $",
        priceNote: "Startpaket · exakter Umfang im Angebot",
        fit: "Mehr als 20 Seiten, ein großer Katalog, Abonnements oder eine individuelle Checkout-Logik, oder mehr als eine Sprache.",
        features: [
          "Headless-Commerce: Shopify- oder WooCommerce-Backend, Next.js-Frontend",
          "Umfang von mehr als 20 Seiten oder Templates für Produkte, Kollektionen, Inhalte und Landingpages",
          "Geprüfte Integrationen wie Klaviyo, HubSpot, Salesforce, Stripe-Abonnements oder eine andere dokumentierte API",
          "Lighthouse-Zielwert 90+ auf Mobilgeräten und Desktop, mit drei bestandenen Durchläufen je vereinbarter Seite und Profil",
          "Sanity CMS und ein Content-Modell, das für Ihre Redaktion entworfen wird, statt generischer Templates",
          `${SUPPORT_CALENDAR_DAYS.upgraded} Kalendertage kostenloser Support ab dem Livegang; der Umfang steht im Angebot`,
        ],
      },
    ],
    termsHeading: "Flexible Ausgangspunkte",
    terms: [
      {
        number: "01",
        title: "Umfang und Ergänzungen",
        body:
          "Der Preis steht fest, sobald der schriftliche Umfang vereinbart ist. Zusätzliche Arbeiten werden separat angeboten und beginnen erst nach Ihrer schriftlichen Freigabe des geänderten Umfangs und Preises. Leistungen, Integrationen, Inhaltsverantwortlichkeiten und Ausschlüsse werden ausdrücklich aufgeführt.",
      },
      {
        number: "02",
        title: "Schutz des schriftlichen Umfangs",
        body:
          "Wenn dieser Schutz in den angenommenen Projektbedingungen enthalten ist, erstattet PandaCodeGen 100 % der unter diesem Umfang gezahlten Honorare, sofern die zugesagten Leistungen nicht erbracht werden. Die schriftlichen Bedingungen definieren den auslösenden Fall und das Nachbesserungsverfahren; es handelt sich nicht um eine Erstattung bei Meinungsänderung.",
      },
      {
        number: "03",
        title: "Performance-Ziel 90+ bei der Übergabe",
        body:
          "Die angenommenen Projektbedingungen benennen die repräsentativen Seiten und die Testbedingungen für Mobilgeräte und Desktop. Jeder der drei aufgezeichneten Durchläufe je vereinbarter Seite und Profil muss vor der Übergabe 90+ erreichen. Das ist ein im Labor gemessenes Abnahmeziel und keine Zusicherung eines Scores, eines Rankings oder eines Umsatzes.",
      },
      {
        number: "04",
        title: "Support nach dem Livegang",
        body:
          `Starter enthält ${SUPPORT_CALENDAR_DAYS.starter} Kalendertage kostenlosen Support ab dem Livegang, Growth, Scale und höher eingestufte Projekte ${SUPPORT_CALENDAR_DAYS.upgraded}. Übergabe und Ihre Abnahme erfolgen vor dem Livegang. Während dieser Zeit helfen wir bei der Nutzung und beheben Fehler in unserer Arbeit. Fehler und fehlende Teile des vereinbarten Umfangs beheben wir auch danach ohne Zusatzkosten. Bei kleinen, unkomplizierten Wünschen helfen wir, wenn es praktisch möglich ist. Neue Seiten, Funktionen, Integrationen und größere Änderungen werden vorab separat angeboten. Laufende Wartung ist optional.`,
      },
      {
        number: "05",
        title: "Zahlung, Änderungen und Eigentum",
        body:
          "Eine übliche Zahlungsoption sind 30 % zum Projektstart und 70 % zum definierten Liefermeilenstein; die Parteien können schriftlich etwas anderes vereinbaren. Währung, Steuern, Korrekturschleifen, separat bepreiste Ergänzungen, Eigentumsübertragung, Lizenzen, Konten und Drittanbieterkosten werden vor der Umsetzung festgehalten.",
      },
      {
        number: "06",
        title: "Livegang und Rückfall",
        body:
          "Verantwortlichkeiten für Weiterleitungen, Analytics, Formulare, DNS, Überwachung, Rückfall und die Nachbetrachtung nach dem Livegang sind Teil des Umschaltplans.",
      },
      {
        number: "07",
        title: "Wem diese Konten gehören",
        body:
          "Ihr Content-System, Ihre Datenbank und Ihr Dienst für Transaktions-E-Mails werden von Anfang an auf Ihren eigenen Konten eingerichtet und nicht erst später übertragen. Wir behalten dort einen Administratorzugang, damit laufende Aufgaben erledigt werden können, ohne Sie zu blockieren. Ohne Wartungs- oder SEO-Paket liegt das Hosting auf einem Konto in Ihrem Namen, das Sie direkt beim Anbieter bezahlen. Mit einem Paket können Sie auf Wunsch unser Vercel-Konto nutzen. Diese Vereinbarung steht im Angebot.",
      },
      {
        number: "08",
        title: "Wenn wir die Website weiter betreuen sollen",
        body:
          `Kein monatliches Paket ist verpflichtend, und die Website gehört in beiden Fällen Ihnen. Die optionale monatliche Betreuung umfasst Wartung, kleinere Änderungen, Fehlerbehebungen sowie die vereinbarte SEO- und Content-Arbeit. ${HOSTING_POLICY}`,
      },
    ],
    sections: [
      {
        title: "So entsteht das schriftliche Angebot",
        body:
          "Zuerst inventarisieren wir Seiten, Inhalte, Integrationen, Rahmenbedingungen, Beteiligte und Abnahmetests. Die schriftliche Projektzusammenfassung hält anschließend fest, was enthalten, ausgeschlossen und angenommen ist. Korrekturschleifen werden vor Arbeitsbeginn festgelegt, und wesentliche Anfragen außerhalb des Umfangs erhalten eine separate schriftliche Schätzung und benötigen eine Freigabe.",
      },
      {
        title: "Vergleichen Sie den Umfang, nicht nur den Schlagzeilenpreis",
        body:
          "Ein grob gehaltenes Angebot kann wichtige Annahmen offenlassen. Ein geprüfter Projektumfang benennt Abnahme-, Eigentums-, Kosten- und Änderungsregeln.",
        bullets: [
          "Umfang: URLs, Inhalte, Integrationen und Ausschlüsse aufgeführt",
          "Performance: Lighthouse-Ziel 90+, Seiten, Profil und Prüfung über drei Durchläufe schriftlich im Umfang",
          "Migration: Inventur, Weiterleitungskarte, QA und Rückfallplan",
          "Eigentum: Eigentums- und Lizenzbedingungen im Angebot benannt",
          "Laufende Kosten: bekannte Drittanbieterkosten vor der Freigabe dokumentiert",
          "Änderungen: Arbeiten außerhalb des Umfangs erfordern ein separates schriftliches Angebot",
        ],
      },
    ],
    faq: [
      {
        q: "Mit welchem Paket sollte ich starten?",
        a: "Starter beginnt bei 1.500 $ für eine Website mit bis zu 7 Seiten, Growth bei 3.500 $ für 8 bis 20 Seiten, und Scale ab 5.000 $ für mehr als 20 Seiten, einen großen Katalog, Abonnements oder eine individuelle Checkout-Logik, oder mehr als eine Sprache. Ein kleiner Shop ist nicht automatisch Scale: ein einfacher Katalog mit wenigen Produkten beginnt bei Starter. Alles Größere wird nach einem Gespräch kalkuliert. Wählen Sie die nächstgelegene Basis; zusätzliche Seiten oder Funktionen werden vor Arbeitsbeginn im schriftlichen Umfang besprochen und bepreist. Wenn nichts davon zu Ihrem Vorhaben passt, rufen Sie +1 (302) 773-8982 an oder schreiben Sie an info@pandacodegen.com, und wir kalkulieren es.",
      },
      {
        q: "Brauche ich für jedes Projekt einen langen Vertrag?",
        a: "Nein. Ein unkompliziertes Projekt kann über ein klares schriftliches Angebot oder eine Auftragszusammenfassung laufen, die per E-Mail oder Chat angenommen wird. Regulierte, sensible oder komplexe Arbeiten benötigen unter Umständen eine unterzeichnete Leistungsbeschreibung. In jedem Fall sind die angenommenen schriftlichen Projektbedingungen maßgeblich.",
      },
      {
        q: "Wie funktionieren die Zahlungsmeilensteine?",
        a: "Eine übliche Option sind 30 % zum Projektstart und 70 % zum Liefermeilenstein, der in den angenommenen Projektbedingungen definiert ist; die Parteien können auch einen anderen schriftlichen Zahlungsplan vereinbaren. Die angenommenen Bedingungen halten zudem Währung, Steuern, Fälligkeiten, Freigabepunkte sowie Pausen- oder Kündigungsregelungen fest.",
      },
      {
        q: "Was, wenn mein Projekt größer ist als Scale?",
        a: "Alles, was größer ist als Scale, wird nach einem Gespräch kalkuliert. Größere, mehrregionale, E-Commerce-, Anwendungs- und integrationsintensive Vorhaben werden nach einer Discovery-Phase separat kalkuliert. Das Angebot listet Team, Leistungen, Abhängigkeiten, Ausschlüsse und Zeitplan der Zusammenarbeit auf.",
      },
      {
        q: "Wie wird das Performance-Ziel von 90+ geprüft?",
        a: "Die angenommenen Projektbedingungen benennen die repräsentativen Seiten und die reproduzierbaren Lighthouse-Bedingungen für Mobilgeräte und Desktop. Jeder der drei aufgezeichneten Durchläufe vor der Übergabe muss je vereinbarter Seite und Profil 90 oder mehr erreichen. Das ist ein Laborabnahmeziel, keine Zusicherung von Core Web Vitals aus Felddaten, von Rankings, von Umsatz oder von unveränderten Ergebnissen nach Änderungen durch Dritte oder durch den Kunden.",
      },
      {
        q: "Wann greift die Erstattung von 100 %?",
        a: "Wenn dieser Schutz in den angenommenen Projektbedingungen enthalten ist, greift er, sofern PandaCodeGen die unter diesem schriftlichen Umfang zugesagten Leistungen nicht erbringt. Die Bedingungen definieren den auslösenden Fall, die Prüfung und ein etwaiges Nachbesserungsverfahren. Er greift nicht allein deshalb, weil sich Präferenzen ändern oder Arbeiten außerhalb des vereinbarten Umfangs gewünscht werden.",
      },
    ],
  },

  contact: {
    meta: {
      title: "Mit den Gründern sprechen | PandaCodeGen",
      description:
        "Sagen Sie uns, was Sie bauen oder verbessern möchten. Ein Gründer antwortet Ihnen direkt per E-Mail.",
    },
    hero: {
      eyebrow: "Kontaktaufnahme",
      title: "Sprechen Sie direkt",
      titleAccent: "mit den Gründern.",
      lead:
        "Sagen Sie uns, was Sie bauen oder verbessern möchten: eine erste Website, einen Relaunch, einen Onlineshop, eine Software für Ihre Abläufe, oder einfach eine Frage. Wenn Sie bereits eine Website haben, helfen uns Adresse und Plattform, nötig sind sie nicht.",
    },
    summary:
      "Name und E-Mail genügen für den Anfang. Alles andere ist optional und kann später kommen.",
    checklistHeading: "Hilfreich, wenn Sie es schon wissen, nichts davon ist Pflicht",
    checklist: [
      "Was Sie bauen oder verbessern möchten, in ein bis zwei Sätzen",
      "Falls Sie bereits eine Website haben: ihre Adresse und die genutzte Plattform (WordPress, Webflow, Wix, Squarespace, Shopify, WooCommerce, GoHighLevel oder Eigenentwicklung)",
      "Ihr Hauptziel: eine erste Website, ein Onlineshop, ein Relaunch, eine Software für Ihre Abläufe, Performance, oder ein Umzug ohne Verlust Ihrer Sichtbarkeit",
      "Unverzichtbare Integrationen, falls vorhanden: CRM, E-Mail-Versand, Zahlung, Analyse, ERP",
      "Zeitrahmen und Budgetrahmen, soweit bekannt",
      "Bekannte Einschränkungen: Compliance, Sprachen, Beteiligte, Vertragsverlängerungen",
    ],
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    addressLabel: "Anschrift",
    formNote:
      "Das ausführliche Formular ist auf Englisch. Sie können uns auch direkt auf Deutsch an die oben genannte Adresse schreiben: wir lesen und beantworten Nachrichten auf Deutsch mit Hilfe von Übersetzungswerkzeugen. Gespräche und Projektunterlagen laufen auf Englisch.",
    formLinkLabel: "Anfrageformular öffnen (auf Englisch)",
    sections: [
      {
        title: "Was als Nächstes passiert",
        body:
          "Wir sichten die aktuelle Plattform, den URL-Bestand, das Content-Modell, die Integrationen, das Traffic-Profil, das Geschäftsziel, den Zeitplan und den Budgetrahmen. Annahmen, offene Fragen, Abhängigkeiten, Ausschlüsse, Abnahmekriterien und Drittanbieterkosten werden vor der Umsetzung dokumentiert.",
      },
      {
        title: "Was wir nicht tun",
        body:
          "Wir sagen keine Suchmaschinen-Rankings zu, und wir empfehlen keinen Neubau, wenn die Belege dafür sprechen, die bestehende Website zu reparieren. Sie werden nicht an eine Kundenbetreuung übergeben: Hassan leitet die Entwicklung, Imran das Marketing, und beide Gründer bleiben am Projekt beteiligt.",
      },
    ],
    faq: [
      {
        q: "In welchen Sprachen arbeiten Sie?",
        a: "Die Gründer arbeiten auf Englisch. Schriftliche Nachrichten auf Deutsch sind willkommen und werden auf Deutsch beantwortet, mit Hilfe von Übersetzungswerkzeugen. Gespräche finden auf Englisch statt. Die angenommenen Projektbedingungen werden auf Englisch verfasst und sind die maßgebliche Fassung.",
      },
      {
        q: "Wie schnell kommt eine Antwort?",
        a: "Wir antworten per E-Mail mit Rückfragen zum Umfang oder einem Terminvorschlag. Es wird keine automatische Diagnose verschickt: Die erste Antwort entsteht, nachdem die übermittelten Angaben gelesen wurden.",
      },
    ],
  },

  about: {
    meta: {
      title: "Über PandaCodeGen | Wie wir Projekte zuschneiden und liefern",
      description:
        "Lernen Sie die Gründer von PandaCodeGen kennen. Seit Februar 2026 planen wir neue Websites, Relaunches und Migrationen mit schriftlichen Abnahmekriterien.",
    },
    hero: {
      eyebrow: "Die Anti-Agentur · Gegründet im Februar 2026 · Von den Mitgründern geführt",
      title: "Entscheiden, was gebaut wird,",
      titleAccent: "bevor Produktionscode entsteht.",
      lead:
        "PandaCodeGen gestaltet und entwickelt individuelle Business-Websites, Onlineshops und Software. Manche Kunden starten bei null, manche ersetzen eine Website, die zu klein geworden ist, manche ziehen eine bestehende um, bei der URLs, Inhalte, Integrationen und Messung zählen. Jeder Weg beginnt mit Belegen und einem schriftlichen Leistungsumfang.",
    },
    summary:
      "PandaCodeGen ist ein im Februar 2026 gegründetes Webentwicklungsstudio mit Sitz in Stafford, Texas. Das Unternehmen wird von seinen beiden Mitgründern geführt: Hassan Jamal, Mitgründer und leitender Ingenieur, sowie Imran Raza Ladhani, Mitgründer und Marketingleiter. Die Gründer bleiben vom ersten Gespräch bis zur Lieferung beteiligt.",
    sections: [
      {
        title: "Migrationskontinuität",
        body:
          "Der Leistungsumfang benennt die bestehenden URLs, Inhalte, Integrationen, Weiterleitungen, Analytics, Verantwortlichkeiten beim Umschalten und die Bedingungen für einen Rückfall.",
      },
      {
        title: "Schriftliche Abnahme",
        body:
          "Leistungen, Ausschlüsse, Testseiten, Browserunterstützung, Performance-Methodik, Eigentum, Gewährleistung und Rechtsbehelfe gehören in die angenommenen Projektbedingungen.",
      },
      {
        title: "Dokumentierter Zugang und dokumentierte Übergabe",
        body:
          "Repository, Hosting, Domains, Konten, Lizenzen und der Zeitpunkt der Übergabe werden dokumentiert, damit Kontrolle weder stillschweigend vorausgesetzt noch bis zum Livegang aufgeschoben wird.",
      },
      {
        title: "Unser Vorgehen",
        body: "Vier Schritte, in dieser Reihenfolge.",
        bullets: [
          "Die aktuelle Plattform, den URL-Bestand, das Content-Modell, die Integrationen, das Traffic-Profil, das Geschäftsziel, den Zeitplan und den Budgetrahmen sichten.",
          "Annahmen, offene Fragen, Abhängigkeiten, Ausschlüsse, Abnahmekriterien und Drittanbieterkosten vor der Umsetzung dokumentieren.",
          "Repräsentative Templates bauen und testen, danach Weiterleitungen, Formulare, Analytics, Barrierefreiheit und Verantwortlichkeiten beim Livegang prüfen.",
          "Anhand einer schriftlichen Checkliste umschalten, einen Rückfallweg vorhalten und die in den angenommenen Projektbedingungen definierten Belege sowie die Übergabe abschließen.",
        ],
      },
    ],
    faq: [
      {
        q: "Wer führt die Arbeit tatsächlich aus?",
        a: "Die beiden Mitgründer. Hassan Jamal ist Mitgründer und leitender Ingenieur; Imran Raza Ladhani ist Mitgründer und Marketingleiter. Nach der Beauftragung erfolgt keine Übergabe an eine Kundenbetreuung.",
      },
      {
        q: "Empfehlen Sie immer einen Neubau?",
        a: "Nein. Wenn die Belege dafür sprechen, die bestehende Website zu reparieren, sagen wir das, statt einen Neubau zu verkaufen.",
      },
      {
        q: "Wo hat das Unternehmen seinen Sitz?",
        a: "PandaCodeGen wurde im Februar 2026 gegründet; die Anschrift lautet 12250 S Kirkwood Rd, Apt 1128, Stafford, TX 77477, USA.",
      },
    ],
  },

  leadForm: {
    eyebrow: "Hier starten",
    heading: "Haben Sie ein Projekt oder eine Frage?",
    intro:
      "Wir sind da, um zu helfen. Nennen Sie uns Ihre Website oder alles, worüber Sie dazu sprechen möchten, und ein Gründer antwortet Ihnen. Jede Nachricht bekommt eine Antwort, ob daraus ein Angebot wird oder nicht.",
    nameLabel: "Name",
    emailLabel: "E-Mail",
    urlLabel: "Ihre Website",
    urlHint: "optional",
    detailsLabel: "Worum geht es Ihnen",
    detailsPlaceholder:
      "Eine neue Website, ein Online-Shop, ein Relaunch oder eine Frage, die Sie beantwortet haben möchten. Ein Satz genügt.",
    submit: "Absenden",
    submitting: "Wird gesendet…",
    successHeading: "Vielen Dank, Ihre Nachricht ist angekommen.",
    successBody: "Sie hören von info@pandacodegen.com, in der Regel innerhalb eines Werktags.",
    directHeading: "Lieber direkt sprechen?",
    directBody:
      "Schreiben Sie uns oder buchen Sie einen Termin. Beides erreicht die Gründer direkt, nicht ein Vertriebsteam.",
    bookLabel: "15-Minuten-Gespräch buchen",
    errorRateLimited:
      "Zu viele Anfragen. Bitte versuchen Sie es in Kürze erneut.",
    errorFallback: `Wir konnten Ihre Anfrage nicht senden. Bitte schreiben Sie an info@pandacodegen.com oder rufen Sie ${PHONE.display} an.`,
    honeypotLabel: "Dieses Feld bitte leer lassen",
    replyNote:
      "Schreiben Sie uns auf Deutsch: wir beantworten schriftliche Nachrichten auf Deutsch, mit Hilfe von Übersetzungswerkzeugen. Gespräche und Vertragsunterlagen sind auf Englisch.",
  },
};

export default de;
