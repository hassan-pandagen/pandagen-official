import type { DetailPage } from "./config";
import type { TranslatedLocale } from "./dictionaries";

type Detail = {
  title: string;
  description: string;
  sections: { heading: string; body: string; checks?: string[] }[];
  related: DetailPage;
  source?: { href: string; label: string };
};

export const details: Record<TranslatedLocale, Record<DetailPage, Detail>> = {
  fr: {
    registration: {
      title: "Quel logiciel d’inscription choisir pour un centre de formation ?",
      description: "Comparez huit solutions d’inscription et un système sur mesure en suivant une réservation, du paiement à la remise du certificat.",
      sections: [
        {
          heading: "Faites la démonstration avec une vraie journée de cours",
          body: "Prenez une session presque complète. Une entreprise veut inscrire trois personnes avec un seul règlement. L’une d’elles change de date. Demandez à l’éditeur de vous montrer la nouvelle liste de présence, le nombre de places disponibles et le reçu que reçoit l’employeur. Notez chaque étape qui vous oblige à rouvrir un tableur.",
          checks: [
            "Qui récupère la place si le paiement échoue ?",
            "Chaque participant reçoit-il son propre rappel après un changement de date ?",
            "Un formateur peut-il valider les présences avant l’envoi des attestations ?",
            "Pouvez-vous exporter inscriptions, paiements, présences et certificats en quittant le service ?",
          ],
        },
        {
          heading: "Huit outils à comparer selon votre activité",
          body: "Pour des cours collectifs simples, commencez par Bookwhen ou Acuity Scheduling. Pour la formation continue, examinez CourseStorm. Si les familles paient en plusieurs fois, vérifiez les échéanciers de Regpack.",
          checks: [
            "Pour le secourisme aux États-Unis, Enrollware propose des cartes électroniques AHA, Croix-Rouge américaine et HSI.",
            "ClassByte propose un portail pour les entreprises qui inscrivent des groupes.",
            "CPR Enroll et JoinCPR permettent de suivre les cartes. Vérifiez auprès de l’organisme certificateur qui les délivre.",
          ],
        },
        {
          heading: "Calculez le coût d’une année complète",
          body: "Additionnez l’abonnement, les frais par inscription, les commissions de paiement et le temps de traitement manuel. Par exemple, 2 USD par inscription pour 100 inscriptions par mois représentent 2 400 USD par an avant abonnement. Refaites le calcul avec vos mois creux et vos mois de pointe.",
        },
        {
          heading: "Quand envisager du sur mesure ?",
          body: "Si le logiciel gère déjà les reports, les remboursements et les attestations, gardez-le. Si votre équipe saisit plusieurs fois les mêmes données, chronométrez ce travail pendant une semaine. Comparez son coût sur trois ans à celui du développement, de l’hébergement et de la maintenance. Le comparatif anglais détaille les tarifs, leurs dates de vérification et les sources des huit éditeurs.",
        },
      ],
      related: "training",
    },
    training: {
      title: "Sites et systèmes de réservation pour centres de formation",
      description: "Vos élèves choisissent une session et paient en ligne. Votre équipe suit les places, les présences et les certificats dans un seul portail.",
      sections: [
        {
          heading: "De l’inscription au certificat",
          body: "Nous relions votre catalogue de cours au planning de votre équipe. Une inscription payée apparaît sur la liste de la session. Les rappels partent automatiquement. Le responsable valide la fin de la formation avant l’envoi du certificat.",
          checks: [
            "Un employeur peut réserver plusieurs places et chaque participant reçoit son propre lien.",
            "Le personnel retrouve le paiement, les coordonnées et la session sans recopier les données.",
            "Si vous utilisez QuickBooks, nous pouvons synchroniser les paiements et les remboursements.",
          ],
        },
        {
          heading: "Le cas d’A Step Above Medical",
          body: "Dans cette école américaine, l’équipe confirmait les places et envoyait les liens de paiement à la main. Nous avons remplacé le site WordPress par un catalogue de formations avec paiement Stripe et un portail de gestion. Les responsables vérifient les présences avant de délivrer les certificats. L’étude de cas détaille les réservations en ligne et l’évolution des dépenses publicitaires.",
        },
        {
          heading: "Prix et réception du projet",
          body: "Le site et le système de gestion démarrent à 10 000 USD. Vous réglez 30 % au démarrage, 40 % quand le système est prêt à tester et 30 % après la mise en ligne et un test de réservation en conditions réelles. Le devis indique les données à reprendre, les intégrations, les frais récurrents et les accès remis à votre équipe.",
        },
        {
          heading: "Que faut-il nous envoyer ?",
          body: "Indiquez une formation, le nombre de lieux, le mode de paiement et la tâche qui vous prend le plus de temps. Un exemple fictif suffit. Si un outil existant répond à vos besoins, nous vous aiderons à vérifier cette option avant de prévoir un développement.",
        },
      ],
      related: "registration",
      source: { href: "/work/a-step-above-medical", label: "Voir le portail et les résultats de l’école (en anglais)" },
    },
    headless: {
      title: "Le commerce headless convient-il à votre boutique ?",
      description: "Découvrez ce que vous gardez, ce que vous devez reconstruire et comment tester le panier avant de remplacer votre vitrine.",
      sections: [
        {
          heading: "Que se passe-t-il quand un client choisit une taille ?",
          body: "Dans une boutique headless, le site qui présente les articles est séparé du système qui gère les produits et les commandes. La vitrine interroge la plateforme par une interface appelée API pour connaître le prix et le stock de la taille choisie. Sur Shopify, le client peut ensuite passer à la caisse de Shopify.",
        },
        {
          heading: "Quand la séparation vaut-elle le coût ?",
          body: "Une vitrine indépendante peut être utile si une application et un site partagent un catalogue, ou si un configurateur doit appliquer vos propres règles de prix. Si le seul problème est la lenteur, mesurez d’abord le poids des images, des applications et du thème. Une correction ciblée peut suffire.",
        },
        {
          heading: "Ce qui change pour votre équipe",
          body: "Une extension qui ajoute des avis ou des abonnements au thème peut nécessiter une nouvelle intégration. Ajoutez au budget la plateforme actuelle, le développement, l’hébergement, l’éditeur, les extensions à remplacer et la maintenance. Demandez une démonstration où une personne de votre équipe publie une promotion sans développeur.",
          checks: [
            "Testez une variante épuisée et une remise qui prend fin pendant la commande.",
            "Vérifiez la connexion au compte client, les frais de livraison et le retour après paiement.",
            "Contrôlez les anciennes URL, les liens internes et les informations produit dans le HTML.",
          ],
        },
        {
          heading: "Un exemple concret",
          body: "Pour Panda Patches, la boutique de notre cofondateur, nous avons remplacé WordPress et WooCommerce par une vitrine Next.js et un système de commande sur mesure. Les prix dépendent des caractéristiques de l’écusson. Ce projet illustre une refonte complète. Une boutique Shopify peut conserver son système de commande.",
        },
      ],
      related: "migration",
      source: { href: "/work/panda-patches", label: "Voir la boutique de notre cofondateur (en anglais)" },
    },
    migration: {
      title: "Une migration peut-elle faire baisser votre trafic Google ?",
      description: "Protégez vos pages les plus utiles pendant la migration. Vérifiez les redirections, les liens, les formulaires et les résultats après le lancement.",
      sections: [
        {
          heading: "Oui, même si le nouveau site est plus rapide",
          body: "Une page peut garder son adresse et perdre le texte qui répondait à la recherche. Elle peut aussi changer d’adresse et laisser derrière elle les liens qui attiraient les visiteurs. Une migration bien préparée réduit ces risques. Les positions peuvent fluctuer pendant que Google traite les changements.",
        },
        {
          heading: "Avant la mise en ligne",
          body: "Croisez le plan du site, les pages de destination dans Search Console et les URL trouvées en parcourant le site. Enregistrez les clics et les demandes reçues par page sur les 28 derniers jours complets. Pour chaque ancienne adresse, notez la destination, le statut attendu et la personne qui vérifiera le résultat.",
          checks: [
            "Conservez l’adresse si le contenu garde le même rôle.",
            "Si une page déménage, prévoyez une redirection permanente directe vers son équivalent.",
            "Si une offre disparaît sans équivalent, renvoyez un statut 404 ou 410. Évitez un renvoi systématique vers l’accueil.",
            "Préparez une sauvegarde et convenez des conditions de retour à la version précédente.",
          ],
        },
        {
          heading: "Le jour du changement",
          body: "Testez toutes les anciennes URL. La destination doit répondre en 200. Vérifiez que chaque page destinée à Google est accessible, que sa balise canonique pointe vers la bonne adresse et que le plan du site contient les URL finales. Testez aussi une demande de devis sur mobile et vérifiez sa réception.",
        },
        {
          heading: "Si le trafic baisse",
          body: "Comparez les mêmes pages et requêtes à périodes égales. Si une rubrique entière disparaît, vérifiez son modèle, les règles d’indexation et les redirections. Si les clics restent stables mais que les demandes chutent, testez d’abord le formulaire et le suivi des conversions.",
        },
      ],
      related: "headless",
      source: { href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=fr", label: "Consignes de Google pour les changements d’URL" },
    },
  },
  de: {
    registration: {
      title: "Welche Kursverwaltung passt zu Ihrem Schulungszentrum?",
      description: "Vergleichen Sie acht Anmeldesysteme und eine individuelle Lösung anhand einer Buchung von der Zahlung bis zum Zertifikat.",
      sections: [
        {
          heading: "Testen Sie einen typischen Kurstag",
          body: "Wählen Sie einen fast ausgebuchten Termin. Ein Betrieb meldet drei Personen an und bezahlt gemeinsam. Eine Person wechselt später den Termin. Lassen Sie sich die aktualisierten Teilnehmerlisten, die freien Plätze und den Beleg für den Betrieb zeigen. Schreiben Sie auf, wann Ihr Team zusätzlich eine Tabelle öffnen muss.",
          checks: [
            "Wann wird ein Platz nach einer abgebrochenen Zahlung wieder frei?",
            "Erhält jeder Teilnehmer nach einer Umbuchung eine passende Erinnerung?",
            "Kann die Kursleitung die Teilnahme vor dem Zertifikatsversand bestätigen?",
            "Lassen sich bei einem Wechsel Buchungen, Zahlungen, Anwesenheit und Zertifikate exportieren?",
          ],
        },
        {
          heading: "Acht Angebote für unterschiedliche Kurse",
          body: "Für einfache Gruppentermine kommen Bookwhen oder Acuity Scheduling infrage. Für Weiterbildungsprogramme lohnt sich ein Blick auf CourseStorm. Wenn Familien in Raten zahlen, prüfen Sie die Zahlungspläne von Regpack.",
          checks: [
            "Für Erste-Hilfe-Kurse in den USA unterstützt Enrollware elektronische Karten von AHA, dem Amerikanischen Roten Kreuz und HSI.",
            "ClassByte bietet ein Portal für Firmen, die Gruppen anmelden.",
            "CPR Enroll und JoinCPR verwalten Kartendaten. Klären Sie mit der Zertifizierungsstelle, wer die Karten ausstellt.",
          ],
        },
        {
          heading: "Was kostet ein ganzes Jahr?",
          body: "Addieren Sie Grundgebühr, Buchungsgebühren, Zahlungsabwicklung und Arbeitszeit. Bei 100 Anmeldungen im Monat ergeben beispielsweise 2 USD je Anmeldung bereits 2.400 USD im Jahr. Die Grundgebühr kommt hinzu. Rechnen Sie auch mit den tatsächlichen Zahlen aus schwachen und starken Monaten.",
        },
        {
          heading: "Wann lohnt sich eine eigene Lösung?",
          body: "Wenn das vorhandene System Umbuchungen, Rückzahlungen und Zertifikate zuverlässig abwickelt, behalten Sie es. Bei doppelter Dateneingabe messen Sie eine Woche lang den Aufwand. Vergleichen Sie die Personalkosten für drei Jahre mit Entwicklung, Hosting und Wartung. Der englische Vergleich enthält die Anbieterpreise, Quellen und Prüfdaten.",
        },
      ],
      related: "training",
    },
    training: {
      title: "Websites und Buchungssysteme für Schulungszentren",
      description: "Teilnehmer wählen einen Termin und bezahlen online. Ihr Team verwaltet Plätze, Anwesenheit und Zertifikate in einem gemeinsamen Portal.",
      sections: [
        {
          heading: "Vom Kursangebot zum Zertifikat",
          body: "Wir verbinden den Kurskatalog auf Ihrer Website mit dem Terminplan Ihres Teams. Wer bezahlt hat, steht auf der Teilnehmerliste. Erinnerungen werden automatisch verschickt. Erst wenn die Kursleitung den Abschluss bestätigt, erhält die Person ihr Zertifikat.",
          checks: [
            "Ein Betrieb kann mehrere Plätze buchen. Jede Person erhält einen eigenen Anmeldelink.",
            "Ihr Team sieht Buchung, Kontaktdaten und Zahlung zusammen und spart sich die zweite Eingabe.",
            "Bei Bedarf gleichen wir Zahlungen und Erstattungen mit QuickBooks ab.",
          ],
        },
        {
          heading: "So arbeitet A Step Above Medical",
          body: "Die US-Schule bestätigte früher Plätze von Hand und verschickte Zahlungslinks einzeln. Wir ersetzten die WordPress-Seite durch einen Kurskatalog mit Stripe-Zahlung und einem Verwaltungsportal. Dort prüft die Schule die Teilnahme und gibt Zertifikate frei. Der Projektbericht zeigt die Onlinebuchungen und die Veränderung der Werbeausgaben.",
        },
        {
          heading: "Preis und Abnahme",
          body: "Website und Verwaltungssystem kosten zusammen ab 10.000 USD. Sie zahlen 30 % zu Beginn, 40 %, sobald das System zur Prüfung bereitsteht, und 30 % nach Veröffentlichung und erfolgreicher Testbuchung im Livebetrieb. Im Angebot stehen die Datenübernahme, Schnittstellen, laufenden Kosten und die Zugänge, die Ihr Team erhält.",
        },
        {
          heading: "Was brauchen wir für ein Angebot?",
          body: "Nennen Sie einen Kurs, die Zahl der Standorte, die Zahlungsweise und den Arbeitsschritt, der am meisten Zeit kostet. Ein fiktives Beispiel genügt. Wir prüfen mit Ihnen, ob eine vorhandene Lösung den Ablauf bereits abdeckt.",
        },
      ],
      related: "registration",
      source: { href: "/work/a-step-above-medical", label: "Portal und Ergebnisse der Schule ansehen (Englisch)" },
    },
    headless: {
      title: "Lohnt sich Headless Commerce für Ihren Shop?",
      description: "Welche Teile Ihres Shops bleiben erhalten, welche müssen neu gebaut werden und wie testen Sie den Warenkorb vor dem Wechsel?",
      sections: [
        {
          heading: "Was passiert bei der Auswahl einer Größe?",
          body: "Bei Headless Commerce ist die sichtbare Oberfläche des Shops von der Produkt- und Bestellverwaltung getrennt. Wählt jemand eine Größe aus, fragt die Oberfläche Preis und Bestand über eine Schnittstelle ab. Bei Shopify kann der Kauf anschließend über den gewohnten Shopify-Checkout laufen.",
        },
        {
          heading: "Wann zahlt sich die Trennung aus?",
          body: "Eine eigene Oberfläche kann sich lohnen, wenn App und Website denselben Katalog verwenden oder ein Konfigurator Ihre Preisregeln abbilden muss. Lädt der Shop nur zu langsam, messen Sie zuerst den Einfluss von Bildern, Apps und Theme. Oft reicht eine gezielte Korrektur.",
        },
        {
          heading: "Was sich für Ihr Team ändert",
          body: "Bewertungen oder Abos, die eine App bisher ins Theme einfügt, brauchen eventuell eine neue Anbindung. Kalkulieren Sie Plattformgebühren, Entwicklung, Hosting, Redaktion, Ersatz für Apps und Wartung. Lassen Sie einen Mitarbeiter in der Vorführung selbst eine Aktion veröffentlichen.",
          checks: [
            "Testen Sie einen ausverkauften Artikel und einen Rabatt, der während des Einkaufs ausläuft.",
            "Prüfen Sie Anmeldung, Versandkosten und die Rückkehr nach der Zahlung.",
            "Kontrollieren Sie bisherige Produktadressen, interne Links und die Produktinformationen im HTML.",
          ],
        },
        {
          heading: "Ein Beispiel aus unserem eigenen Shop",
          body: "Für Panda Patches, den Shop unseres Mitgründers, haben wir WordPress und WooCommerce durch eine Next.js-Oberfläche und eine eigene Bestellverwaltung ersetzt. Der Preis richtet sich nach den Eigenschaften des Aufnähers. Bei diesem Projekt wurde auch das Bestellsystem ersetzt. Ein Shopify-Shop kann seine bisherige Bestellverwaltung behalten.",
        },
      ],
      related: "migration",
      source: { href: "/work/panda-patches", label: "Zum Shop unseres Mitgründers (Englisch)" },
    },
    migration: {
      title: "Kann ein Website-Umzug Google-Traffic kosten?",
      description: "So prüfen Sie Weiterleitungen, Inhalte, Formulare und Suchleistung vor und nach einem Website-Umzug.",
      sections: [
        {
          heading: "Auch eine schnellere Website kann Besucher verlieren",
          body: "Unter der bisherigen Adresse fehlt nach einem Relaunch vielleicht der Absatz, der die Suchanfrage beantwortet hat. Bei einer neuen Adresse können alte Links ins Leere führen. Eine sorgfältige Vorbereitung verringert diese Risiken. Während Google die Änderungen verarbeitet, können sich die Positionen verschieben.",
        },
        {
          heading: "Vor dem Umzug",
          body: "Vergleichen Sie Sitemap, Zielseiten aus der Search Console und die beim Durchsuchen der Website gefundenen Adressen. Sichern Sie Klicks und Anfragen pro Seite für die letzten 28 vollständigen Tage. Halten Sie für jede alte URL das Ziel, den erwarteten Status und die zuständige Person fest.",
          checks: [
            "Behalten Sie die Adresse bei, wenn die Seite weiterhin dieselbe Aufgabe erfüllt.",
            "Leiten Sie verschobene Seiten dauerhaft und direkt auf die passende neue Seite weiter.",
            "Gibt es keinen passenden Ersatz, liefern Sie 404 oder 410. Eine pauschale Weiterleitung zur Startseite erschwert die Orientierung.",
            "Erstellen Sie eine Sicherung und legen Sie fest, wann Sie die vorige Version wiederherstellen.",
          ],
        },
        {
          heading: "Am Tag der Umstellung",
          body: "Testen Sie alle alten Adressen. Jede vorgesehene Zielseite sollte mit Status 200 antworten. Prüfen Sie, ob Google die Seite aufrufen und indexieren darf, ob die kanonische URL stimmt und ob die Sitemap die endgültigen Adressen enthält. Senden Sie auch eine mobile Testanfrage und prüfen Sie deren Eingang.",
        },
        {
          heading: "Wenn der Traffic sinkt",
          body: "Vergleichen Sie dieselben Seiten und Suchbegriffe über gleich lange Zeiträume. Fehlt ein ganzer Bereich, prüfen Sie Seitenvorlage, Indexierung und Weiterleitungen. Bleiben die Klicks stabil und sinken die Anfragen, testen Sie zuerst das Formular und die Erfassung der Abschlüsse.",
        },
      ],
      related: "headless",
      source: { href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=de", label: "Googles Anleitung für einen Umzug mit URL-Änderungen" },
    },
  },
};
