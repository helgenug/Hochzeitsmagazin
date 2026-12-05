# Änderungen am 5. Dezember 2026

Neuer Stil „Titelstapel", von Holger am 5.12.2026 freigegeben („genau so können wir es bauen, bei diesem Style bleiben wir"). Gearbeitet im Zweig `claude/titelstapel`. Nichts davon ist live, übernommen wird erst nach Holgers GO.

## Neu

- `index.html`: Die Startseite ist ein Stapel aus sieben bildschirmfüllenden Titelseiten. Jede schiebt sich beim Scrollen über die vorige. Titel, Beschreibung, Canonical, Open-Graph-Angaben und die strukturierten Daten der bisherigen Startseite sind übernommen. Das Vorschaubild zeigt jetzt `assets/photos/stapel/ring.jpg`.
- `familie.html`: Vorlage für Unterseiten. Oben die Folie, darunter der Inhalt auf Weiß, dazwischen eine Anzeigenfolie, am Ende das Feld für E-Mail und Hochzeitsdatum. Alle Texte sind als Platzhalter markiert. Für Suchmaschinen gesperrt (`noindex`).
- `anzeigenfolie.html`: Vorlage für die Anzeigenfolie in drei Formaten: Website, Instagram-Story 9:16, Heftseite A5. Für Suchmaschinen gesperrt (`noindex`).
- `stapel.css`, `stapel.js`: Gestaltung und Bewegung des neuen Stils. Die Seiten im neuen Stil laden `site.css` und `site.js` nicht. Die Regeln für den Cookie-Hinweis sind aus `site.css` übernommen, `privacy.js` läuft unverändert.
- `assets/fonts/`: Playfair Display und Inter als eigene Dateien (beide SIL Open Font License), keine Anfrage an Google Fonts.
- `assets/photos/stapel/`: acht Fotos von Martens & Martens aus dem Repo der Fotoseite, frei gewählt. Die Zuordnung zu Orten folgt zum Schluss.
- `docs/WISSEN.md`: Wissensstand für künftige Chats.

## Unverändert

Alle übrigen 48 Seiten, `site.css`, `site.js`, `privacy.js`, die Daten unter `data/` und die Sitemap. Die neuen Vorlagen stehen nicht in der Sitemap.

## Offen

- Die Titelzeilen der Folien sind Vorschläge und führen vorerst auf bestehende Seiten (Planen, Fragen und Antworten, Orte, Messe, Partner werden).
- Das Fragefeld führt vorerst auf `faq.html`. Eine Suche über die eigenen Antworten ist noch nicht gebaut.
- Das Feld für die Checkliste verschickt noch nichts.
- Die Partnerseite (Folie 06) ist ein Platzhalter mit eigenem Foto.
- Die bestehenden Unterseiten tragen noch den bisherigen Stil. Die Umstellung folgt nach Abnahme der Vorlage.
- Countdown zur HochzeitsMesse steht nicht mehr auf der Startseite, die Messe hat stattdessen die Folie 07.
- Vor dem Livegang: Fotos den Orten zuordnen, Redaktionsplan und Texte freigeben.

## Geprüft

Startseite, `familie.html` und `anzeigenfolie.html` bei 390 und 1440 Pixel Breite in Chromium gerendert und angesehen. Keine Skriptfehler, kein seitliches Scrollen. Cookie-Hinweis öffnet und schließt, Menü öffnet und schließt. Nicht geprüft: Safari auf dem iPhone und die Bewegung als Film.

## Korrektur am selben Tag

Fehler: Nach dem Schließen des Cookie-Hinweises sprang die Seite durch alle Folien bis zum Fuß. Ursache: `privacy.js` setzt danach den Fokus auf den Knopf „Cookie-Einstellungen" im Fuß, der Browser scrollt dorthin, und das weiche Scrollen machte daraus eine Fahrt durch den ganzen Stapel. Behoben in `stapel.js` (Fokus ohne Scrollen) und `stapel.css` (kein weiches Scrollen, keine Scroll-Verankerung). Zusätzlich rechnet die Bewegung jetzt mit der echten Folienhöhe statt mit der Fensterhöhe, die sich am Handy mit der Adressleiste ändert. `privacy.js` ist unverändert.

## Zweite Korrektur: Ruckeln und Blitzen beim Scrollen

Gemessen mit gedrosseltem Rechner (Chromium, vierfach gebremst): vorher im Mittel 44 ms je Bild, 169 von 240 Bildern langsamer als 33 ms. Nachher 17 ms, 1 von 312. Ursachen und Änderungen in `stapel.css` und `stapel.js`:

- Der weiche Schatten jeder Folie (60 Pixel Unschärfe über die ganze Breite) war die größte Bremse. Entfernt.
- Der Schlagschatten hinter den großen Titeln (CSS-Filter). Entfernt.
- Der Goldglanz der Titel wurde bei jedem Scrollschritt neu gezeichnet. Er läuft jetzt einmal, wenn eine Folie ankommt.
- Die goldene Folie 07 und der Rand des Fragefelds liefen als Daueranimation über die ganze Fläche. Beide stehen jetzt still.
- Das Skript setzt nur noch Werte, die sich geändert haben, und nur solche, die die Grafikkarte ohne Neuzeichnen verschiebt.
