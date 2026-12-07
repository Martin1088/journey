# Umzug nach https://martin1088.github.io/

Die Seite zieht von `https://martin1088.github.io/journey/` in das Hauptverzeichnis
`https://martin1088.github.io/`. Code, Workflow und Weiterleitungen sind vorbereitet:
der Build erkennt am Pages-Pfad selbst, ob er unter `/journey/` oder im Hauptverzeichnis läuft.

## Warum umbenennen statt kopieren

Die englischen Seiten liegen auch nach dem Umzug unter `/journey/…`
(zum Beispiel `/journey/dkfz/`). Ein Repository mit dem Namen `journey` und eigener
Pages-Seite würde genau diese Adressen verdecken. Deshalb wird **dieses Repository
umbenannt** – es gibt danach kein Repository `journey` mehr. Verlauf, Issues, Pull
Requests und Einstellungen bleiben erhalten, alte Git-Adressen leitet GitHub weiter.

## Schritte

1. **Umbenennen:** Repository → Settings → General → Repository name:
   `Martin1088.github.io` → Rename.
2. **Pages prüfen:** Settings → Pages → Source muss „GitHub Actions“ sein.
3. **Neu bauen:** Actions → „Pages“ → Run workflow (Branch `main`).
   Der Build schreibt jetzt zusätzlich `robots.txt` und leitet alte Adressen weiter.
4. **Testen:**
   - `https://martin1088.github.io/` und `https://martin1088.github.io/de/`
   - `https://martin1088.github.io/sitemap.xml` und `https://martin1088.github.io/robots.txt`
   - eine alte Adresse, z. B. `https://martin1088.github.io/journey/de/weg/dkfz/` → muss auf `/de/weg/dkfz/` landen
5. **Lokale Kopie** (falls vorhanden):
   `git remote set-url origin https://github.com/Martin1088/Martin1088.github.io.git`

### Alte Adressen

| Alt (bis Dezember 2026)                       | Neu                         |
|-----------------------------------------------|-----------------------------|
| `/journey/de/…`                               | `/de/…`                     |
| `/journey/coaching/`, `/journey/search/`      | `/coaching/`, `/search/`    |
| `/journey/journey/…` (englische Kapitel)      | `/journey/…`                |
| `/journey/` (alte englische Startseite)       | bleibt: englische Übersicht „Journey“ |

Weiterleitungsseiten tragen `noindex` und einen Canonical-Link auf die neue Adresse,
damit Google nur die neuen Adressen aufnimmt.

## Google Search Console

1. https://search.google.com/search-console → Property hinzufügen →
   **URL-Präfix** `https://martin1088.github.io/`.
2. Bestätigen mit **HTML-Datei**: die Datei (z. B. `google1234abcd.html`) in den Ordner
   `journey-app/public/` legen (Ordner neu anlegen), committen, pushen, nach dem Deploy
   „Bestätigen“ klicken. Alles in `public/` landet unverändert im Hauptverzeichnis.
3. Sitemaps → `sitemap.xml` einreichen.
4. URL-Prüfung → `https://martin1088.github.io/` und `https://martin1088.github.io/de/`
   → „Indexierung beantragen“.
5. Strukturierte Daten prüfen: https://search.google.com/test/rich-results mit der Startseite.

## Links nachziehen

- GitHub-Profil → Edit profile → Website: `https://martin1088.github.io/`
- Profil-README (Repository `Martin1088/martin1088`) und LinkedIn
- READMEs der Tutorial-Repositories (Rust-, Java-, Python-, PlantUML-With-Screenreader …)

## Später: eigene Domain (z. B. martinjurk.de)

Jederzeit möglich, ohne Code-Änderung:

1. Domain kaufen (ca. 5–15 € im Jahr).
2. DNS: `A`-Records auf `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153`; `CNAME` für `www` auf `martin1088.github.io`.
3. Settings → Pages → Custom domain: `martinjurk.de`, danach „Enforce HTTPS“.
4. Workflow neu starten – Canonical-Links, Sitemap und `robots.txt` folgen automatisch.
5. Search Console: neue Property für die Domain anlegen und Sitemap dort einreichen.

GitHub leitet `martin1088.github.io` dann dauerhaft (301) auf die Domain weiter,
Google übernimmt die Bewertung der alten Adressen.
