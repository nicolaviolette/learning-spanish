# Pueblo Estrella

Ein kleines 3D-Dorf im Browser, in dem jedes Ding sein Wort in der Sprache trägt, die du lernst. Ziel: von A2 zu B2 – und *Der kleine Prinz* in der neuen Sprache verstehen.

**Sprachen:** Am Anfang wählst du, welche Sprache du sprichst und welche du lernen willst. Sprechen: Deutsch, Español, English, Français, Português oder Italiano. Lernen: dieselben sechs – und dazu Plattdeutsch, Norwegisch, Russisch, Indonesisch, Türkisch, Arabisch, Hindi, Polnisch, Niederländisch, Japanisch, Chinesisch und Koreanisch. Die ganze Geschichte (beide Staffeln), alle 895 Wörter, Beispielsätze, Schilder und Tagebücher gibt es in jeder Lernsprache; bei Japanisch und Chinesisch steht unter jedem Satz die Umschrift (Rōmaji bzw. Pinyin), bei Koreanisch die Revidierte Romanisierung, bei Russisch, Arabisch und Hindi eine lateinische Umschrift (Arabisch läuft von rechts nach links). Im Quiz zählt auch die Umschrift als richtige Antwort. Jede Lernsprache hat ihren eigenen Spielstand. Wechseln kannst du jederzeit über das 🌐-Symbol oben rechts (auf dem Handy im ☰-Menü) oder im Startbildschirm.

**Spielen:** https://nicolaviolette.github.io/learning-spanish/

## Was drin ist

Zwei Staffeln mit 52 Episoden (beim Spanischlernen drei Staffeln mit 58) – im Stil von *Life is Strange*: Deine Oma Carmen hat dir ein Haus in einem weißen Dorf in Andalusien hinterlassen und ein Exemplar von *El principito*, dem sieben Zeichnungen fehlen. Du suchst sie Ort für Ort – im Dorf, in Schule, Tapas-Bar und auf der Feria, an der Küste, auf dem Land, im Zug, im Gebirge, in der Wüste und auf den Planeten aus dem Buch.

- **Ruhiges Tempo:** Jede Episode bringt etwa 10 neue Wörter. Nur Dinge, die gerade zur Geschichte gehören, leuchten.
- **Reine Vokabeln:** Wort, Artikel, Übersetzung, Aussprache und ein Beispielsatz – keine Konjugationstabellen.
- **Ziele mit Wegweiser:** Oben links steht immer das nächste Ziel (auf Spanisch), ein gelber Stern zeigt die Richtung.
- **Tagebuch:** Nach jeder Episode ein kurzer Eintrag auf Spanisch mit den neuen Wörtern – Lesetraining fürs Buch.
- **Kleine Wiederholungen:** höchstens 5 Wörter auf einmal, in wachsenden Abständen.
- **Echte Orte als Vorbild:** Frigiliana (weißes Dorf), Mercado Central de Valencia, Rosaleda del Retiro, die Tapas-Bars von Granada, die Feria de Abril in Sevilla, Nerja mit dem Balcón de Europa, die Windmühlen von Consuegra, die Sierra Nevada mit dem Mulhacén, die Wüste von Tabernas, das Observatorium Calar Alto und die Vulkane von Timanfaya.
- **Staffel 2 – La ciudad del río:** 20 Episoden in einer spanischen Großstadt (Vorbild Valencia/Madrid): Wohnung, Umzug, Supermarkt, Rathaus, Bank, Vorstellungsgespräch, Job, Metro, Arzt, Kleidung, Fitness, Abendessen, Radio, Umwelt, Polizei, Nachbarschaftsversammlung, Bücherfest – rund 230 Wörter auf B1/B2-Niveau, mit Meinungsfragen für abstrakte Wörter und Verbindungswörter.
- **Staffel 3 – Al otro lado del mundo (nur beim Spanischlernen):** 6 Episoden in Chile. Du besuchst Tante Mercedes, die kleine Schwester deiner Oma, in Valparaíso (bunte Hügel, Schrägaufzüge, Fischerhafen, Fiestas Patrias mit Cueca) und reist in die Atacama-Wüste (Salzsee, Geysire, Vikunjas, Sternwarte unter dem Südhimmel). Dazu rund 60 Wörter chilenisches Spanisch: *la micro, la palta, la once, cachai, al tiro, bacán, fome, la polola …* – bei jedem steht, wie man es in Spanien sagt. Nach der Geschichte fliegst du mit dem Flugzeug zwischen Stadt, Valparaíso und Atacama hin und her.
- **Tägliche Wiederholung:** Im Heft unter „Wiederholen“ (und auf dem Startbildschirm): Tagesziel 15 Wörter, Serie an Tagen in Folge, Verlauf der letzten 14 Tage, wie gut die Wörter sitzen (neu / am Lernen / sicher / gemeistert) und eine Liste schwieriger Wörter zum Üben. Wörter kommen nach 10 Minuten, 1, 3, 7, 16, 35 und 90 Tagen wieder; nach einer Runde kann man direkt „Noch 5 Wörter“ wiederholen.
- **Wortschatz-Meter:** Im Cuaderno unter „Niveau“: gesehene und gelernte Wörter nach Niveau und ein geschätzter Gesamtwortschatz mit Abstand zu B2.
- **Reisen:** Bus zwischen Dorf, Küste, Land und Wüste; Zug vom Land in die Sierra Nevada und in die Wüste; mit den Vögeln zu den Planeten.
- **Checkpoints:** Jede erreichte Episode lässt sich neu starten; Spielstände lassen sich als Code, Datei oder Link mitnehmen – den Link einfach auf dem anderen Gerät öffnen, dann geht es dort an derselben Stelle weiter.
- **Handy:** Finger irgendwo auf den Bildschirm legen und ziehen = laufen (der Joystick erscheint dort, wo du tippst). Kurz auf ein Ding oder eine Person tippen = hingehen und ansprechen. Der Pfeil-Knopf unten rechts springt, ☰ oben rechts klappt die übrigen Knöpfe aus.
- **Ton:** Geräusche je nach Ort (Vögel im Dorf, Wellen und Möwen an der Küste, Wind in den Bergen und in der Wüste, Stimmengewirr in Bar und Festzelt, Verkehr in der Stadt, Grillen in der Nacht, Rattern im Zug) und Schritte, die nach dem Untergrund klingen. Musik und Geräusche (♪) sowie Vorlesen (🔊) starten nach dem ersten Tippen. Auf dem iPhone muss dafür der Stumm-Schalter aus sein.

## Aufbau

Die Website besteht aus `index.html` (Seite + kleiner Lader), `game.js` (das Spiel mit Spanisch und Deutsch) und `lang/xx.js` (je eine Datei pro weiterer Sprache). Geladen werden nur die beiden Sprachen, die man gewählt hat – so startet das Spiel auch auf dem Handy schnell. Alles wird aus den Quellen in `src/` gebaut:

| Datei | Inhalt |
|---|---|
| `src/story.js` | Die Geschichte: Episoden, Ziele, Dialoge, Tagebuch |
| `src/data.js` | Wörterbuch (mit Principito-Kapiteln und Beispielsätzen) |
| `src/models.js` | 3D-Modelle und Spielfigur |
| `src/world.js` | Orte, Platzierungen und Figuren (Dorf, Land, Wüste, Planeten) |
| `src/world3.js` | Staffel 2: Stadt am Fluss und 12 Innenräume |
| `src/story2.js` | Staffel 2: Episoden und Meinungsfragen |
| `src/world2.js` | Erweiterung: Schule, Tapas-Bar, Feria, Küste, Zug, Sierra Nevada |
| `src/engine.js` | 3D-Engine: Szene, Bewegung, Kamera |
| `src/ui.js` | Story-Ablauf, Lernsystem, Oberfläche |
| `src/story3.js` | Staffel 3 (Chile): Wörter, Episoden, Gesprächssätze – nur aktiv, wenn man Spanisch lernt |
| `src/world4.js` | Staffel 3: Valparaíso, das Haus der Tante und die Atacama-Wüste |
| `src/lang_cl.js`, `src/lang_cl2.js` | Staffel 3 auf Englisch, Französisch, Portugiesisch und Italienisch (Geschichte bzw. Wortbedeutungen) |
| `src/lang_ui3.js` | Oberflächentexte für Wiederholung, Spielstand-Link und Staffel 3 |
| `src/actions.js` | Aktionen: passende Pose für jede Aufgabe, Gegenstand in der Hand, kleine Effekte und Nahkamera |
| `src/loader.js` | Lader: liest die Sprachwahl und lädt nur die nötigen Sprachpakete, dann `game.js` |
| `src/i18n.js` | Sprachwahl, Übersetzungslogik, automatisches Markieren der Lernwörter |
| `src/lang_words.js` | Wörter und Beispielsätze auf Englisch, Französisch, Portugiesisch, Italienisch |
| `src/lang_words2.js` | Wörter und Beispielsätze auf Plattdeutsch, Japanisch, Chinesisch, Koreanisch (mit Umschrift) |
| `src/lang_story.js` | Die Geschichte in den weiteren Sprachen |
| `src/lang_story2.js` | Die Geschichte auf Plattdeutsch, Japanisch, Chinesisch, Koreanisch; Rōmaji und Pinyin |
| `src/lang_ui.js` | Oberfläche, Spielsätze und Schilder in allen Sprachen |
| `src/lang_ui2.js` | Spielsätze und Schilder für Plattdeutsch, Japanisch, Chinesisch, Koreanisch |
| `src/lang_x_*.js` | Weitere Lernsprachen, je eine Datei: Wörter, Geschichte, Spielsätze, Schilder (z. B. `lang_x_nb.js` = Norwegisch) |
| `src/lang_alias.js` | Zusatzformen, damit Lernwörter auch in gebeugter Form markiert werden |
| `src/template.html` | HTML und CSS |

Nach Änderungen in `src/`:

```
python3 src/build.py
```

Das schreibt eine neue `index.html`. Benötigt nur Python 3; three.js (r128) und die Schriften kommen per CDN.
