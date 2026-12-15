/* ONE en casos reales · textos en de. */
window.PC = {
 "ui": {
  "nav": "Praxisfälle",
  "title": "Was ONE kann, in Aktion gezeigt",
  "sub": "Beispiele für ONE im Einsatz, aus echten Kundenfällen und vom Team gebauten Demos. Jede Karte enthält den Kontext, ein Video und, falls vorhanden, den Prompt zur Wiederverwendung in Ihren Demos.",
  "live": "Verfügbar",
  "lCase": "Der Fall",
  "lHow": "So funktioniert es",
  "lWhy": "Warum es funktioniert",
  "lAsked": "Was der Kunde wollte",
  "lWow": "Wow-Effekt",
  "lWho": "Für wen es passt",
  "lResult": "Das Ergebnis",
  "lPain": "Das Problem",
  "lDoes": "Was er tut",
  "lCredits": "Credits",
  "copy": "Prompt kopieren",
  "copied": "Kopiert",
  "soon": "Video folgt",
  "soonSub": "Die Aufnahme zu diesem Fall wird hier ergänzt.",
  "previewCap": "Die von ONE erstellte Ansicht, mit Beispieldaten und auf Deutsch wie im ursprünglichen Fall. Fahren Sie mit der Maus über die Balken, um Schichtname und Standort zu sehen.",
  "one": "1 Fall",
  "many": "{n} Fälle",
  "watch": "Video ansehen",
  "opensIn": "Öffnet sich in {src}, mit deinem Factorial-Konto.",
  "fromMin": "Ab Minute {t}."
 },
 "areas": {
  "it": "IT",
  "mgr": "Führungskräfte",
  "everyone": "Für alle",
  "finance": "Finanzen",
  "exec": "Geschäftsführung",
  "hr": "HR",
  "hrit": "HR + IT",
  "ops": "Betrieb"
 },
 "items": {
  "cash-flow": {
   "title": "Liquiditätsprognose, die sich selbst aktualisiert",
   "context": "Dem Finanzbereich einen Blick nach vorn auf die Liquidität geben, aufgebaut aus den Zahlungen und Zahlungseingängen, die das Unternehmen bereits in Factorial abwickelt.",
   "steps": [
    "Verbinden Sie die Bankkonten über Open Banking in Treasury und planen Sie die üblichen Zahlungen: Lieferantenrechnungen, Spesenerstattungen, Gehaltsvorschüsse und Gehaltsabrechnung.",
    "Bitten Sie ONE um eine Liquiditätsprognose für die kommenden Wochen.",
    "Zeigen Sie sie als Prognosetabelle mit Ausgängen, Eingängen und Endsaldo je Datum, immer aktuell."
   ],
   "wow": "Die von Hand gepflegte Liquiditätstabelle wird zu einer Prognose, die direkt aus dem System kommt, das das Unternehmen schon nutzt.",
   "who": "CFOs, Finanzleiter und Controller. Von der Finanzabteilung getriebene Abschlüsse, in denen Sie den Wert über den gesamten Finanzbereich zeigen müssen, nicht Modul für Modul. Unternehmen, die Zahlungen in Factorial abwickeln, aber die Liquidität in Excel planen.",
   "promptLabel": "Vollständiger Prompt (auf Englisch)",
   "promptMeta": "Der ursprüngliche Prompt ist auf Englisch. ONE antwortet in der Sprache des Kunden.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Management-Dashboard für CEOs und CFOs",
   "context": "Ein Dashboard für die Geschäftsleitung oder den Aufsichtsrat. Es deckt Recruiting, Fluktuation, Fehlzeiten, Stellenplan und Kostenzuordnung ab und zeigt die Punkte, die die Führung besprechen sollte.",
   "why": [
    "Es beginnt mit den ROI-Zielen, nicht mit Funktionen.",
    "Es trennt erwartete Vorteile von gemessenen Ergebnissen.",
    "Es zeigt die Gehaltsprognose 2027 mit anteilig berechneten Neueinstellungen nach Eintrittsmonat.",
    "Es kennzeichnet fehlende Daten, statt sie zu verbergen, und schafft so Vertrauen bei Finanzleuten."
   ],
   "wow": "Ein Dashboard für die Führungsrunde, aus einer einzigen Anfrage erstellt und ehrlich bei fehlenden Daten.",
   "who": "Demos mit CEOs und CFOs, besonders wenn es um ROI und Budget geht.",
   "promptLabel": "Vollständiger Prompt auf Deutsch",
   "promptMeta": "Ersetzen Sie [Client], die ROI-Ziele, den Prozentsatz der Erhöhung und die Zeiträume passend zum Kunden. Der Prompt erscheint in der auf dieser Seite gewählten Sprache.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Erstelle ein Management-Dashboard für [Client] mit allen Titeln und Erläuterungen auf Deutsch. Stelle die ROI-Ziele an den Anfang: Integration von Akquisitionen, kundenseitige Qualifikationsanforderungen, Kostenoptimierung und Eigenständigkeit der Führungskräfte. Unterscheide erwartete Vorteile von tatsächlich gemessenen Ergebnissen.\n\nZeige Gehaltsprognosen für 2027 auf Grundlage sowohl der individuellen Gehaltsdaten als auch der Planübersicht und stelle Abweichungen getrennt dar. Erhöhe bestehende Gehälter ab dem 1. Januar 2027 um 3% und berücksichtige geplante Neueinstellungen anteilig ab ihrem Eintrittsmonat, ohne deren Gehälter zusätzlich zu erhöhen.\n\nVerwende Kennzahlenkarten, gestapelte Balken für Kostentreiber, Einstellungskosten je Stelle, monatliche Ausgabenprognosen, einen Einstellungskalender und eine Management-Zusammenfassung. Ergänze Personalbestand, Vollzeitäquivalente, Eintritte, Austritte und monatliche Fluktuation für Januar bis Oktober 2026 sowie verfügbare Fehlzeiten und erfasste gegenüber geplanten Arbeitsstunden.\n\nKennzeichne ausstehende Einstellungsgenehmigungen, fehlende Daten, unterschiedliche Personengruppen, mögliche Doppelzählungen bei Nachbesetzungen und ungeprüfte Arbeitgeberbeiträge, Boni, Budgets, Einsparungen und Konzernabgrenzungen. Behandle unbekannte Werte niemals als null und Anwesenheit nicht als Produktivität.\n\nZeige die monatliche Entwicklung von Fehlzeiten und Fluktuation für Januar bis Oktober 2026 in separaten Liniendiagrammen und einer monatlichen Detailtabelle.\n\nFluktuation: Austritte ÷ durchschnittlicher Personalbestand zu Beginn und Ende des Monats × 100. Zeige Eintritte, Austritte, den Nenner und die monatlichen Veränderungen in Prozentpunkten.\n\nFehlzeitenquote: genehmigte Fehlzeitenstunden ÷ geplante Stunden für dieselben Mitarbeitertage × 100. Unterscheide Fehlzeiten von der gesamten Abwesenheit und erläutere ausdrücklich, welche Abwesenheitsarten ausgeschlossen sind.\n\nZeige für jeden Monat die zugrunde liegenden Anzahlen/Stunden, die Abdeckung der Personengruppe und fehlende Daten. Stelle nicht verfügbare Monate als Lücken dar, nicht als null, und verbinde die Linien nicht über fehlende Monate hinweg.\n\nVergleiche unabhängig berechnete Quoten mit den gemeldeten Quoten und kennzeichne Abweichungen. Bilde keinen Durchschnitt der monatlichen Prozentsätze als Quote für den Gesamtzeitraum.\n\nHalte Anwesenheit und Produktivität getrennt, behalte beide Gehaltsprognosen und die bestehenden Warnhinweise bei und verfasse alle Titel und Erläuterungen auf Deutsch."
  },
  "assenze-malattia": {
   "title": "Überwachung von Krankheitsabwesenheiten",
   "context": "Die Erfassung von Krankheitsabwesenheiten, Schwellenwerten und wiederkehrenden Berichten automatisieren.",
   "steps": [
    "Konfigurieren Sie die Arten von Krankheitsabwesenheit, die Schwellenwerte und die Empfänger.",
    "Bitten Sie ONE, die genehmigten Krankheitsabwesenheiten zusammenzufassen und die Personen nach Dauer zu gruppieren.",
    "Time Off holt die genehmigten Abwesenheiten und berechnet Tage und Vorfälle.",
    "Analytics und Routines zeigen das Ergebnis als Tabelle oder Dashboard, das sich automatisch aktualisiert."
   ],
   "wow": "Die manuelle Erfassung im Notizblock wird zu einer stets aktuellen Ansicht der Abwesenheiten.",
   "who": "HR-Administratoren und People Ops in einer späten Evaluierungsphase. Beantwortet den Einwand „Wir erfassen komplexe Krankheitsregeln von Hand“. Branchen mit komplexen Belegschaften.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Korrektur der Zähler direkt aus der Gehaltsabrechnung",
   "context": "Früher wurden die Abwesenheitszähler von Hand oder mit einer Excel-Vorlage korrigiert. Jetzt leitet ONE die Korrekturen aus der letzten Gehaltsabrechnung jedes Mitarbeitenden ab.",
   "steps": [
    "Laden Sie die Gehaltsabrechnungen in den dafür vorgesehenen Bereich Dokumente hoch.",
    "Bitten Sie ONE, die letzte Abrechnung jedes Mitarbeitenden zu lesen und die Korrekturen vorzunehmen.",
    "ONE berücksichtigt die Besonderheiten des Falls: den Zeitraum des Zyklus, die Umrechnung zwischen Stunden und Tagen und weitere Details.",
    "Die Zähler in Factorial zeigen dieselben Werte wie die letzte Gehaltsabrechnung."
   ],
   "wow": "In wenigen Schritten stimmen die Zähler mit der letzten Gehaltsabrechnung überein, ohne Vorlage und ohne manuelle Korrekturen.",
   "who": "HR- und Lohnbuchhaltungsteams, die Urlaubs- und Abwesenheitssalden mit der Gehaltsabrechnung abgleichen, besonders bei einer Migration zu Factorial oder nach einem Monatsabschluss.",
   "promptLabel": "Prompt",
   "promptMeta": "Kurze Formulierung. Passen Sie Zeitraum und Mitarbeitendengruppe an den Kunden an.",
   "mods": [
    "ONE",
    "Abwesenheiten",
    "Dokumente"
   ],
   "prompt": "Lies die letzte Gehaltsabrechnung jedes Mitarbeitenden und nimm die Korrekturen an den Abwesenheitszählern vor, sodass die Salden in Factorial mit denen der Abrechnung übereinstimmen."
  },
  "documenti-disciplinari": {
   "title": "Disziplinarische Schreiben in Sekunden",
   "context": "Jedes Sanktionsschreiben im Handumdrehen erstellen, bereit zur Unterschrift des Mitarbeiters.",
   "steps": [
    "Bitten Sie ONE, dem genannten Mitarbeiter eine schriftliche Abmahnung auszustellen, weil er nicht zur vorgesehenen Zeit zur Arbeit erschienen ist.",
    "Das Dokument ist bereit, dem Mitarbeiter zur Unterschrift zugesendet zu werden."
   ],
   "wow": "Es braucht keine unterschiedlichen Dokumente für jeden Mitarbeiter und keine Unterschriften auf Papier, und die dafür nötige Zeit wird gespart.",
   "who": "HR-Verantwortliche und People Ops, die Abmahnungen und Sanktionen mit Vorlagen und Papierunterschriften abwickeln.",
   "mods": [
    "ONE",
    "Dokumentenerstellung"
   ]
  },
  "onboarding-routine": {
   "title": "Onboarding neuer Mitarbeitender jeden Montag, auf Autopilot",
   "context": "Eine wöchentliche Routine findet die neuen Mitarbeitenden der kommenden Woche, startet ihr Onboarding und weist jedem einen Laptop aus dem IT-Bestand zu.",
   "steps": [
    "Bereiten Sie die anstehenden Neueinstellungen, eine Vorlage für den Onboarding-Prozess und Laptops im Bestand vor.",
    "Bitten Sie ONE: „Bereite jeden Montag um 9:00 Uhr die neuen Mitarbeitenden der nächsten Woche vor: starte ihr Onboarding und weise jedem einen Laptop aus dem Bestand zu.“ ONE prüft, ob es das kann, zeigt eine Vorschau, und Sie bestätigen einmal.",
    "Der Onboarding-Prozess jedes neuen Mitarbeitenden startet, die ersten Aufgaben liegen bereit. ONE meldet, wen es vorbereitet hat, und sendet dieselbe Zusammenfassung per E-Mail.",
    "In IT Inventory ist jedem neuen Mitarbeitenden ein Laptop zugewiesen, bereit für den ersten Tag."
   ],
   "wow": "Die Routine liefert nicht nur einen Bericht. Jeden Montag startet sie das Onboarding und verteilt die Laptops von selbst.",
   "who": "People Ops und IT-Verantwortliche in Unternehmen, die jede Woche einstellen. Beantwortet „Onboarding fällt zwischen HR und IT, und der erste Tag beginnt mit Warten“. Scale-ups, Tech, Handel und Gastgewerbe mit stetigem Recruiting.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Schichtansicht nach Unterteams gruppiert",
   "context": "Ein Kunde wollte die Schichtzuweisungen auf einen Blick sehen, mit einer Ansicht, die Shift Planning nicht bietet. Die Ansicht wurde live mit ONE als Artifact gebaut.",
   "asked": [
    "Alle Mitarbeitenden des Teams, einschließlich der Unterteams, nach Unterteam gruppiert.",
    "Jedes Unterteam hat seine eigene Farbe.",
    "Die Wochenzuweisungen sind Balken. Aufeinanderfolgende Tage mit derselben Schicht bilden einen einzigen Balken mit Start- und Endzeit.",
    "Kompakt: eine Woche, alle Unterteams auf einer Seite."
   ],
   "wow": "Eine Ansicht, die das Produkt nicht hat, live im Gespräch mit dem Kunden erstellt.",
   "who": "Unternehmen mit in Unterteams gegliederten Teams und wöchentlichen Schichten, zum Beispiel Einzelhandel und Vertrieb.",
   "note": "Dies ist eine Behelfslösung. Die kompakte Ansicht von Shift Planning filtert nach Team und Unterteam, gruppiert Mitarbeitende aber nicht nach Unterteam mit eigenen Farben. Das Artifact schließt diese Lücke.",
   "promptLabel": "Erster Prompt (aus dem Original übersetzt)",
   "promptMeta": "Nach dem ersten Prompt stellt ONE eine Rückfrage. Der vollständige Fall umfasst mehrere Schritte.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Erstelle mir eine Übersicht aller Mitarbeitenden im Team Einzelhandel & Vertrieb, einschließlich aller Unterteams, sortiert nach Unterteam. Kennzeichne jedes Unterteam mit einer eigenen Farbe. Ich möchte außerdem die Wochenübersicht der Zuweisungen als Balken sehen. Aufeinanderfolgende Tage mit derselben Schicht können als ein Balken über mehrere Tage mit Start- und Endzeit gezeichnet werden."
  },
  "offsite": {
   "title": "Ein Team-Offsite mit einem einzigen Prompt planen",
   "context": "ONE prüft die erfassten Abwesenheiten des Teams, hält das Budget ein, recherchiert Hotels und Restaurants im Web und liefert einen fertigen Plan als PDF, alles innerhalb von Factorial und mit den Berechtigungen der anfragenden Person.",
   "why": [
    "Unternehmenskontext: ONE liest die tatsächlichen Abwesenheiten des Teams, was eine generische KI nicht kann.",
    "Web und interne Daten zusammen: aktuelle Hotel- und Restaurantinformationen, kombiniert mit Factorial-Daten.",
    "Fertige Arbeit statt Chat-Antwort: ein PDF, das direkt an das Team gehen kann.",
    "Mit anderen Produkten verbunden: Abendessen und Reisen laufen über Expenses."
   ],
   "who": "Führungskräfte sowie Office- und People-Teams. Es ist eine aufwendige Aufgabe: Sie braucht den Plan Plus oder Max.",
   "promptLabel": "Vollständiger Prompt (auf Englisch)",
   "promptMeta": "Der ursprüngliche Prompt ist auf Englisch. ONE antwortet in der Sprache der Nutzerin oder des Nutzers. Passen Sie Ziel, Team, Termine und Budget an den Kunden an.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Eine Schulung von Grund auf erstellen",
   "context": "ONE baut eine vollständige Schulung mit Struktur und Inhalten auf, bereit zur Zuweisung an das Team.",
   "who": "HR, L&D und Schulungsverantwortliche. Es ist eine aufwendige Aufgabe: Sie braucht den Plan Plus oder Max.",
   "promptLabel": "Prompt",
   "promptMeta": "Passen Sie Thema und Dauer an den Kunden an.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Erstelle eine 30-minütige Onboarding-Schulung zu unserer Spesenrichtlinie für neue Mitarbeitende."
  },
  "creare-ticket": {
   "title": "Ein Ticket im Gespräch mit ONE eröffnen",
   "context": "Die Mitarbeiterin oder der Mitarbeiter beschreibt das Problem in eigenen Worten und ONE legt das Ticket an. Mit dem Agenten Ticket resolver kann sich das Ticket sogar von selbst lösen.",
   "who": "Alle Mitarbeitenden.",
   "promptLabel": "Prompt",
   "promptMeta": "Beispiel für eine Anfrage einer Mitarbeiterin oder eines Mitarbeiters.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "Ich brauche Zugriff auf Power BI, eröffne ein Ticket bei der IT."
  },
  "creare-analisi": {
   "title": "Eine Analyse aus den Unternehmensdaten erstellen",
   "context": "Stellen Sie eine Frage zu den Unternehmensdaten und erhalten Sie die Grafik oder das Dashboard. Sie können sie speichern und die Zeiträume jederzeit ändern, ohne Nutzung zu verbrauchen.",
   "who": "Führungskräfte, HR, Finanzen und Geschäftsleitung.",
   "promptLabel": "Prompt",
   "promptMeta": "Passen Sie Kennzahl und Zeitraum an den Kunden an.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Zeige mir die Überstunden pro Team der letzten 3 Monate."
  },
  "creare-pdf": {
   "title": "Ein PDF oder ein Bild erstellen",
   "context": "Bilder, Dokumente, Präsentationen und PDFs, von Grund auf oder auf Basis der Vorlagen des Unternehmens.",
   "who": "Alle.",
   "promptLabel": "Prompt",
   "promptMeta": "Beispiel: ein PDF mit allen Richtlinien des Unternehmens.",
   "mods": [
    "ONE",
    "Dokumente"
   ],
   "prompt": "Erstelle ein PDF mit allen Richtlinien meines Unternehmens."
  },
  "creare-routine": {
   "title": "Eine Routine, die jede Woche den Bericht sendet",
   "context": "Sie legen einmal einen Prompt fest und ONE führt ihn jeden Tag oder jede Woche aus: Er sendet Berichte und Hinweise und kann auch Aktionen ausführen.",
   "who": "Führungskräfte.",
   "note": "Eine Routine läuft auf dem persönlichen Kontingent der Person, die sie erstellt hat, nicht auf dem Credit-Pool des Unternehmens, und verbraucht bei jedem Lauf.",
   "promptLabel": "Prompt",
   "promptMeta": "Beispiel: die fehlenden Stempelungen des Teams aus der Vorwoche.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Sende mir jeden Montag um 9:00 Uhr die fehlenden Stempelungen meines Teams aus der letzten Woche."
  },
  "domanda-web": {
   "title": "Eine Webfrage, kombiniert mit Unternehmensdaten",
   "context": "Aktuelle Informationen aus dem Internet mit genannten Quellen, bei Bedarf kombiniert mit den eigenen Daten des Unternehmens.",
   "who": "Alle.",
   "promptLabel": "Prompt",
   "promptMeta": "Beispiel: die Wettervorhersage für Barcelona und die geplante Büroanwesenheit des Teams.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Prüfe die Wettervorhersage für Barcelona für die nächsten sieben Tage und vergleiche sie mit der geplanten Büroanwesenheit meines Teams. Empfiehl mir den besten Tag für ein Mittagessen auf der Terrasse, mit Vorrang für angenehmes, trockenes Wetter und den Tag, an dem die wenigsten Teammitglieder abwesend sind. Nenne Vorhersage und erwartete Anwesenheit für den von dir empfohlenen Arbeitstag."
  },
  "creare-spesa": {
   "title": "Eine Spese aus einem Beleg erstellen",
   "context": "Sie laden den Beleg hoch und ONE legt die Spese für Sie an, ohne Formulare auszufüllen.",
   "who": "Mitarbeitende, die reisen oder Ausgaben haben.",
   "promptLabel": "Prompt",
   "promptMeta": "Hängen Sie das Foto oder die Datei des Belegs an die Anfrage an.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Hier ist mein Taxibeleg vom gestrigen Kundenbesuch, lege die Spese an."
  },
  "pay-gap": {
   "title": "Geschlechtsspezifische Lohnlücke nach Rolle",
   "context": "ONE analysiert die Lohnlücke nach Rolle und Betriebszugehörigkeit anhand der Gehaltsdaten und zeigt, wo sich die Unterschiede konzentrieren.",
   "steps": [
    "Bitten Sie ONE, die Lohnlücke des Unternehmens zu analysieren.",
    "ONE zeigt die Gesamtlücke und dann die Lücke je Rolle.",
    "Fordern Sie eine vertiefte Analyse bei gleicher Position, gleichem Level, gleicher Arbeitszeit und Betriebszugehörigkeit an.",
    "ONE kennzeichnet die Gehaltsabweichungen, die genauer geprüft werden sollten."
   ],
   "wow": "Man sieht, wo sich die Unterschiede konzentrieren, statt beim Durchschnitt stehen zu bleiben.",
   "who": "HR und Geschäftsleitung.",
   "promptLabel": "Prompt",
   "promptMeta": "Der zweite Prompt ist die Bitte um die vertiefte Analyse.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Analysiere die Lohnlücke in meinem Unternehmen.\n\nFühre danach eine vertiefte Analyse durch und vergleiche dabei dieselben Positionen und Level, Arbeitszeiten und die Betriebszugehörigkeit."
  },
  "ag-ats-chiamate": {
   "title": "ATS: KI-Screening-Anrufe",
   "pain": "Geringe Erreichbarkeit und Recruiter-Stunden, die für Erstgespräche draufgehen.",
   "does": "Ruft Kandidaten an, führt ein Screening durch und prüft ihre Sprachkenntnisse, in mehreren Sprachen.",
   "credits": "20 Credits pro Anruf",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: Notizen und Transkripte der Interviews",
   "pain": "Notizen gehen nach den Interviews verloren.",
   "does": "Erfasst Notizen und Transkripte der Interviews direkt im ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: Tickets lösen sich von selbst",
   "pain": "Wiederkehrende IT- und HR-Anfragen.",
   "does": "Analysiert die Anfrage, prüft den Bestand und führt den Plan mit einem Klick aus.",
   "credits": "10 Credits",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Agent für die Spesenrichtlinie: jede Spese geprüft",
   "pain": "Der Finanzbereich prüft jeden Beleg von Hand.",
   "does": "Prüft jede Spese gegen eine in natürlicher Sprache formulierte Richtlinie, vor der Genehmigung.",
   "credits": "2 Credits",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Fehlende Stempelungen: erkannt und bearbeitet",
   "pain": "Fehlende Stempelungen fallen erst bei der Lohnabrechnung auf.",
   "does": "Erkennt und löst Unstimmigkeiten nach Richtlinie, zum Beispiel durch automatische Genehmigung von Überstunden unter 30 Minuten.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Schichtersatz: Anrufe bei verfügbaren Mitarbeitenden",
   "pain": "Offene Schichten werden von Hand, per Telefon besetzt.",
   "does": "Ruft verfügbare Mitarbeitende nach den Regeln des Unternehmens an.",
   "credits": "50 Credits",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
