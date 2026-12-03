# Pueblo Estrella

Ein kleines 3D-Dorf im Browser, in dem jedes Ding sein Wort in der Sprache trägt, die du lernst. Ziel: von A2 zu B2 – und *Der kleine Prinz* in der neuen Sprache verstehen.

**Sprachen:** Am Anfang wählst du, welche Sprache du sprichst und welche du lernen willst – jede Kombination aus Deutsch, Español, English, Français, Português und Italiano. Die ganze Geschichte, alle Wörter, Beispielsätze, Schilder und Tagebücher gibt es in allen sechs Sprachen; jede Lernsprache hat ihren eigenen Spielstand. Wechseln kannst du jederzeit im Cuaderno unter „Hilfe“.

**Spielen:** https://nicolaviolette.github.io/learning-spanish/

## Was drin ist

Zwei Staffeln mit 52 Episoden – im Stil von *Life is Strange*: Deine Oma Carmen hat dir ein Haus in einem weißen Dorf in Andalusien hinterlassen und ein Exemplar von *El principito*, dem sieben Zeichnungen fehlen. Du suchst sie Ort für Ort – im Dorf, in Schule, Tapas-Bar und auf der Feria, an der Küste, auf dem Land, im Zug, im Gebirge, in der Wüste und auf den Planeten aus dem Buch.

- **Ruhiges Tempo:** Jede Episode bringt etwa 10 neue Wörter. Nur Dinge, die gerade zur Geschichte gehören, leuchten.
- **Reine Vokabeln:** Wort, Artikel, Übersetzung, Aussprache und ein Beispielsatz – keine Konjugationstabellen.
- **Ziele mit Wegweiser:** Oben links steht immer das nächste Ziel (auf Spanisch), ein gelber Stern zeigt die Richtung.
- **Tagebuch:** Nach jeder Episode ein kurzer Eintrag auf Spanisch mit den neuen Wörtern – Lesetraining fürs Buch.
- **Kleine Wiederholungen:** höchstens 5 Wörter auf einmal, in wachsenden Abständen.
- **Echte Orte als Vorbild:** Frigiliana (weißes Dorf), Mercado Central de Valencia, Rosaleda del Retiro, die Tapas-Bars von Granada, die Feria de Abril in Sevilla, Nerja mit dem Balcón de Europa, die Windmühlen von Consuegra, die Sierra Nevada mit dem Mulhacén, die Wüste von Tabernas, das Observatorium Calar Alto und die Vulkane von Timanfaya.
- **Staffel 2 – La ciudad del río:** 20 Episoden in einer spanischen Großstadt (Vorbild Valencia/Madrid): Wohnung, Umzug, Supermarkt, Rathaus, Bank, Vorstellungsgespräch, Job, Metro, Arzt, Kleidung, Fitness, Abendessen, Radio, Umwelt, Polizei, Nachbarschaftsversammlung, Bücherfest – rund 230 Wörter auf B1/B2-Niveau, mit Meinungsfragen für abstrakte Wörter und Verbindungswörter.
- **Wortschatz-Meter:** Im Cuaderno unter „Niveau“: gesehene und gelernte Wörter nach Niveau und ein geschätzter Gesamtwortschatz mit Abstand zu B2.
- **Reisen:** Bus zwischen Dorf, Küste, Land und Wüste; Zug vom Land in die Sierra Nevada und in die Wüste; mit den Vögeln zu den Planeten.
- **Checkpoints:** Jede erreichte Episode lässt sich neu starten; Spielstände lassen sich als Code oder Datei mitnehmen.

## Aufbau

Die Website ist eine einzige Datei: `index.html`. Sie wird aus den Quellen in `src/` gebaut:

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
| `src/i18n.js` | Sprachwahl, Übersetzungslogik, automatisches Markieren der Lernwörter |
| `src/lang_words.js` | Wörter und Beispielsätze auf Englisch, Französisch, Portugiesisch, Italienisch |
| `src/lang_story.js` | Die Geschichte in den weiteren Sprachen |
| `src/lang_ui.js` | Oberfläche, Spielsätze und Schilder in allen Sprachen |
| `src/lang_alias.js` | Zusatzformen, damit Lernwörter auch in gebeugter Form markiert werden |
| `src/template.html` | HTML und CSS |

Nach Änderungen in `src/`:

```
python3 src/build.py
```

Das schreibt eine neue `index.html`. Benötigt nur Python 3; three.js (r128) und die Schriften kommen per CDN.
