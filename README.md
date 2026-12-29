# HAvision – neues Website-Design

Neues, modernes Design für [ha-vision.at](https://ha-vision.at).

## Vorgaben

- Farben der bestehenden Seite beibehalten (Blau `#1769d2` / `#0d4ea2`, Türkis `#14b8a6`, Text `#142033` / `#46566d`, Linien `#d9e5f2`, Schrift Inter)
- Kein Card-Design mehr: Struktur über Weißraum, Haarlinien und Hintergrundwechsel (weiß / hellblau / dunkelblau)
- Texte unverändert übernommen
- Klare Struktur, voll responsive (ab 320 px, Burger-Menü unter 900 px, Touch-Flächen ≥ 44 px)

## Inhalt

| Pfad | Zweck |
|---|---|
| `design/index.html` | Startseite als statischer HTML-Prototyp |
| `design/css/style.css` | Gesamtes Styling inkl. Design-Tokens (`:root`) und Breakpoints |
| `design/js/main.js` | Mobile Navigation (Burger-Menü) |
| `design/img/` | Header-Bild, Logo und Referenzbilder (WebP) |

Ansehen: `design/index.html` direkt im Browser öffnen.

## Nächste Schritte

1. Design der Startseite abnehmen
2. Übrige Seiten im gleichen Stil: Über HAvision, Leistungen, Referenzen (Übersicht und Detailseiten), Kontakt
3. Übertragung in das WordPress-Theme `havision` (benötigt den bestehenden Theme-Code, damit Custom Post Type `reference`, Meta-Felder und Kontaktformular-Handler kompatibel bleiben)

## Korrigierte Theme-Dateien (Barrierefreiheit)

`theme/havision/` enthält nur die geänderten Dateien des Live-Themes, in derselben Ordnerstruktur wie `wp-content/themes/havision/`. Basis ist der Live-Stand vom 29.12.2026.

| Datei | Änderung |
|---|---|
| `style.css` | Fokusring `--focus`, helles Türkis `--accent-on-dark`, Schriftgröße in `rem`, Breakpoints in `em`, Header-Bild unter 1440 px dunkler, Silbentrennung bei stark vergrößerter Schrift |
| `assets/css/home.css` | Hero-Abdunklung, Türkis, Breakpoints |
| `assets/css/pages.css` | Feldrahmen `--field-line`, Fokus der Auswahl-Chips, Türkis, Breakpoints |
| `assets/css/referenzen.css` | Türkis, Breakpoints |
| `assets/js/app.js` | Breakpoint des Burger-Menüs passend zum CSS (`56.25em`) |

Einspielen: bestehende Dateien sichern, alle fünf zusammen hochladen, danach den Seiten-Cache leeren.
