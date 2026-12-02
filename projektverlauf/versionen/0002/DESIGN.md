# SPE Lunchfinder – vollständige Designspezifikation

Stand: 2026-12-01 · Dokumentfassung 0002
Quellen: mobile Bedienanforderung E-001, erste Überarbeitung E-003 und vollständiges Redesign mit Hell-/Dunkelmodus E-005 in IDEEN.md; aktueller Quellcode.

## Gestaltungsauftrag und Umfang

E-005 beauftragt die vollständige Neugestaltung einschließlich Hintergrund und eine helle sowie dunkle Darstellung. Die aktuelle Umsetzung verwendet einen offenen Einstieg, warme Orange-Akzente, ein dezentes Hintergrundraster und Kartenflächen. Navigation, Suchbereich, Ergebnisdarstellung, Vergleich, Dialoge und mobile Abstände sind neu gestaltet. Eine ausdrückliche abschließende Nutzerabnahme ist noch nicht dokumentiert.

Bestehende Texte, Restaurantdaten, Filter, Aktionen, Vergleich und lokale Tipps bleiben erhalten. Die Farbauswahl ist die ausdrücklich zusätzlich beauftragte Funktion. Die noch offenen Wünsche zu Karte, Gerichtssuche, Verkehrsmitteln und lokalen Quellen werden durch dieses Design nicht als vorhanden dargestellt. Der vorige Designstand ist vollständig in Version 0001 erhalten.

## Farb- und Flächensystem

Alle wesentlichen UI-Flächen verwenden gemeinsame CSS-Variablen mit je einer hellen und dunklen Belegung.

| Verwendung | Hell | Dunkel |
| --- | --- | --- |
| Seitenhintergrund | #F4F6F7 | #10171D |
| Karten, Header, Dialoge | #FFFFFF | #19232B |
| Ergänzende Flächen | #EDF2F4 | #202E38 |
| Eingabefelder | #F8FAFB | #142029 |
| Haupttext | #19272E | #EEF3F6 |
| Sekundärtext | #596B75 | #B0BEC7 |
| Hilfstext | #596E79 | #9CAFBB |
| Rahmen | #DCE4E8 | #364752 |
| Primäraktion und Akzent | #BC421F | #FFAC88 |
| Text auf Primäraktion | #FFFFFF | #192027 |
| Akzenttext | #A33919 | #FFB99B |
| SPE-Hinweis: Text / Fläche | #236749 / #EAF5EE | #AFE1C4 / #1C342C |
| Internet: Text / Fläche | #365D98 / #EDF3FC | #BDD3F4 / #243449 |
| Eigener lokaler Tipp: Text / Fläche | #806019 / #FFF4D8 | #FFE0A3 / #3B321E |
| Fehlermeldung: Text / Fläche | #983C27 / #FFF0EC | #FFB4A9 / #38272B |

Der Hintergrund kombiniert ein sehr schwaches 48-Pixel-Raster mit zwei großflächigen, statischen warmen und kühlen Farbverläufen. Diese Dekoration transportiert keine Restaurantinformationen. Karten erhalten dünne Rahmen, abgerundete Ecken und zurückhaltende Schatten. Helle beziehungsweise dunkle native Formularsteuerung folgt dem gewählten color-scheme.

## Typografie und Abstände

Die Schrift kommt aus dem System; es werden keine externen Schriftdateien geladen. Segoe UI Variable, Segoe UI, Arial und sans-serif bilden die Schriftfolge. Die Grundschrift beträgt 16 Pixel. Der große Einstieg nutzt engere Laufweite und eine deutlich größere Schrift; Restaurantnamen stehen darunter in der Hierarchie. Angaben zu Quellen und Einschränkungen bleiben lesbar und sichtbar.

Die maximale Inhaltsbreite beträgt 1180 Pixel. Desktop-Seitenränder beginnen bei 36 Pixeln, mittlere Ansichten bei 24 Pixeln, kleine Geräte bei 14 beziehungsweise 12 Pixeln. Suchbereich, Karten und Dialoge haben abgestufte Radien von ungefähr 15 bis 20 Pixeln; Eingaben und kleinere Bedienelemente nutzen kleinere Radien.

## Aufbau und Komponenten

1. **Kopfzeile:** Orange SPE-Marke, Produktname, bestehende Aktionen „Meine Tipps“ und „Tipp hinzufügen“. Die neue Hell-/Dunkelwahl verwendet Sonne und Mond in einer abgegrenzten Zweiergruppe. Der aktive Knopf erhält eine deutlich gefüllte Fläche.
2. **Einstieg:** Der bestehende Titel „Guter Termin. Gutes Essen.“ steht offen auf dem Seitenhintergrund. Die zweite Zeile ist akzentfarben. Der bestehende Teller-/Besteckhinweis sitzt in einem warmen, leicht gedrehten Kreis rechts; auf kleinen Geräten wird er verkleinert. Die grafische Dekoration ist für Hilfstechnologien ausgeblendet.
3. **Prototyphinweis:** Ein ruhiger, umrandeter Hinweis benennt Restaurants, Kollegentipps, Bewertungen und Fahrzeiten als Beispieldaten. „Mehr dazu“ öffnet den bestehenden Erklärdialog.
4. **Standort und Radius:** Die obere Zeile des Suchpanels enthält Adresse/PLZ, Suchen, Standortknopf, Status und gegebenenfalls Fehlermeldung. Daneben beziehungsweise darunter folgen km/Min.-Wahl, Regler, Grenzwert und Luftlinien-/Beispielzeithinweis.
5. **Quellen:** SPE und Internet stehen auf jeweils eigenen auswählbaren Flächen mit Checkbox, Symbol, Erklärung und Anzahl. Grün und Blau unterscheiden die Quellen zusätzlich zu ihren Beschriftungen. Beide bleiben gleichzeitig aktivierbar.
6. **Küche und weitere Filter:** Rechteckige, abgerundete Kategorienknöpfe, Höchstbudget und Mindestbewertung. Die aktive Küche ist gefüllt dargestellt. Auswahlstufen und Funktion bleiben erhalten.
7. **Ergebniskopf:** Anzahl und Suchkontext links, Rücksetzen und Sortierung rechts beziehungsweise darunter. Die Auswahl der Sortierverfahren bleibt unverändert. „Meine Tipps“ und die leere Trefferliste verwenden eigene Hinweisflächen.
8. **Restaurantkarten:** Zwei Spalten auf breiten Bildschirmen, eine unterhalb von 880 Pixeln. Jede Karte enthält die bestehende selbst gezeichnete Lebensmittelillustration, Quellenkennzeichnungen, Restaurantname, Küche/Adresse, Entfernung oder Beispielzeit, Preis und Bewertung mit Anzahl. Die Illustration ist kein Restaurantfoto. Dunkelmodus dämpft ihre Helligkeit leicht.
9. **Kartendetails:** Persönliche Hinweise stehen in einer grünen Fläche über die Kartenbreite, mit Verfasser und gegebenenfalls weiteren aufklappbaren Empfehlungen. Parken und Reservierungsart bilden weitere Informationsgruppen. Route, Anrufen und Reservieren sind als drei parallele Aktionen angeordnet; bei den fiktiven Daten bleiben sie deaktiviert. Vergleichsauswahl, Beispieldatenhinweis und eigener Tipp bleiben erreichbar.
10. **Vergleich:** Die bestehende Leiste am unteren Rand zeigt Auswahl und Aktionen. Die Tabelle öffnet im Dialog; breite Tabellen scrollen horizontal innerhalb ihres Bereichs. Eine Farbumschaltung verändert keine ausgewählte Restaurant-ID.
11. **Dialoge:** Helle beziehungsweise dunkle Flächen, klarer Titel, sichtbarer Schließen-Knopf, passende Eingabefarben, Hinweise, Fehlermeldungen und Formularaktionen. Der Hintergrund wird abgedunkelt und leicht unscharf. Tippdialog, Erklärdialog und Vergleich verwenden dasselbe System.
12. **Fußzeile und Status:** Bestehende Projekt-/Beispielhinweise bleiben sichtbar. Toasts verwenden eine kontrastierende Fläche. Der Hinweis bei fehlendem JavaScript bleibt vorhanden.

## Hell-/Dunkelverhalten

Die Darstellung wird vor dem Stylesheet aus der gespeicherten Wahl oder der Systemeinstellung gesetzt. Die bewusste Auswahl hat Vorrang und wird unter spe-lunchfinder:theme:v1 abgelegt. Ohne eigene Wahl folgt die Anwendung auch späteren Änderungen der Systemdarstellung. Der aktive Knopf trägt aria-pressed=true, der andere false. Offene Tabs desselben Ursprungs können Änderungen per storage-Ereignis übernehmen.

Bei gesperrtem Speicher bleibt die Wahl für die Sitzung wirksam. Ohne matchMedia-Unterstützung beginnt die Anwendung hell. Die Browser-Themenfarbe und color-scheme wechseln mit. Die vorhandenen Notizen verwenden weiterhin ihren eigenen Schlüssel und werden nicht überschrieben. Ein CSS-Fallback berücksichtigt die Systemdarstellung auch ohne gesetztes data-theme.

## Mobile Darstellung

Die Breakpoints liegen bei 1080, 880, 650 und 370 Pixeln. Ab 1080 Pixeln abwärts nehmen Küchenknöpfe eine eigene Filterzeile ein. Unterhalb von 880 Pixeln stehen Standort und Radius sowie Restaurantkarten einspaltig. Die Theme-Schaltflächen zeigen dann platzsparend Symbole; ihre zugänglichen Namen bleiben erhalten.

Unterhalb von 650 Pixeln stehen Marke und Farbauswahl oben, die zwei bestehenden Navigationsaktionen in der nächsten Zeile. Standorttext und Ortungsaktion stehen nebeneinander; Suchen erhält eine volle Zeile. Quellen sind gestapelt, Budget und Bewertung stehen weiterhin nebeneinander. Karte, Hinweisflächen und Dialoge erhalten kompaktere Ränder. Kontaktaktionen behalten alle drei Beschriftungen und ordnen die Symbole darüber an. Die meisten mobilen Primäraktionen sind mindestens 43–49 Pixel hoch; kleinere Hilfs- und Theme-Knöpfe liegen darunter. Es wird keine vollständige Touch-Ziel-Abnahme behauptet.

## Fokus, Bewegung und Druck

Die vorhandenen semantischen Überschriften, Formularzuordnungen, Statusmeldungen, Skip-Link und nativen Dialoge bleiben erhalten. Tastaturfokus wird durch eine sichtbare Akzentkontur markiert. Versteckte UI-Zustände bleiben über hidden tatsächlich ausgeblendet. Quelle, Auswahl und Fehler werden zusätzlich zu Farbe in Text beziehungsweise Zustandsattributen ausgedrückt.

Das Design nutzt nur kurze Farb-/Rahmenübergänge und keine dauerhaft laufenden Animationen. prefers-reduced-motion deaktiviert Übergänge. Druckregeln vereinfachen die Darstellung auf helle Flächen, blenden interaktive Werkzeuge aus und versuchen, Kartenumbrüche zu vermeiden. Die tatsächliche Druckausgabe wurde nicht visuell geprüft.

## Prüfumfang und Grenzen

Die 20 bisherigen Daten-/Strukturprüfungen und 10 neue automatisierte Theme-Prüfungen sind bestanden. Die neuen Tests simulieren DOM, Speicherdienst, Systemdarstellung und Speicherereignisse. Alle bisherigen statischen HTML-IDs und Textinhalte wurden erhalten. app.js, domain.js und data.js sind per SHA-256 unverändert.

Rechnerisch geprüft wurden zentrale Text-/Flächenpaare in beiden Farbwelten sowie Hilfs-/Sekundärtext auf den verwendeten hellen Grundflächen; die geprüften aktiven Textpaare erreichen mindestens 4,5:1. Deaktivierte Aktionen sind gesondert dargestellt. Dies ist keine vollständige Barrierefreiheitsprüfung. Eine reale visuelle Prüfung der Desktop-, Smartphone-, Dialog- und Druckdarstellung wurde in dieser Umgebung nicht abgeschlossen.
