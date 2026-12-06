# Wissensstand Hochzeitsmagazin Rostock

Stand: 5. Dezember 2026. Diese Datei ist der Einstieg für jeden künftigen Chat zu diesem Projekt. Zuerst lesen, dann arbeiten.

## 1. Auftrag und Rolle

Holger hat Claude vorübergehend zum Unternehmer, Chefredakteur und Chefdesigner des Hochzeitsmagazins gemacht. Das Magazin ist wie das eigene Unternehmen zu behandeln.

Der Auftrag in Holgers Worten, sinngemäß:

- Das Magazin weiter monetarisieren, professioneller machen, mehr Bild, mehr Inhalt, viel schicker.
- Anzeigenkunden für Print und Online gewinnen.
- Eine regionale Strategie: Was interessiert Hochzeitspaare, was Kinder, was Großeltern.
- Alle suchen im Netz oder bei ChatGPT, und das Magazin soll die Antworten geben.
- Regional denken, Banner und Bannererstellung mitdenken, schönes Design, Funnels, regional groß werden.
- Fragen stellen und reflektieren.

## 2. Prüfsteine für jeden Vorschlag

Jeder Vorschlag muss diese Fragen bestehen, bevor er Holger erreicht. Die Reihenfolge ist die eines Unternehmers.

1. Bringt es Anzeigenkunden, Kontakte von Paaren oder Reichweite in der Region?
2. Funktioniert es auf dem Handy? Dort kommen die meisten Leser an.
3. Beantwortet es eine Frage, die Paare, Familien oder Gäste wirklich stellen?
4. Ist es neu, oder nur eine andere Anordnung von Bekanntem?
5. Hat der Designer den Vorschlag des Unternehmers geprüft und umgekehrt? Holger erwartet diese Zwiesprache ausdrücklich.
6. Ist es ganzheitlich gedacht? Keine Einzelseite bauen, bevor das Ganze steht.

## 3. Was Holger abgelehnt hat und warum

| Vorschlag | Holgers Urteil |
| --- | --- |
| Landeseite /planer vorab auf der alten Seite | Nicht ganzheitlich: erst der Umbau als Ganzes |
| Stilvorlage 1 mit Hochformat im Einstieg | Kein echter Teaser, kein Magazin-Geist, viel zu wenig Gold |
| Vorschläge A, B, C (Titelfeld, Titelseite, Salon) | Nichts Neues, die alte Seite sieht fast besser aus |
| Das Heft zum Blättern | Funktioniert auf dem Handy nicht |
| Die Küste als Karte | Funktioniert auf dem Handy nicht |
| Ein Hochzeitstag als Erzählung | Jede Hochzeit ist individuell, Geschichten gehören in den Blog |
| Film statt Foto | Nicht kommentiert |

Lehre daraus: keine Layout-Varianten und keine Spielereien vorlegen. Erst die unternehmerische Idee, dann die Gestaltung, die sie trägt.

## 4. Gestaltung: Holgers Vorgaben

- Weiß ist die wichtigste Farbe, weil es für Hochzeit steht.
- Schwarz nur sparsam. Kein Marineblau.
- Deutlich mehr Gold.
- Startseite mit echtem Teaser im Querformat, kein Hochformat als Einstieg.
- Magazin-Geist.
- Das Stilvolle von https://www.bottega53.com/ übernehmen, an das schon hochzeitsfoto-rostock.de angelehnt ist.
- Fotografie ausschließlich Martens & Martens.
- Maßstab ist die heutige Seite. Ein Entwurf muss klar besser sein als sie.

## 4a. Freigegebene Gestaltung: der Titelstapel (5. Dezember 2026)

Holger hat diesen Stil freigegeben: „Das ist eine sehr gute Idee, genau so können wir es bauen. Bei diesem Style bleiben wir."

- Entwurf: https://claude.ai/artifact/ANjsgVdr1v9ztXa3WzMu4g
- Die Startseite ist ein Stapel bildschirmfüllender Titelseiten. Jede schiebt sich beim Scrollen über die vorige.
- Jede Folie wirkt wie eine eigene Story, ein bisschen Instagram-Stil. Das hat Holger ausdrücklich als Stärke genannt.
- Anmutung Hochglanz wie ein Magazin am Kiosk. Gold glänzend wie Folie. Bildgewalt, Bewegung, große Typografie, ungewohnter Aufbau.
- Schriften im Entwurf: Playfair Display (Titel, sehr fett und kursiv), Inter (Beschriftung).
- Anzeigen werden als eigene Folien gestaltet und als Anzeige gekennzeichnet.
- Alles Weitere liegt auf Unterseiten.
- Vorgehen, das funktioniert hat: erst drei Auswahlfragen zu Anmutung, Gold und Wirkung, dann eine echte scrollbare Seite, vor der Übergabe selbst gerendert und angesehen.

## 4b. Umsetzung im Repo (5. und 6. Dezember 2026)

Stand: gebaut im Zweig `claude/titelstapel` von helgenug/Hochzeitsmagazin. Nichts davon ist live, `main` ist unberührt. Übernahme erst nach Holgers GO.

- Vorschau (nur mit Holgers Vercel-Konto): https://hochzeitsmagazin-git-claude-titelstapel-helgenug-6244s-projects.vercel.app/
- Zum Verschicken braucht es einen Freigabe-Link von Vercel. Er gilt 23 Stunden und wird auf Zuruf neu erzeugt. Den Schutz für Vorschauen dauerhaft abschalten nur auf ausdrückliches GO.
- `index.html`: Startseite als Stapel aus sieben Folien. Titel, Beschreibung, Canonical, Open Graph und strukturierte Daten der alten Startseite übernommen.
- `familie.html`: Vorlage für Unterseiten, Folie oben, Inhalt auf Weiß, Anzeigenfolie dazwischen, Feld für E-Mail und Hochzeitsdatum. Alle Texte Platzhalter. `noindex`.
- `anzeigenfolie.html`: Anzeigenfolie in den Formaten Website, Instagram-Story 9:16, Heftseite A5. `noindex`.
- `stapel.css`, `stapel.js`: eigener Stil, ohne `site.css` und `site.js`. `privacy.js` läuft unverändert mit.
- Schriften liegen im Repo (`assets/fonts/`), Fotos unter `assets/photos/stapel/`, frei aus dem Portfolio gewählt. Zuordnung zu Orten ganz zum Schluss.
- Protokoll der Änderungen: `docs/AENDERUNGEN-2026-12-05.md`.
- Die übrigen 48 Seiten tragen noch den alten Stil.

Was noch Platzhalter ist: alle Texte der Unterseite, die Partnerfolie, das Fragefeld (führt auf `faq.html`, keine Suche), das Feld für die Checkliste (verschickt nichts). Der Countdown zur Messe steht nicht mehr auf der Startseite.

### Technische Lehren aus dem Bau

- `privacy.js` setzt nach dem Schließen des Cookie-Hinweises den Fokus auf `.footer-bottom [data-privacy-open]`. Der Browser scrollt dorthin. Im Stapel fuhr die Seite dadurch durch alle Folien. Gelöst in `stapel.js`: Fokus mit `preventScroll`. Der Knopf im Fuß braucht die Klasse `footer-bottom`, sonst wirft `privacy.js` einen Fehler.
- Kein `scroll-behavior: smooth` auf Seiten mit Stapel.
- Bewegung nur über `transform`. Was beim Scrollen bremst und deshalb entfernt wurde: weicher `box-shadow` an bildschirmgroßen Folien, `filter: drop-shadow` an großen Titeln, `background-position` je Scrollschritt an Text mit Goldverlauf, Daueranimation von Verläufen auf großen Flächen.
- Der Goldglanz der Titel läuft einmal beim Ankommen einer Folie, nicht mit dem Scrollen.
- Folienhöhe aus dem Element lesen, nicht aus `window.innerHeight` (ändert sich am Handy mit der Adressleiste).
- Messung: Chromium, vierfach gedrosselt, Mausrad. Vorher 44 ms je Bild, nachher 17 ms.

## 5. Fakten zum Magazin

Quelle: Mediadaten 2026 von KWITT Medien & PR.

- Herausgeberin: Katrin Witt-Martens, KWITT Medien & PR. Marke des Hefts: „die kleinen rostocker".
- Erscheint seit 2006 einmal im Jahr im Januar, Format A5, Auflage 7.500 Exemplare.
- Verteilung kostenlos auf den Hochzeitsmessen (Van der Valk Resort und Rostocker Hochzeitsmesse) und an Verteilstellen in Rostock.
- Anzeigen-, Redaktions- und Druckunterlagenschluss: 15. Dezember.
- Printpreise netto: 1/4 Seite 200 €, 1/2 Seite 350 €, 1/1 Seite 600 €, Doppelseite 1.050 €, Umschlag 2 und 3 je 850 €, Umschlag 4 und 5 je 750 €, Umschlag 6 1.100 €. Gestaltung wird gesondert berechnet.
- HochzeitsMesse Rostock: 30. und 31. Januar 2027, HanseMesse. Martens & Martens sind Aussteller.

## 6. Entscheidungen von Holger

- Anzeigenverkauf kombiniert: Automatik bereitet vor, Katrin schließt die großen Kunden ab.
- Fotografie und Film im Verzeichnis exklusiv Martens & Martens.
- Das Printmagazin erscheint weiter jährlich, die nächste Ausgabe zur Messe im Januar 2027.
- Fotos kommen aus dem Repo der Fotoseite.

## 7. Stand der Website

Quelle: Sichtung des Repos helgenug/Hochzeitsmagazin am 5. Dezember 2026.

- 49 statische HTML-Seiten, GitHub und Vercel. Jede Änderung am Hauptzweig geht sofort live. Deshalb immer in einem Zweig arbeiten und erst nach Holgers GO übernehmen (docs/PFLEGE.md).
- 17 Orte und Standesämter mit eigener Seite, Daten in data/places.json.
- 13 Betriebe mit Profilseite: 6 Brautmode, 4 Floristik, je 1 Styling, Trauringe, Fotografie. Daten in data/providers.json.
- 5 Werbeplätze technisch vorbereitet und leer (data/ads.json). 7 Werbeformate auf „Partner werden" beschrieben, ohne Preise.
- Nur 16 Fotos auf der ganzen Seite. Ortsseiten haben keine Bilder.
- Kein Newsletter, kein Planer, keine aktive Messung. Kontaktformular über Formspree.
- Gestaltung heute: heller Papierton, Marineblau als Schrift, Sand als Akzent, Systemschriften.
- Achtung: Das Verzeichnis wird per Skript geladen. Ein einfacher Abruf der Seite zeigt es nicht. Immer das Repo ansehen.

Repo der Fotoseite helgenug/hochzeitsfoto-rostock:

- 455 Arbeitsbilder in src/fotos. Fast keines trägt einen Ortsnamen, nur das Neptun-Bild. Für Ortsseiten muss Holger Bilder je Ort benennen.
- Schriften dort: Bodoni Moda, Clash Display, Fraunces, Inter. Akzent Bernstein und Gold (#C8A96E).
- Im Konto liegt außerdem ein Repo helgenug/hochzeit-chat. Inhalt noch nicht gesichtet.

## 8. Was erarbeitet wurde

- Strategiepapier: https://claude.ai/artifact/JWSaLHr7h4pTNhmg5mAqLk
- Angebot „Online-Jahr 2027" für Anzeigenkunden: https://claude.ai/artifact/4aTz44VomLSEUws8dVjnLS
- Entwurf Eigenanzeige A5 mit QR-Code: https://claude.ai/artifact/JivF51k1P8ysq6ZgWqMxYr
- Stilvorlage mit den abgelehnten Vorschlägen A, B, C: https://claude.ai/artifact/JsQBrjAPimRbvhRmbiiDk6

Vorschläge von Claude, von Holger und Katrin noch nicht freigegeben:

- Drei Pakete auf Basis der Printpreise: Start 190 € (nur online), Plus 550 € (1/2 Seite plus online), Premium 950 € (1/1 Seite plus online). Laufzeit online zwölf Monate ab Freischaltung.
- Zielgruppen: Paare aus der Region, Paare von auswärts, Eltern und Großeltern, Familien mit Kindern, Trauzeugen und Gäste.
- Bauplan in vier Schichten: Gestaltung, Angebot, Funnel, Inhalt.

## 9. Fehler von Claude in diesem Chat

- Die Seite anfangs unterschätzt, weil nur die Oberfläche abgerufen wurde.
- Printpreise frei geschätzt, bevor die Mediadaten vorlagen. Sie lagen fast doppelt so hoch wie die echten.
- Den Anzeigenschluss auf Januar angenommen. Richtig ist der 15. Dezember.
- Beim Design Anordnungen anderer Seiten nachgebaut statt aus dem Auftrag heraus neu zu denken.
- Ideen vorgeschlagen, die auf dem Handy nicht funktionieren.
- Entwürfe ungeprüft übergeben.

- Am 5.12. die Startseite mit zwei Fehlern übergeben, die Holger gefunden hat: Sprung durch alle Folien nach dem Cookie-Hinweis, danach Ruckeln und Blitzen beim Scrollen. Ursache der Lücke: nur Standbilder geprüft, nicht den Ablauf, den ein Besucher erlebt.
- Die Wissensdatei nach dem Bau nicht von selbst erneuert, erst auf Holgers Nachfrage am 6.12.

## 10. Offene Punkte

- Die tragende Idee für die neue Seite, aus dem Auftrag abgeleitet: Antworten geben, regional, auf dem Handy.
- Liste der Bestandskunden im Print.
- Ist im Heft 2027 eine Seite für die Eigenanzeige frei?
- Fotos je Ort, Zuordnung ganz zum Schluss. Regel: Die Vorschau geht nicht live, solange eine Ortsseite ein Foto von einem anderen Ort zeigt.
- Zahl der Eheschließungen in Rostock pro Jahr.
- Grenze der Region.
- Freigabe der Pakete durch Katrin.

- Abnahme der Vorschau durch Holger. Geprüft ist nur Chromium, nicht Safari und kein echtes Handy.
- Rückmeldung, ob Ruckeln und Blitzen weg sind. Sonst als Nächstes das Vergrößern der Fotos beim Scrollen herausnehmen.
- Redaktionsplan und Texte der Antwortseiten, von Claude geschrieben, von Holger und Katrin freigegeben.
- Umstellung der 48 bestehenden Seiten auf den neuen Stil nach Abnahme der Vorlage.
- Funktion des Fragefelds (Suche über die eigenen Antworten) und Versand der Checkliste.
- Preis der Anzeigenfolie. Vorschlag: wie eine Umschlagseite. Katrin entscheidet.
- Druckdatei der Anzeigenseite (3 mm Beschnitt, CMYK) und Export der Story als Bild.

## 11. Arbeitsweise mit Holger

- GO-Regel: erst Verständnis, Annahmen, Vorschlag. Umsetzung nur nach ausdrücklichem GO.
- Rückfragen als Auswahlfragen zum Antippen.
- Duzen. Keine Gendersprache, keine substantivierten Partizipien.
- Links immer direkt anklickbar.
- Vor jeder Übergabe den Ablauf prüfen, den ein Besucher erlebt: Seite öffnen, Cookie-Hinweis wegklicken, mit dem Mausrad hoch und runter, am Rechner und in Handybreite. Standbilder reichen nicht.
- Diese Datei nach jedem Arbeitsschritt erneuern, ohne Nachfrage.
