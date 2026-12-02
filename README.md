# Pueblo Estrella

Ein kleines 3D-Dorf im Browser, in dem jedes Ding sein spanisches Wort trägt. Ziel: von A2 zu B2 – und *El principito* auf Spanisch verstehen.

**Spielen:** https://nicolaviolette.github.io/learning-spanish/

## Was drin ist

- **Leuchtende Vokabeln:** Geh nah an etwas heran – es leuchtet und zeigt das Wort (el = blau, la = rosa), mit Aussprache.
- **Verben in allen Zeiten:** Presente, Indefinido, Imperfecto, Perfecto, Futuro, Condicional, Subjuntivo, dazu Gerundio, Participio, Imperativo.
- **Orte:** Plaza, Café, Markt, Straße und Bus, Park mit Rosengarten, Haus, Bäckerei, Apotheke, Bibliothek, Bauernhof, Bahnhof, Sternwarte, Wüste und die sieben Planeten aus dem Buch.
- **21 Figuren** mit Dialogen, in denen die Wörter im Zusammenhang vorkommen.
- **Wiederholung** in 5 Stufen (10 Min, 1, 3, 7, 16 Tage), Prüfungen pro Ort, Fortschritt pro Buchkapitel.

## Aufbau

Die Website ist eine einzige Datei: `index.html`. Sie wird aus den Quellen in `src/` gebaut:

| Datei | Inhalt |
|---|---|
| `src/data.js` | Wörterbuch (572 Einträge, mit Principito-Kapiteln und Beispielsätzen) |
| `src/conj.js` | Konjugations-Engine |
| `src/models.js` | 3D-Modelle und Spielfigur |
| `src/world.js` | Orte, Platzierungen, Figuren und Dialoge |
| `src/game.js` | Engine, Steuerung, Lernsystem, Oberfläche |
| `src/template.html` | HTML und CSS |

Nach Änderungen in `src/`:

```
python3 src/build.py
```

Das schreibt eine neue `index.html`. Benötigt nur Python 3; three.js (r128) und die Schriften kommen per CDN.
