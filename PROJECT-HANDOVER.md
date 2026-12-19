# MOTO PIZZA — Projektübergabe

**Stand:** 19.12.2026 · **Live auf motopizza.de:** `PLATZHALTER` · Working Tree sauber

> **Zuerst Abschnitt 21 lesen** (Markenfarben, Franchise-Seite), dann 20 und 19.
> Abschnitt 19 lesen — der 19.12.2026 hat mehr verändert als jeder Tag davor:
> Preise, Verkaufsformen, Getränke, Delivery Deals und die Bildergalerie.
> Danach 18 (Adresse, Pizzabilder), dann 17, 16 und 15.
>
> **Durch Abschnitt 19 überholt sind:** die MOTO MENÜS aus Abschnitt 16 (es gibt sie
> nicht mehr, an ihrer Stelle stehen vier MOTO DELIVERY DEALS), sämtliche Preisangaben
> in den Abschnitten 14–18, und alles zu Stückpizzen — die Verkaufsform ist online
> abgeschafft. Abschnitt 14 gilt weiterhin für Netlify und den Aufbau der Karussells.
> Die Abschnitte 1–13 stammen vom 18.08.2026 und bleiben nur als Historie erhalten.
> Für Karriere-, Franchise- und Airtable-Themen sind sie weiterhin gültig.

`README.md` ist veraltet — ignorieren.
Ergänzend: `AIRTABLE-SETUP.md` (Mitarbeiter-System) und `FRANCHISE-SETUP.md` (Franchise-System).

---

## 1. Projekt in einem Satz

Detroit-Style-Pizzeria-Website „MOTO PIZZA Berlin" — reines HTML/CSS/Vanilla-JS ohne Build-Step,
plus zwei serverseitige Netlify Functions, die Bewerbungen in Airtable schreiben.

### Pfade und Adressen

| | |
|---|---|
| Projektordner | `/Users/efeelbagli/Desktop/MOTO/moto-pizza-demo/` (seit 03.12.2026, `MOTO` gross) |
| GitHub | `https://github.com/sincinityberlin/moto-pizza-demo` (Branch `main`) |
| GitHub Pages (Altbestand) | `https://sincinityberlin.github.io/moto-pizza-demo/` — **statisch, ohne Functions** |
| Netlify (produktiv) | vom Nutzer verbunden; **nur dort funktionieren die Formulare** |
| Originalmaterial | `/Users/efeelbagli/Desktop/MOTO/Moto pizza/` (Speisekarten-Fotos, Logos, Produktbilder, Aktionsmotive)<br>`/Users/efeelbagli/Desktop/MOTO/MOTO-Originalbilder/` (hochaufloeste Quellen, **nie ins Repo**) |

> **Wichtig:** Auf GitHub Pages existiert `/api/*` nicht. Formulartests **immer** über die Netlify-Adresse.

### Deployment

```
git add -A && git commit -m "..." && git push origin main
```
Netlify deployt automatisch. GitHub Pages ebenfalls (statischer Teil, ~30–50 s).

### Lokale Vorschau

`serve.py` im Projektordner (`python3 -m http.server 8843` tut es auch).
Für Claudes Browser-Pane: Projekt nach `<scratchpad>/moto-pizza-demo/` rsyncen,
Port in `serve.py` setzen, Vault-`.claude/launch.json` anpassen, dann `preview_start`.

---

## 2. Dateien

```
moto-pizza-demo/
├── index.html              524 Z. — Startseite (Hero, Karussell, Snacks, Getränke, Detroit, About, Order)
├── karriere.html           230 Z. — Mitarbeiterbewerbung          ← LIVE, NICHT ANFASSEN
├── dein-store.html         366 Z. — Franchise, 7-Schritt-Flow
├── faq.html                120 Z. — 14 Fragen, natives <details>-Accordion
├── allergene.html           88 Z. — Legende aller 14 EU-Allergene + Zusatzstoffe
├── css/style.css          1693 Z. — EIN Stylesheet für alles
├── js/main.js              571 Z. — Startseite (Karussell, Parallax, Reveal, Nav)
├── js/karriere.js          189 Z. — Mitarbeiterbewerbung          ← LIVE, NICHT ANFASSEN
├── js/dein-store.js        275 Z. — Franchise inkl. Step-Logik
├── data/menu.js            313 Z. — 10 Pizzen, 6 Misu, 8 Getränke, Allergene, MOTO_INFO
├── netlify.toml                   — publish ".", functions-Ordner, 2 Redirects
├── netlify/functions/
│   ├── apply.js            230 Z. — /api/apply    → Airtable „Mitarbeiter-Bewerbungen"  ← NICHT ANFASSEN
│   └── franchise.js        214 Z. — /api/franchise → Airtable „Franchise-Bewerbungen"
├── AIRTABLE-SETUP.md              — Env Vars + Spalten Mitarbeiter
├── FRANCHISE-SETUP.md             — Env Vars + Spalten + E-Mail-Vorlagen Franchise
└── assets/
    ├── images/   Pizzen, Misu, Getränke, Logos
    ├── fonts/    AdelleSansARA (8 Schnitte), Good Times, Archivo Black
    └── source|crops|grid/  Altbestand, nicht live referenziert
```

---

## 3. Design-System (unverändert lassen)

**Farben** (`:root` in `css/style.css`): `--pink #ec1e8d` · `--blue #16a3e6` · `--ink #141116`
· `--cream #fbf4ec` · `--cream-dim #f0e6da` · `--crust #e8912c` · `--white #ffffff`

**Schriften:** Good Times = `--font-display`/`--font-head` (Headlines, Nav, Buttons, Preise)
· AdelleSansARA = `--font-body` · Archivo Black nur für 4 Outline-Zeilen. Alle lokal, keine Google Fonts.

**MOTO-Wortmarke:** „MOTO" erscheint überall als SVG-Logotype (`<symbol id="moto-wordmark">`
in `index.html`), nie als getippter Text. viewBox `0 0 422 100`, Strichstärke 17.54,
Aspekt 4.22, Höhe `0.737em`. „MOTOR CITY"/„Motoren" bleiben bewusst normaler Text.

**Obere Navigation:** über dem pinken Hero **weiß**, ab `.is-scrolled` (cremefarbener
Hintergrund) **dunkel**. Menü: Menu · Über uns · Standort · FAQ · Karriere · Dein Store ·
Allergene. Umschaltpunkt Burger↔Leiste bei 900 px.

---

## 4. Fertige Bereiche der Website

- **Startseite:** Hero mit 20 Motor-Icons (Parallax + Entrance), Marquee, Statement,
  Pizza-Karussell (10 Pizzen, Swipe/Momentum/Infinite Loop), Snacks (6 Misu-Sorten),
  Getränke (8), Detroit-Story, About, Galerie, Standort
- **Allergene:** Kürzel bei jedem Produkt + eigene Legendenseite. Die 10 Pizzen tragen die
  Werte der **gedruckten Speisekarte** (Foto in `~/Desktop/Moto pizza/`, Datei
  `64170fe5-…JPG`). Misu und Getränke: `allergensPending: true` → Hinweis „noch zu bestätigen",
  weil die Papierkarte dafür keine Kürzel führt.
- **FAQ:** 14 Fragen. Drei Antworten bewusst neutral, weil die Fakten fehlen:
  **Zahlungsmöglichkeiten, Vorbestellen, Vor-Ort-Essen.**
- **Misu:** neues „MO misu"-Logo überall (Section-Logo + alle 6 Produktfotos).
  „Salted Caramel Variante 2" wurde vollständig entfernt.

---

## 5. Mitarbeiter-Bewerbungssystem — LIVE UND FUNKTIONIERT

`karriere.html` → `js/karriere.js` → `POST /api/apply` → `netlify/functions/apply.js`
→ Airtable **„Mitarbeiter-Bewerbungen"**.

21 Formularfelder, 6 Pflicht (name, email, phone, position, location, consent).
Status wird auf **„Neu"** gesetzt. Standort-Dropdown enthält genau **`Berlin- Alexanderplatz`**
(Bindestrich, dann Leerzeichen — zeichengenau, sonst legt Airtable eine Dublette an).

**Feldzuordnung:** name→Name · email→E-Mail · phone→Telefonnummer · position→Position
· location→Standort · address→Adresse · date→Bewerbungsdatum · motivation→Motivation
· available→Verfügbarkeit · unavailable→Nicht verfügbar · hours→Wochenstunden
· shift→Bevorzugte Arbeitszeiten · age→Mindestens 18 · standing→Stehend arbeiten
· physical→Körperliche Arbeit · experience→Gastro-Erfahrung · experienceText→Berufserfahrung
· more→Sonstiges · copy→Kopie erwünscht · consent→Einwilligung erteilt
· Lebenslauf → Attachment-Spalte **„Lebenslauf / Dokumente"** · Bewerbungsart → „Mitarbeiter-Bewerbung"

**Airtable-Automationen (vom Nutzer eingerichtet, laufen):** Status-Workflow
Neu → In Prüfung → Angenommen/Abgelehnt und die zugehörigen E-Mails.

---

## 6. Franchise-System „Dein Store" — Code fertig, Airtable offen

`dein-store.html` → `js/dein-store.js` → `POST /api/franchise` → `netlify/functions/franchise.js`
→ Airtable **„Franchise-Bewerbungen"** (eigene Tabelle, strikt getrennt).

### 7-Schritt-Flow

Alle Schritte bleiben im DOM und werden nur ein-/ausgeblendet → **kein Datenverlust** beim
Vor-/Zurückspringen; ein einziges FormData am Ende sieht jedes Feld. Weiterkommen erfordert
gültige Pflichtfelder des aktuellen Schritts; beim Absenden werden alle Schritte erneut
geprüft und der erste fehlerhafte angesprungen. Fortschrittsanzeige „x von 7" + Balken.

### Vollständiges Feldmapping (30 Felder, 11 Pflicht)

| Schritt | Formularfeld | Pflicht | Airtable-Spalte |
|---|---|---|---|
| 1 Dein Wunschstandort | region | ✔ | Wunschregion |
| | hasLocation | | Standort vorhanden |
| | locationType | | Standortart |
| | storeSize | | Storegröße |
| | locationDetails | | Standortbeschreibung |
| 2 Über dich | city | ✔ | Wohnort |
| | birthdate | | Geburtsdatum |
| 3 Beruf & Erfahrung | occupation | ✔ | Berufliche Situation |
| | job | | Aktuelle Tätigkeit |
| | occupationOther | | Berufliche Situation Sonstiges |
| | gastro | | Gastro-Erfahrung |
| | entrepreneur | | Unternehmerische Erfahrung |
| | gastroText | | Erfahrung Beschreibung |
| | entrepreneurText | | Unternehmerische Erfahrung Beschreibung |
| 4 Vorhaben | storeType | | Vorhaben |
| | multiStore | ✔ | Mehrere Standorte |
| | weeklyHours | ✔ | Zeitliche Verfügbarkeit |
| 5 Kapital & Zeitplan | capital | | Eigenkapital |
| | timeline | | Geplanter Start |
| | financing | | Zusatzfinanzierung |
| 6 Motivation | interest | | Interesse-Level |
| | why | ✔ | Motivation |
| | whyCity | ✔ | Standort-Potenzial |
| 7 Kontakt & Unterlagen | name | ✔ | Name |
| | email | ✔ | E-Mail |
| | phone | ✔ | Telefonnummer |
| | address | | Adresse |
| | docs | | **Unterlagen** (Attachment) |
| | copy | | Kopie erwünscht |
| | consent | ✔ | Einwilligung erteilt |
| automatisch | — | | Status = `Neu` |

`occupationOther` erscheint im Formular nur, wenn `occupation = "Sonstiges"`.

---

## 7. Technik: Airtable-Anbindung

**Beide Systeme teilen sich Token und Base**, nur die Tabelle unterscheidet sich.

### Environment Variables in Netlify

**Gesetzt und funktionierend — NICHT ändern:** `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`

Alle Spaltennamen haben Defaults (siehe `AIRTABLE-SETUP.md` / `FRANCHISE-SETUP.md`) und sind
per `AIRTABLE_FIELD_*` bzw. `FRANCHISE_FIELD_*` überschreibbar. **Keine neuen Env Vars nötig.**

### Zwei Airtable-Aufrufe je Anfrage

1. Datensatz: `POST https://api.airtable.com/v0/{base}/{table}` mit `typecast: true`
2. Anhang: `POST https://content.airtable.com/v0/{base}/{recordId}/{feld}/uploadAttachment`
   mit `{contentType, file (base64), filename}`

> **`api.airtable.com` beantwortet die Upload-Route mit 404.** Anhänge laufen ausschließlich
> über `content.airtable.com`. Das war ein realer Bug und ist behoben.

### Robustheit gegen fehlende Spalten

Airtable weist einen **kompletten** Datensatz zurück, sobald er eine unbekannte Spalte enthält.
Beide Functions lesen den Spaltennamen aus `UNKNOWN_FIELD_NAME`, entfernen **nur diesen Wert**
und versuchen es erneut. Ergebnis: Eine Bewerbung geht auch dann durch, wenn Spalten fehlen.
Übersprungene Spalten stehen im Netlify-Log und in der Antwort (`skippedFields`).
Sobald eine Spalte angelegt ist, landet ihr Wert automatisch dort — ohne Deploy.

### Upload-Grenzen

**4 MB**, geprüft im Browser *und* serverseitig. Grund: Netlify begrenzt eine Anfrage auf 6 MB,
Base64 vergrößert um ~33 %; Airtables eigenes Limit (5 MB) ist das großzügigere.
Erlaubt: PDF, DOC, DOCX, JPG, JPEG, PNG. Fehlt der Browser-MIME-Typ (häufig bei DOC/DOCX),
wird er aus der Dateiendung abgeleitet.
**Bei Änderung müssen `MAX_*_BYTES` in Frontend UND Function gemeinsam angepasst werden.**

### Rückmeldungen im Browser

| Antwort | Anzeige |
|---|---|
| `ok:true, attachment:"ok"/"none"` | grün-blaue Erfolgsmeldung |
| `ok:true, attachment:"failed"/"too_large"` | orange: „Anfrage eingegangen, Unterlagen nicht übertragen" |
| alles andere | pink: Fehler, **niemals** falscher Erfolg, Eingaben bleiben erhalten |

---

## 8. E-Mail-Funktionen

**Alle E-Mails laufen über Airtable-Automationen, nicht über Code.** Die Functions schreiben
nur den Datensatz; die Automation versendet.

- **Mitarbeiter:** eingerichtet und funktionierend (Nutzer).
- **Franchise:** **noch NICHT eingerichtet.** Fertige Vorlagen (Betreff + Text + Platzhalter)
  stehen in `FRANCHISE-SETUP.md` Abschnitt 4 und 5:
  - intern „🏪 Neue MOTO PIZZA Franchise-Bewerbung", Datei über *Attachments → Unterlagen*
  - Bestätigung „🍕 Deine Franchise-Anfrage bei MOTO PIZZA", Bedingung `Kopie erwünscht is checked`
  - Hinweis: Für „Hallo [Vorname]" braucht es eine Formelspalte
    `LEFT({Name}, FIND(" ", {Name} & " ") - 1)` — das Formular erfasst nur den vollen Namen.

---

## 9. Tests und Ergebnisse

**Mitarbeiter-System:** live vom Nutzer bestätigt — Bewerbungen landen in Airtable,
Status-Workflow und E-Mails laufen. Upload nach dem Host-Fix ebenfalls.

**Franchise-Function gegen Airtable-Mock (echte Base nie berührt):**
26 Prüfungen bestanden — 29 Werte + Status in *einem* Datensatz, alle neuen Felder,
„Sonstiges"-Freitext, eigene Tabelle, Upload über `content.airtable.com` in „Unterlagen",
alle 11 Pflichtfelder blockieren einzeln, >4 MB abgewiesen, fehlende Spalte übersprungen,
kein Token in der Antwort, GET → 405.

**Franchise im Browser:** alle 7 Schritte durchlaufen, Balken 14,3 %→100 %, „Weiter" ohne
Pflichtfeld blockiert, von Schritt 7 zurück auf 1 alle 13 geprüften Werte erhalten,
bedingtes Feld erscheint nur bei „Sonstiges", Absenden ohne Schritt-7-Pflichtfelder blockiert,
29 Felder an `/api/franchise`. Mobile 375 px einspaltig, kein Overflow. Keine Konsolenfehler.

**Regression nach jeder Änderung geprüft:** Karriere behält 38/18 px Abstände und blaue
Sektionstitel (Franchise-CSS ist auf `.page-franchise` gescopet und leakt nicht),
sendet unverändert an `/api/apply`. Startseite: 10 Pizzen, 6 Snacks, 8 Getränke,
16 Karussell-Slides, 20 Hero-Icons, 8 Wortmarken.

**NICHT getestet (technisch unmöglich ohne Zugang):** echter Airtable-Eintrag der
Franchise-Anfrage, Datei in Airtable, beide Franchise-E-Mails.

---

## 10. Behobene Fehler (nicht erneut einbauen)

| Fehler | Ursache | Fix |
|---|---|---|
| Lebenslauf kam nicht in Airtable an | Upload ging an `api.airtable.com` → 404 | `content.airtable.com` |
| Nav brach bei 900 px zweizeilig um | 5. Link + CTA passten nicht | CTA entfernt, `white-space: nowrap` |
| „Zurück"/„Absenden" auf Schritt 1 sichtbar | `.btn{display:inline-flex}` schlägt `[hidden]` | `.page-franchise .fsteps__nav [hidden]{display:none}` |
| Datumsfeld 2 px höher als Nachbarfeld | native Mindesthöhe | `appearance:none; min-height:0` |
| „BEWERBUNGSFORMULAR" lief bei 375 px über | langes unteilbares Wort | kleinerer clamp + `hyphens:auto` |
| Retry bei fehlender Spalte griff nicht | Regex auf JSON-Rohtext (escapte Quotes) | erst `JSON.parse`, dann `error.message` |

### Arbeitsumgebung-Eigenheiten (kein Website-Bug)

- `scroll-behavior: smooth` → für Screenshots `window.scrollTo({behavior:'instant'})`,
  sonst wirkt die Seite leer. Screenshots sind bei sehr hohem `scrollY` unzuverlässig →
  Abschnitte darüber temporär im DOM ausblenden.
- Browser cached CSS/JS aggressiv → nach Änderungen Preview-Server auf **neuem Port** starten.
- Der lokale `python3 http.server` kann kein POST → `501` beim Absenden ist erwartet und
  genau der getestete Fehlerfall.

---

## 11. Was NICHT verändert werden darf

1. `netlify/functions/apply.js` · `js/karriere.js` · `karriere.html`
2. Airtable-Tabelle „Mitarbeiter-Bewerbungen" und ihre Automationen
3. `AIRTABLE_TOKEN` und `AIRTABLE_BASE_ID`
4. Bestehende Airtable-Spalten löschen oder umbenennen
5. Bestehende Route `/api/apply` in `netlify.toml`
6. Design-System: Farben, Schriften, MOTO-Wortmarke, Nav-Verhalten
7. Startseite, Speisekarte, Allergene, FAQ, Standort
8. Regel: CSS für die Franchise-Seite **immer** auf `.page-franchise` scopen — `.cform*`
   ist mit der Karriere-Seite geteilt
9. Keine Secrets ins Frontend oder Repo (`.env` ist in `.gitignore`)

---

## 12. Offene Arbeiten

### Blockierend für den Franchise-Livegang (nur der Nutzer kann das)

1. **5 Airtable-Spalten anlegen** in „Franchise-Bewerbungen":
   Berufliche Situation · Berufliche Situation Sonstiges · Mehrere Standorte ·
   Zeitliche Verfügbarkeit · Interesse-Level
2. **2 Spalten um Optionen ergänzen:** Gastro-Erfahrung (6 Erfahrungsstufen statt Ja/Nein) ·
   Geplanter Start (`In 3–6 Monaten`, `In 6–12 Monaten`, `In 12–24 Monaten`)
   → vollständige Typen und Optionen: `FRANCHISE-SETUP.md` Abschnitt 2
3. **Kanban-Ansicht** nach Status anlegen
4. **Beide E-Mail-Automationen** einrichten (Vorlagen liegen bereit)
5. **Ende-zu-Ende-Test** über die Netlify-Adresse mit Datei

### Inhaltlich offen

- FAQ: Zahlungsmöglichkeiten, Vorbestellen, Vor-Ort-Essen — Antworten fehlen
- Misu (6 Sorten) und Getränke (8): Allergene brauchen Herstellerdeklaration
- Kimchi bei „Beef Lover": Papierkarte nennt `R` = „Krebs- ODER Weichtiere", die Website
  trennt R/E — welches zutrifft, ist offen
- Telefonnummer und Öffnungszeiten auf der Website sind Platzhalter

### Optional

- Standort-Dropdown Karriere: nur `Berlin- Alexanderplatz`. Der Wert geht wörtlich in das
  Airtable-Single-Select Standort und darf nicht ohne Abgleich mit Airtable geändert
  werden. Die Filialadresse steht dort bewusst nicht.
- `README.md` ist veraltet

---

## 13. Exakter nächster Schritt

**Auf den Nutzer warten**, bis die 5 Franchise-Spalten und die 2 Optionslisten in Airtable
angelegt sind. Danach:

1. Ende-zu-Ende-Test über die Netlify-Adresse: `/dein-store.html` vollständig ausfüllen,
   PDF < 4 MB anhängen, absenden
2. Erwartet: grün-blaue Bestätigung; Datensatz in „Franchise-Bewerbungen" mit Status „Neu"
   und Datei in „Unterlagen"
3. Bei orangefarbener Meldung: Netlify → Functions → `franchise` → Logs prüfen
   (dort steht der Airtable-Statuscode samt Fehlertext und welche Spalten übersprungen wurden)
4. Erst danach die beiden E-Mail-Automationen scharf schalten und gegentesten

**Keine Code-Änderungen nötig, bevor dieser Test gelaufen ist.**

---

## 14. AKTUELLER STAND — live geprüft am 08.09.2026

**Live auf motopizza.de:** Commit `e76fdaf`. Dessen Inhalt ist identisch mit dem
freigegebenen `68b1313`; `e76fdaf` ist ein leerer Commit ohne Dateiänderung, der nur
den Netlify-Build ausgelöst hat.

### 14.1 Netlify — wieder funktionsfähig

Der **Personal Plan ist aktiv**, Production-Deployments laufen wieder. Ein Deploy ist
etwa 12 Sekunden nach dem Push live.

Vorgeschichte, damit sie sich nicht wiederholt: Zwischen dem 07. und 08.09. baute
Netlify nicht mehr. Vier Commits (`e3d6ec3`, `d4c81e4`, `b639c5f`, `68b1313`) lagen auf
GitHub und wurden nicht veröffentlicht; motopizza.de lieferte über zwei Tage unverändert
`965633d`. Ursache war das **erschöpfte Build-Kontingent**.

**Wichtig für den nächsten solchen Fall:** Netlify holt übersprungene Commits nach dem
Aufladen **nicht selbsttätig nach**. Es braucht einen neuen Auslöser — entweder im
Dashboard unter *Deploys → Trigger deploy → Clear cache and deploy site*, oder ein
leerer Commit (`git commit --allow-empty`), der nichts am Inhalt ändert.

Zur Diagnose taugt weder der Umweg über GitHub-Webhooks (Netlify hängt als GitHub-App
dran, `/hooks` ist leer) noch über Commit-Status (Netlify schreibt für dieses Repo
keine). Aussagekräftig ist nur der direkte Vergleich der ausgelieferten Datei, etwa
`curl -s https://motopizza.de/js/main.js | wc -c` gegen die lokale Größe. Query-Strings
brechen den Netlify-CDN-Cache **nicht**.

### 14.2 Was die Speisekarte seit dem 18.08. bekommen hat

- **Zwei Karussells**: Detroit Style (eckig, 25 × 25 cm) und New York Style (rund, 45 cm),
  beide mit denselben zehn Pizzen aus `MOTO_MENU`. Es ist dieselbe Funktion
  `initPizzaSelector()`, zweimal mit eigener Konfiguration aufgerufen — jeder Aufruf hält
  seinen Zustand in der eigenen Closure, deshalb sind die beiden unabhängig.
- **Style-Überschriften** über beiden Karussells, gemeinsame Klasse `style-head`.
- **Umschalter „Ganze Pizza / Stückpizza"** je Karussell. Die beiden Preiskästen *sind*
  der Umschalter; ein zusätzliches Bedienelement wäre doppelt gewesen. Der Klick tauscht
  nur `src` und `alt` der vorhandenen Slides — `pos` bleibt unangetastet, deshalb springt
  nichts. Standard: Ganze Pizza.
- **Preise** in `MOTO_PIZZA_STYLES` (`data/menu.js`): Detroit ganz 18,90 €, New York ganz
  22,00 €, Stück 5,90 € in beiden Styles.
- **MAX' PICK und TOP SELLER** in beiden Karussells, datengetrieben über die Flaggen
  `maxPick` und `topSeller`. Max' Pick springt über `goToData()` zum Top Seller — derselbe
  Weg wie die Pfeile, deshalb erscheint Top Seller auch beim normalen Blättern.
- ~~**MOTO DEALS** mit sechs Karten: drei Detroit, drei New York, je 6,90 €.~~
  **Überholt am 09.09.2026** — vollständig ersetzt durch die MOTO MENÜS, siehe Abschnitt 15.
- **Vorladen** der Stückbilder: einmal ruhig eine Sekunde nach `load`, zusätzlich sobald
  jemand den Umschalter ansteuert. Gemessen sind nach dem Klick alle Slides sofort da.

### 14.3 Die 20 Stückpizza-Bilder

`assets/images/slice-<id>.png` (Detroit) und `slice-ny-<id>.png` (New York), je zehn.
Quelle sind echte Stück-Fotos aus `~/Desktop/moto/Moto pizza/`; die Originale dort sind
unangetastet.

**Nicht erneut „optimieren" oder neu freistellen — der Stand ist freigegeben.**

**Nachtrag 08.09.2026, Commit `c5c0239`:** An einigen Konturen standen noch helle
Reste des Studiohintergrunds. Getrennt wird seither über das **Verhältnis** von
Kanalspanne zu Helligkeit statt über die absolute Sättigung — gemessen liegt der
Schatten bei 6 %, die Kruste bei 18 %, und das bleibt auch dort gültig, wo der
Schatten zur Auflagekante hin dunkler wird und eine absolute Schwelle ihn für Pizza
hält. Entfernt wird davon nur, was mit dem Bildrand zusammenhängt, damit helle
Stellen mitten auf der Pizza (Parmesan, Ricotta, helle Sauce) unberührt bleiben.
Helle Randpixel über alle 20 Bilder: von 4.017 auf 31. Leinwand, Flächennormierung
und Mittelpunkt sind dabei unverändert geblieben.

Wie sie entstanden sind, falls es je wiederholt werden muss:

1. **Freigestellt** wird über die Pizza, nicht über den Hintergrund. Der Weg über den
   Hintergrund scheitert am Studioschatten: er ist neutral wie der Hintergrund, seine
   weiche Auslaufkante aber texturiert — je nach Kriterium bleibt ein grauer Saum stehen
   oder heller Käse am Slice-Rand wird weggeschnitten. Die Pizza ist dagegen eindeutig:
   entweder farbig (Kruste, Sauce, Belag) oder hell **und** texturiert (Käse, Ricotta).
   Gemessen liegt die lokale Standardabweichung des Hintergrunds bei 0,7, die der
   Pizzaoberfläche bei 15,6.
2. **Kantenreinigung.** Die Weichzeichnung der Maske macht Pixel außerhalb der Kontur
   halbtransparent — das sind Hintergrund und Schatten, daher der helle Saum. Die weiche
   Kante sitzt deshalb auf echtem Pizzarand, und die Farbe der Randpixel kommt aus sechs
   Pixel Tiefe. Mit der Farbe direkt vom Rand bleibt der Saum bestehen, dort liegen schon
   Mischpixel (gemessen 255, 255, 250).
3. **Einheitliche Leinwand** 1500 × 1000 für alle 20, skaliert über die **Fläche** der
   Pizza statt über die Bounding-Box — ein Dreieck und ein Quadrat mit gleich hoher Box
   wirken sonst unterschiedlich groß. Flächenabweichung über alle 20: unter 0,2 %.

Weil die Einheitlichkeit damit in den Dateien liegt, braucht das CSS **keine Sonderregel
pro Variante**. Eine frühere Lösung über `--bild-max-h` wurde wieder entfernt; sie darf
nicht zurückkommen.

### 14.4 Live-Prüfung am 08.09.2026

Auf motopizza.de selbst geprüft, nicht lokal:

| Prüfpunkt | Ergebnis |
|---|---|
| Alle vier Kombinationen, je 10 Slides | **40 / 40 fehlerfrei** |
| Zuordnung Pizza 01 → Stück 01 | durchgehend korrekt |
| Detroit Stückpizza, gerenderte Bildbox | 654 × 436 bei allen zehn |
| New York Stückpizza, gerenderte Bildbox | 704 × 469 bei allen zehn |
| Alle 40 Karussellbilder | HTTP 200, keins fehlt |
| Kaputte Bilder | 0 |
| Helle Ränder / abgeschnittene Pizzen | keine, auf Pink und auf Blau geprüft |
| Horizontaler Overflow Desktop + Mobile | 0 |
| Konsolenfehler | keine |

### 14.5 Nicht verändern

Detroit- und New-York-Karussell samt Bewegung, Pfeilen, Loop, Easing und Nummerierung ·
die 20 Stückbilder und die 20 Ganzpizza-Bilder · Namen, Zutaten, Allergene, Reihenfolge ·
alle Preise · MAX' PICK und TOP SELLER · MOTO MENÜS (Abschnitt 15) · Dessert · Getränke · Galerie ·
Navigation · Hero · die Marquee-Zeile „FRISCH AUS DEM DURCHLAUFOFEN".

### 14.6 Arbeitsweise, die sich bewährt hat

Lokale Vorschau nach jeder CSS- oder JS-Änderung auf einem **neuen Port** starten, sonst
liefert der Browser Zwischenstände aus dem Cache. Deployt wird ausschließlich über
`git push origin main`; Netlify baut selbst.

---

## 15. AKTUELLER STAND — live geprüft am 09.09.2026

**Live auf motopizza.de:** Commit `327805a` „MOTO DEALS durch die acht MOTO Menues ersetzt".
Vorgänger: `c5c0239` (Kantenkorrektur der Stückbilder, 20-%-Eröffnungsdeal aus der Hero
entfernt) und `e76fdaf`. Working Tree sauber, `main` und `origin/main` gleichauf.

Deployment lief über den bestehenden Weg: `git push origin main`, Netlify baut selbst.
Die neue Fassung war rund 20 Sekunden nach dem Push ausgeliefert. An Deployment-Konfiguration,
Branches, Domain und DNS wurde nichts geändert.

### 15.1 Die MOTO-MENÜS-Sektion

Steht zwischen Speisekarte und Dessert — **exakt an der Stelle der früheren MOTO DEALS**.
Reihenfolge der Seite: `#menu` → `#menues` → `#snacks` (Dessert / MO MISU) → `#drinks` → …

Aufbau: Eyebrow-Pille „DEIN MOTO · DEIN MENÜ", Titel **MOTO** (pink) **MENÜS** (blau),
Unterzeile „Mehr MOTO. Mehr Geschmack.", darunter der Menü-Carousel mit Zähler 01/08 und
acht Punkten. Sektionsgrund, Typografie und die gestrichelten Bögen sind dieselben wie
zuvor bei den Deals, damit die Sektion an ihrem Platz nicht wie ein Fremdkörper wirkt.

### 15.2 Die acht Menüs — Reihenfolge, Preise, Bilddateien

> **Bilder und Inhalt von Menü 8 sind seit 21.09.2026 überholt — siehe Abschnitt 16.**
> Die Dateinamen sind gleich geblieben, dahinter stecken jetzt andere Motive. Die
> UUID-Zuordnung unten gilt nur noch für die Git-Historie bis `e3ae9d2`.

Reihenfolge in `MOTO_MENUES` (`data/menu.js`) = Anzeigereihenfolge.

| Nr | Name | Inhalt | Preis | Bilddatei in `assets/images/` |
|---|---|---|---|---|
| 1 | MOTO Solo | 1× Detroit Pizza 25 × 25 cm + 1× Getränk 0,33 l | ab 16,90 € | `menue-1-moto-solo.png` |
| 2 | MOTO Full Tank | 1× Detroit Pizza + 1× Getränk + 1× MO MISU | ab 20,90 € | `menue-2-moto-full-tank.png` |
| 3 | MOTO Double | 2× Detroit Pizza + 2× Getränke | ab 31,90 € | `menue-3-moto-double.png` |
| 4 | MOTO Date Night | 2× Detroit Pizza + 2× Getränke + 1× MO MISU | ab 35,90 € | `menue-4-moto-date-night.png` |
| 5 | MOTO Crew | 3× Detroit Pizza + 3× Getränke + 2× MO MISU | ab 49,90 € | `menue-5-moto-crew.png` |
| 6 | MOTO Family | 4× Detroit Pizza + 4× Getränke + 2× MO MISU | ab 64,90 € | `menue-6-moto-family.png` |
| **7** | **NY Solo** | 1× New York Style Pizza 45 cm + 1× Getränk | ab 19,90 € | `menue-7-ny-solo.png` |
| **8** | **NY Full Tank** | 1× New York Style Pizza 45 cm + 2× Getränke + 1× MO MISU | ab 24,90 € | `menue-8-ny-full-tank.png` |

Menü 1–6 sind Detroit Style (25 × 25 cm), **Menü 7 und 8 New York Style (45 cm, rund)**.
Der Unterschied erscheint als kleiner Chip in der Bildunterschrift; es bleibt **eine**
gemeinsame Sektion, keine zweite New-York-Sektion.

Die Motive kamen fertig gestaltet vom Nutzer aus `~/Desktop/moto/Moto pizza/` (dort unter
UUID-Namen abgelegt, siehe unten) und wurden **byte-identisch** ins Projekt kopiert —
nichts generiert, freigestellt, zugeschnitten oder umkodiert. **Sie sind final und dürfen
nicht bearbeitet werden.**

| im Projekt | Original im Quellordner |
|---|---|
| `menue-1-moto-solo.png` | `5DAA11CD-DD68-46C3-BBA5-34ADE31B5065.PNG` |
| `menue-2-moto-full-tank.png` | `F6AD58BF-A4D1-40AB-85C7-C39AC531E342.PNG` |
| `menue-3-moto-double.png` | `33B91065-0BAD-44E6-B624-2B5C3B16A084.PNG` |
| `menue-4-moto-date-night.png` | `ACF6A3F0-CD8B-41EE-89B7-59664F1A4C39.PNG` |
| `menue-5-moto-crew.png` | `C5DC9DE3-9817-4ACB-8B5E-DD9C6C66A887.PNG` |
| `menue-6-moto-family.png` | `18CF95B4-3867-4362-92FE-7A4937AC24AF.PNG` |
| `menue-7-ny-solo.png` | `05A9E18E-FD7D-41D5-A336-940CAA914D73.PNG` |
| `menue-8-ny-full-tank.png` | `9095E32A-D071-4941-BC78-6F01F27EFA25.PNG` |

Sieben Motive sind 1254 × 1254 px, **Menü 7 als einziges 1370 × 1148 px**. Die echten Maße
stehen als `bw`/`bh` in den Daten und als `width`/`height` im Markup, damit der Browser den
Platz vor dem Laden kennt. Zusammen wiegen die acht rund 19 MB; sie laden verzögert
(`loading="lazy"`), die Startseite wird davon nicht langsamer. Eine WebP-Fassung wäre etwa
zehnmal kleiner, wurde aber bewusst **nicht** erzeugt, weil die Motive final sind.

### 15.3 Entfernt: MOTO DEALS

Vollständig entfernt, nicht versteckt und nicht deaktiviert:

- `index.html`: die gesamte `<section class="deals" id="deals">`
- `data/menu.js`: die Liste `MOTO_DEALS` (sechs Einträge à 6,90 €)
- `js/main.js`: `initDeals()` samt Aufruf
- `css/style.css`: der komplette `.deals` / `.deal-card`-Block
- `assets/images/`: die sechs Bilder `deal-frico.png`, `deal-pepperoniking.png`,
  `deal-beeflover.png`, `deal-ny-frico.png`, `deal-ny-pepperoniking.png`,
  `deal-ny-beeflover.png` (zusammen rund 9,6 MB)

Im Code gibt es keine Restklasse und keinen Restverweis mehr; live liefern alle sechs
Bildpfade HTTP 404. **Die Dateien stecken weiterhin in der Git-Historie** (bis `c5c0239`)
und wären über `git checkout c5c0239 -- assets/images/deal-...` zurückholbar.

### 15.4 Wie der Carousel funktioniert

Derselbe Transport wie zuvor bei den Deals: **CSS `scroll-snap`**, keine Bibliothek.
Wischen, Trägheit, Trackpad, Shift-Wheel, Pfeiltasten und Scrollbar kommen damit vom
Browser, und weil die Karten *innerhalb* der Bahn scrollen, kann die Seite selbst nie eine
Querscrollbar bekommen.

Ein Unterschied zu den Deals: dort lagen mehrere Karten nebeneinander und die Bahn rastete
**links** ein. Ein Menü ist ein ganzes Werbemotiv und bekommt die Bühne für sich — die
Karten rasten deshalb **mittig** ein (`scroll-snap-align: center`), links und rechts schauen
die Nachbarn an. Damit auch die erste und die letzte Karte in die Mitte fahren können, ist
das seitliche Polster der Bahn `max(var(--pad), (100% − var(--karte)) / 2)`.

Zwei Fallen, die dabei aufgetreten sind und nicht zurückkehren dürfen:

1. **`--karte` muss absolut sein, nicht in Prozent.** Das mittige Polster wird aus dieser
   Breite berechnet; eine Prozentangabe löst sich gegen die dadurch bereits verkleinerte
   Innenbreite auf — die Karte schrumpft sich selbst. Gemessen kamen so 240 px statt
   560 px heraus. Deshalb `vw` mit `min()`: 72vw mobil, `min(58vw, 470px)` ab 620 px,
   `min(56vw, 560px)` ab 900 px, `min(48vw, 680px)` ab 1180 px.
2. **Position über `getBoundingClientRect()`, nicht über `offsetLeft`.** `offsetLeft` zählt
   ab dem positionierten Vorfahren und weiß nichts von der Scrollposition der Bahn; die
   Mitte läge je nach Scrollstand woanders. Der Versatz zwischen Kartenmitte und Bahnmitte
   ist dagegen immer genau die Strecke, die noch zu scrollen ist.

Kein Autoplay. Die Fokuskarte ist ab 900 px leicht vergrößert (`scale(1)` gegen `0.94`),
bei `prefers-reduced-motion` entfällt jede Transition.

### 15.5 Warum die Motive nie beschnitten werden

Die Motive tragen MOTO-Logo, Menünummer, Namen, Produkte, Preis und Kleingedrucktes
bereits selbst. Die Karte gibt deshalb **nur die Breite** vor, die Höhe folgt dem
Seitenverhältnis des Bildes (`width: 100%; height: auto`). Kein `object-fit: cover`, kein
festes `aspect-ratio` — sonst würde Menü 7 als einziges nicht quadratisches Motiv entweder
beschnitten oder mit Balken versehen. Geprüft: dargestelltes und natürliches
Seitenverhältnis stimmen bei allen acht überein.

Darunter steht bewusst nur **eine schmale Zeile** (Nummer, Name, Stil, Preis). Alles
Weitere ein zweites Mal danebenzuschreiben hätte die Sektion nur zugestellt. Der
Alternativtext des Bildes nennt dagegen den vollen Inhalt, damit Vorlesen und Bildausfall
dieselbe Information liefern wie das Motiv.

### 15.6 Live-Prüfung am 09.09.2026

Auf motopizza.de selbst geprüft, nicht lokal:

| Prüfpunkt | Ergebnis |
|---|---|
| Sektion `#menues` vorhanden, `#deals` verschwunden | ✓ |
| Acht Menüs, Reihenfolge, Namen, Preise, Bilddateien | **8 / 8 korrekt** |
| Menü 7 = NY Solo, Menü 8 = NY Full Tank | ✓ |
| Die acht Motive live gegen die lokalen Dateien (MD5) | **8 / 8 byte-identisch** |
| Alle acht Bilder geladen | ✓ |
| Alte `deal-*.png` | **6 × HTTP 404** |
| `MOTO_DEALS` in den Live-Daten | nicht mehr vorhanden |
| Desktop 1440 / Tablet 834 / Mobile 390 — Kartenbreite | 680 / 470 / 281 px |
| Pfeil rechts bis 08/08, dort deaktiviert | ✓ auf allen drei |
| Pfeil links zurück auf 01/08, dort deaktiviert | ✓ auf allen drei |
| Punkt 7 springt exakt auf NY Solo | ✓ Abweichung 0 px |
| Karten überlappen | nein |
| Horizontaler Seiten-Overflow | 0, auch bei 320 px |
| Konsolenfehler | keine |
| Beide Pizza-Karussells und Dessert weiterhin da | ✓ |

### 15.7 Nicht verändern

Zusätzlich zu Abschnitt 14.5:

Die acht Aktionsmotive — **weder bearbeiten, freistellen, zuschneiden, umkodieren noch
ersetzen** · Reihenfolge, Namen, Inhalte und Preise der acht Menüs · die Position der
Sektion zwischen Speisekarte und Dessert · die mittige Rastung und die absolute
Kartenbreite (siehe die beiden Fallen in 15.4) · dass Höhe dem Bildseitenverhältnis folgt.

Die MOTO-MENÜS-Sektion ist **eine** Sektion. Menü 7 und 8 bekommen keine eigene.


---

## 16. AKTUELLER STAND — live geprüft am 21.09.2026

**Live auf motopizza.de:** Commit `2ba65a3` „MOTO Menues: neue Produktfreisteller,
Beschreibung und Inhalt auf der Karte". Vorgänger `e3ae9d2` (nur HANDOVER) und `327805a`.
Deployment über `git push origin main`, Netlify baut selbst; live nach rund 20 Sekunden.
Keine Änderung an Konfiguration, Branches, Domain.

### 16.1 Was sich gegenüber Abschnitt 15 geändert hat

Die acht Menübilder sind ausgetauscht. Die bisherigen Motive waren fertig gestaltete
Werbebilder mit Menünummer, Namen und Preis im Bild. Die neuen sind **reine
Produktfreisteller auf Weiss, ohne Text** — Pizzen, Dosen und MO-MISU-Boxen in genau der
Anzahl des Menüs. Alle acht **1536 × 1024** (3:2), vorher 1254 × 1254 bzw. 1370 × 1148.

Weil das Bild nichts mehr beschriftet, **trägt jetzt die Karte die Information**, in der
Lesereihenfolge **Bild → Name → Beschreibung → Inhalt → Preis**. Neu in `MOTO_MENUES` ist
das Feld `desc` (ein Satz im MOTO-Ton); die schmale Bildunterschrift aus Abschnitt 15.5 ist
durch den Kartenkörper `.menue-card__body` ersetzt. Carousel, Pfeile, Punkte, Zähler,
Scroll-Snap, Drag und die beiden Fallen aus 15.4 sind unverändert.

**Menü 8 hat einen neuen Inhalt:** 2× New York Style Pizza (vorher 1×), 2× Getränke,
1× MO MISU — auf Vorgabe des Nutzers, Preis unverändert 24,90 €. Das neue Bild zeigt zwei
runde Pizzen. Die übrigen sieben Inhalte sind gleich geblieben, nur die Formulierung ist
„deiner Wahl" statt „0,33 l".

### 16.2 Die acht Menüs — Stand 21.09.2026

Dateinamen sind gleich geblieben; die Zuordnung zu den Originalen ist neu. Zugeordnet
wurde nach den **sichtbaren Mengen** auf dem Bild, nicht nach Dateinamen.

| Nr | Name | Inhalt | Preis | Datei | Original in `~/Desktop/moto/Moto pizza/` |
|---|---|---|---|---|---|
| 1 | MOTO Solo | 1× Detroit Pizza + 1× Getränk | ab 16,90 € | `menue-1-moto-solo.png` | `AE9CBC87-1AF1-4CD9-835C-C959C00F0093.PNG` |
| 2 | MOTO Full Tank | 1× Detroit + 1× Getränk + 1× MO MISU | ab 20,90 € | `menue-2-moto-full-tank.png` | `0E95C14B-CE70-4ECA-9642-9CC24525029F.PNG` |
| 3 | MOTO Double | 2× Detroit + 2× Getränke | ab 31,90 € | `menue-3-moto-double.png` | `7049F9D0-AC4B-4372-B29B-6DA22C4D39DD.PNG` |
| 4 | MOTO Date Night | 2× Detroit + 2× Getränke + 1× MO MISU | ab 35,90 € | `menue-4-moto-date-night.png` | `E2157927-0176-4528-AC04-D87A266552B9.PNG` |
| 5 | MOTO Crew | 3× Detroit + 3× Getränke + 2× MO MISU | ab 49,90 € | `menue-5-moto-crew.png` | `C29E96DB-F6FA-4077-A011-509DF36CD428.PNG` |
| 6 | MOTO Family | 4× Detroit + 4× Getränke + 2× MO MISU | ab 64,90 € | `menue-6-moto-family.png` | `303261ED-148A-4CDC-B3DF-CF370D04F845.PNG` |
| **7** | **NY Solo** | 1× New York 45 cm + 1× Getränk | ab 19,90 € | `menue-7-ny-solo.png` | `56AE09C6-53C4-4F50-B0E3-3E4D816DFF07.PNG` |
| **8** | **NY Full Tank** | **2×** New York 45 cm + 2× Getränke + 1× MO MISU | ab 24,90 € | `menue-8-ny-full-tank.png` | `FEA6F5BF-A93B-483C-9B9F-A804DF721898.PNG` |

Alle acht byte-identisch kopiert (MD5 geprüft) — nichts generiert, skaliert oder
umkodiert. **Sie sind final und dürfen nicht bearbeitet werden.** Die vorherigen Motive
stecken in der Git-Historie bis `e3ae9d2`.

Die acht Beschreibungen stehen in `data/menu.js` unter `desc`. Regel: ein Satz, MOTO-Ton,
nur nennen, was im Menü enthalten ist — nichts erfinden. „MOTO" darin wird über
`withMotoMark()` zum pinken Schriftzug.

### 16.3 Die Karte

```
.menue-card
  .menue-card__media   img 1536×1024, width:100%, height:auto — nie beschneiden
  .menue-card__body
    .menue-card__meta  „Menü 01" · Stil-Chip
    h3.menue-card__name
    p.menue-card__desc
    ul.menue-card__items  (pinker Strich statt Punkt)
    p.menue-card__price   margin-top:auto → gemeinsame Grundlinie
```

Das Bild ist ein Freisteller auf Weiss und füllt die Kartenbreite; die Höhe folgt dem
Seitenverhältnis. Kein `object-fit: cover`, kein festes `aspect-ratio`. Der Kartenkörper
ist vom Bild durch die gestrichelte blaue Linie getrennt, die auch die Deals schon nutzten.
Kartenhöhe auf dem Desktop rund 750 px, die Sektion damit höher als ein Viewport — gewollt.

### 16.4 Live-Prüfung am 21.09.2026

Auf motopizza.de selbst geprüft, Desktop 1440 / Tablet 834 / Mobile 390:

| Prüfpunkt | Ergebnis |
|---|---|
| `css/style.css`, `js/main.js`, `data/menu.js`, 8 Motive live = lokal (MD5) | **11 / 11 identisch** |
| 8 Bilder geladen, alle 1536 × 1024 | ✓ |
| Reihenfolge, Beschreibungen, Inhalte, Preise | ✓ alle acht |
| Bild beschnitten oder verzerrt | nein |
| Pfeile bis 08/08 und zurück, Endzustände deaktiviert | ✓ alle drei |
| Punkt 7 → NY Solo exakt mittig | ✓ 0 px |
| Karten überlappen / horizontaler Overflow | nein / 0 |
| Konsolenfehler | keine |
| Pizza-Karussells und Dessert unverändert | ✓ |

### 16.5 Nicht verändern

Zusätzlich zu 14.5 und 15.7: die acht Freisteller · das Feld `desc` und die Reihenfolge
Bild → Name → Beschreibung → Inhalt → Preis · der Inhalt von Menü 8 mit zwei Pizzen (vom
Nutzer so vorgegeben) · alle Preise.

---

## 17. AKTUELLER STAND — live geprüft am 07.10.2026

**Live auf motopizza.de:** Commit `04923f8`. Davor `a3b3b89` (neue MO-MISU-Bilder
und Sortennamen) und `0e95079` (New-York-Stückbilder). Deployment über
`git push origin main`, Netlify baut selbst; live nach rund 20 Sekunden.

### 17.1 Die sechs MO-MISU-Sorten

Die Dessert-Sektion (`#snacks`, `MOTO_SNACKS` in `data/menu.js`) führt sechs Sorten.
Die Namen stammen vom Aufdruck der fertigen Verpackungen und sind final; die früheren
Bezeichnungen **Lotus, Oreo, Dubai Schokolade und „Salted Caramel & Schokolade" sind
abgelöst und dürfen nicht zurückkommen.**

| # | Sorte | Preis | Datei | Original in `~/Desktop/moto/Moto pizza/` |
|---|---|---|---|---|
| 1 | Classic Tiramisu | 5,90 € | `snack-misu-classic.png` | `577e09cc-…` |
| 2 | Dark-Cookies Tiramisu | 5,90 € | `snack-misu-dark-cookies.png` | `EA906F4E-…` |
| 3 | Golden-Biskuit Tiramisu | 5,90 € | `snack-misu-golden-biskuit.png` | `7442c2b1-…` |
| 4 | Pistachio-Tiramisu | 5,90 € | `snack-misu-pistachio.png` | `88e3f623-…` |
| 5 | Chocolate Tiramisu | 5,90 € | `snack-misu-chocolate.png` | `f9d8f1c6-…` |
| 6 | Salted-Caramel Tiramisu | 5,90 € | `snack-misu-salted-caramel.png` | `8e751f7b-…` |

Allergencode **B** nur bei Pistachio; alle sechs tragen weiterhin
`allergensPending: true`, die Angaben sind also noch nicht bestätigt.

**Dark-Cookies kam in vier Fassungen.** Verwendet ist die letzte,
`EA906F4E-F33D-4099-B06A-5442B4650FF8.PNG` (Kartonverhältnis 1,261). Sie bringt
eigenes Alpha mit und wird deshalb **nicht neu freigestellt**, sondern nur auf die
Kontur zugeschnitten. Die drei Vorgänger nicht mehr verwenden:
`89bc7078-…` (schwarzer Grund, Verhältnis 1,50), `D6CC296E-…` (eingebranntes
Schachbrett, **kein** Alphakanal, 1,507) und `4D7261A5-…` (1,267).

### 17.2 Freistellen

Der Studiohintergrund der fünf JPG-Originale ist praktisch reines Schwarz, **die
Verpackungen enthalten aber selbst Pixel mit Wert 0** — eine Helligkeitsschwelle
allein stanzt Löcher in den Karton. Als Karton gilt deshalb, was **hell ODER
texturiert** ist; davon die größte zusammenhängende Fläche, Löcher gefüllt. Dunkle
Stellen im Inneren sind damit strukturell geschützt, auch bei der schwarzen
Dark-Cookies-Packung. Die Alphakante liegt 1 px weiter innen und die Randfarbe kommt
aus dem Inneren — sonst bleibt auf dem hellen Kartenhintergrund ein dunkler Saum.

Dark-Cookies wird **nicht** neu freigestellt: die Datei bringt ihr Alpha mit und wird
nur auf die Kontur zugeschnitten.

### 17.3 Größe — über die Diagonale, nicht über die Breite

Alle sechs liegen auf derselben Leinwand **1200 × 900** (4:3 wie die Medienbox der
Produktkarte), Mittelpunkt bei allen **599/449**.

Normalisiert wird über die **Diagonale der sichtbaren Kontur**. Der Weg dorthin, damit
er nicht erneut durchlaufen wird:

- **Gleiche Fläche** → Breiten- und Höhenspanne je rund 7,9 %.
- **Gleiche Breite** → 0 % Breite, aber **11,3 % Höhe**; der flachste Karton wirkte
  dadurch kleiner. Das war der gemeldete Fehler.
- **Gleiche Diagonale** → **4,4 % Breite und 6,6 % Höhe**, in beiden Maßen besser als
  die anderen beiden.

Gemessen wird immer die **Bounding-Box der sichtbaren Pixel**, nie die Dateigröße —
unterschiedlich viel transparenter Rand ergäbe sonst trotz gleicher Datei
unterschiedlich große Kartons.

Gleiche Breite **und** gleiche Höhe sind nicht erreichbar: dafür müssten die
Seitenverhältnisse identisch sein (sie liegen bei 1,151 bis 1,281), und verzerrt wird
nichts. Wer das will, braucht neue Fotos aus identischem Winkel.

### 17.4 Live-Prüfung am 07.10.2026

| Prüfpunkt | Ergebnis |
|---|---|
| 6 Bilder live = lokal (MD5) | **6 / 6 identisch**, zuletzt geprüft zu `d10608a` |
| Leinwand aller sechs | 1200 × 900 |
| Sichtbare Breite / Höhe, Spanne | 4,4 % / 6,6 % |
| Mittelpunkt | bei allen 599/449 |
| `object-fit: contain`, kein Zuschnitt, keine Verzerrung | ✓ |
| Sortennamen im Live-DOM | alle sechs korrekt |
| Desktop 1440 / Mobile 390 | ✓ |
| Horizontaler Overflow / Console Errors | keiner / keine |
| Pizza-Karussells (2), MOTO MENÜS (8), Getränke (8) | unverändert |

### 17.5 Offen

Die fünf alten Sortendateien `snack-misu-oreo.png`, `-lotus.png`, `-pistazie.png`,
`-saltedcaramel.png` und `-dubai.png` werden nirgends mehr referenziert, liegen aber
noch im Repo und sind live abrufbar (rund 2,9 MB). Löschen ist beim Nutzer angefragt
und noch nicht entschieden.

---

## 18. AKTUELLER STAND — live geprüft am 03.12.2026

### 18.1 Projektordner neu, zweite Kopie vorhanden

Der Ordner wurde aus GitHub wiederhergestellt und liegt jetzt unter
`/Users/efeelbagli/Desktop/MOTO/moto-pizza-demo` — **`MOTO` wird grossgeschrieben.**

Es existiert eine **zweite Arbeitskopie** unter `/Users/efeelbagli/Desktop/moto-pizza-demo`
(ohne `MOTO`-Elternordner) auf demselben Commit. Vor dem Arbeiten pruefen, in welcher
man sich befindet; gearbeitet wird in der ersten.

### 18.2 Die 20 New-York-Bilder neu aus 2048-px-Quellen

Alle zehn ganzen New-York-Pizzen und alle zehn Stuecke wurden ersetzt. Quelle war ein
Satz von 20 Dateien à 2048 × 2048 px mit **fertigem Alphakanal**.

**„- S" im Dateinamen heisst Slice, nicht Size.** Der Satz enthaelt je Sorte beide
Formen, gemessen am Fuellgrad der Bounding-Box: `X.png` liegt bei 78 % (Ellipse, ganze
Pizza), `X - S.png` bei 47 bis 53 % (Dreieck, Stueck). Zuordnung deshalb:

| Quelle | Ziel |
|---|---|
| `<Name>.png` | `pizza-ny-<id>.png` |
| `<Name> - S.png` | `slice-ny-<id>.png` |

Namen im Quellsatz: Moto, Pepperoni King, Beef Lover, Honey Inferno, Big Hog,
Lemon Shrimp, Creme de Poulet, Root, Plant, Frico.

**Nicht neu freistellen** — die Alphakanäle der Quellen sind unveraendert uebernommen.
Skaliert wird genau **einmal** mit LANCZOS direkt aus dem 2048er-Original.

### 18.3 Groesse — zwei Formen, zwei Maassstaebe

- **Ganze Pizzen** sind Kreise in leichter Aufsicht. Der echte Groessenvergleich ist der
  DURCHMESSER, also die sichtbare Breite; die Hoehe ist nur die perspektivisch
  verkuerzte Achse. Alle zehn: **1440 px sichtbare Breite**, Leinwand **1440 × 1060**,
  mittig. Die Leinwand ist waagerecht randlos, damit die Pizza so gross rendert wie der
  bisherige enge Beschnitt — `.selector__frame img` ist breitenbegrenzt
  (`max-width: 98%`), ein Seitenrand in der Datei verkleinerte die Pizza sonst.
- **Stuecke** sind Dreiecke in unterschiedlicher Drehung; die Bounding-Box sagt dort
  wenig. Normalisiert ueber die **Flaeche**, Zielwert 442816 wie beim bisherigen Satz,
  Leinwand **1500 × 1000**, mittig.

`slice-ny-bighog` hat eine echte Luecke von 226 px — der Zwischenraum in einer
Belagsschlaufe, die ueber die Kante schwingt. Im Original ebenso vorhanden (551 px).
**Nicht fuellen.**

### 18.4 Hochaufloeste Quellen liegen ausserhalb des Repos

`/Users/efeelbagli/Desktop/MOTO/MOTO-Originalbilder/` enthaelt die beiden Quellordner
(zusammen 168 MB). Sie lagen zunaechst unter `assets/images/` und waeren damit ins Repo
und auf Netlify gelangt. **Grosse Quelldateien gehoeren nie unter `assets/`** — alles
dort wird ausgeliefert.

### 18.5 Detroit-Ganzpizzen aus den 2200-px-Quellen

Am selben Tag wurden auch die zehn **ganzen Detroit-Pizzen** ersetzt. Quelle:
`2200x1368 PX Trasparent` mit zehn Dateien à 2200 × 1368 px und fertigem Alphakanal,
Namen in Grossbuchstaben (MOTO_, PEPPERONI KING, BEEF LOVER, HONEY INFERNO, BIG HOG,
LEMON SHRIMP, CREME DE POULET, ROOT, PLANT, FRICO) — eindeutig den zehn Sorten
zuzuordnen.

**Nur die ganzen Pizzen.** Anders als beim New-York-Satz enthaelt der Ordner keine
Stueck-Varianten; `slice-<id>.png` bleibt unveraendert.

Detroit-Pizzen sind rechteckige Bleche in Schraegsicht. Der Groessenvergleich ist die
lange Kante, also die sichtbare **Breite** — so rendert das Karussell ohnehin
(breitenbegrenzt ueber `max-width: 98%`). Alle zehn: **1866 px sichtbare Breite** auf
Leinwand **1926 × 1011**, mittig.

Der Rand ist derselbe Anteil wie beim bisherigen Satz: dort waren 1066 von 1100
Leinwandbreite sichtbar, also 96,9 %, und genau dieser Anteil ist uebernommen. Damit
rendert die Pizza exakt so gross wie zuvor. **Ein groesserer Rand verkleinert die
Pizza, ein fehlender drueckt ihre Ecken an die Leinwandkante.**

Die Skalierungsfaktoren liegen zwischen 0,989 und 1,011 — praktisch kein Resampling.
Die neuen Fotos sind flacher aufgenommen als die alten: Seitenverhaeltnis 1,904 bis
1,985 statt zuvor einheitlich 1,69. Bei gleicher Breite unterscheiden sich die Hoehen
deshalb um 4,2 %; verzerrt wird nichts.

Kleine Luecken in einigen Dateien (8 bis 951 px) sind echte Zwischenraeume zwischen
Belagstuecken am Rand, im Original ebenso vorhanden. **Nicht fuellen.**

Quellordner gesichert unter `~/Desktop/MOTO/MOTO-Originalbilder/2200x1368  PX Trasparent`
(29 MB), nicht im Repo.

### 18.6 Live-Pruefung am 03.12.2026

| Pruefpunkt | Ergebnis |
|---|---|
| 20 Bilder live = lokal (MD5) | siehe Abschlussbericht des Laufs |
| Ganze Pizzen, sichtbare Breite | 618,6 px bei allen zehn, Spanne **0,0 %** (vorher 2,2 %) |
| Stuecke, Flaechenspanne | **0,2 %**; Breitenspanne 6,4 % (vorher 12 %) |
| Mittlere Karte beschnitten | nie, bei 1440 / 834 / 390 |
| Horizontaler Overflow / Console Errors | keiner / keine |
| Detroit ganze Pizzen, sichtbare Breite | 613,8 px bei allen zehn, Spanne **0,00 %** |
| Detroit Stueckpizzen | unveraendert |
| MOTO MENUES (8), MO MISU (6), Getraenke (8) | unveraendert |

### 18.7 Standortadresse geändert am 03.12.2026

Alt: `Cuvrystraße 49, 10997 Berlin` → neu: **`Chausseestraße 2, 10115 Berlin`**

Die Adresse steht an genau **drei** Stellen im Projekt:

| Datei | Stelle |
|---|---|
| `index.html` | Zeile ~653, `order__row` im Bereich HUNGER? HOL DIR MOTO. |
| `faq.html` | Zeile ~83, Antwort auf die Standortfrage |
| `data/menu.js` | `MOTO_INFO.address` |

Geschrieben wird sie an allen drei Stellen mit **Komma**, nicht mit Trennpunkt.
Die erste Fassung nutzte `Chausseestraße 2 · 10115 Berlin`; das wurde am selben Tag
auf Wunsch zum Komma korrigiert.

**`MOTO_INFO` wird von keinem Skript ausgelesen** — es spiegelt nur, was in
`index.html` fest steht. Beim Ändern beide Stellen anfassen, sonst driften sie
auseinander.

Was es im Projekt **nicht** gibt und deshalb nicht angepasst werden musste: keine
Google-Maps- oder Routenlinks, keine strukturierten Daten (kein JSON-LD, kein
`PostalAddress`), keine Geo-Metatags, keine Adresse im Footer (nur Logo und
Copyright-Zeile), keine Adresse auf der Allergene-, Karriere- oder
Dein-Store-Seite.

Die Telefonnummer (`030 000 000 00`) blieb unverändert.

**Lieferzone:** die angezeigte Postleitzahl wurde von `PLZ 10101` auf **`PLZ 10115`**
geändert — an zwei Stellen, `index.html` (`order__row` Lieferzone) und
`MOTO_INFO.deliveryZip`. Das ist reine Anzeige; **am tatsächlichen Liefergebiet wurde
nichts geändert**, dafür gibt es im Projekt ohnehin keine Logik. Die FAQ nennt keine
konkrete Postleitzahl, sondern verweist auf den Standortbereich — dort war nichts
anzupassen.


---

## 19. AKTUELLER STAND — live geprüft am 19.12.2026

Fünf Änderungen an einem Tag, gemeinsam veröffentlicht. Commit `3c71e6b`.

### 19.1 Woher die Preise kommen

Alle Preise dieses Tages stammen aus **einer** Quelle: der Excel-Datei
`~/Desktop/MOTO/MOTO Onlien  Speisekarte.xlsx` (Schreibweise im Original, mit Tippfehler
und doppeltem Leerzeichen). Sie liegt **außerhalb** des Projektordners, eine Ebene über
`moto-pizza-demo`, und ist nicht im Repo.

Sie enthält: Detroit-Preise je Sorte, New-York-Preise je Sorte, die vier Delivery Deals,
die Getränke und die Desserts. **Keine Stückpizzapreise** — das deckt sich damit, dass
die Verkaufsform entfallen ist.

Aus der Excel wurden ausschließlich **Preise** übernommen. Ihre Produktbeschreibungen
weichen stellenweise von denen der Website ab; maßgeblich bleiben die Texte in
`data/menu.js`.

### 19.2 Stückpizza abgeschafft — die Preiskarte ist kein Schalter mehr

Online gibt es nur noch ganze Pizzen. Was das im Code bedeutet:

| | vorher | jetzt |
|---|---|---|
| Preiskästen je Karussell | 2 (Ganze Pizza / Stückpizza) | **1**, mittig unter der Beschreibung |
| Element | `<button role="radio">` in einer Radiogroup | `<div>`, kein `role`, kein `tabindex` |
| Bildstrecken je Karussell | 2 (`pizza-` / `slice-`) | **1** (`pizza-` bzw. `pizza-ny-`) |
| Vorladen der zweiten Strecke | `vorladen()` + `setVariante()` | ersatzlos entfernt |

`initPizzaStyles()` nimmt **keine Karussells mehr entgegen** und läuft jetzt **VOR**
`initPizzaSelector()`. Das ist kein Zufall: die Funktion legt das `<span id="selPreis">`
bzw. `nyPreis` an, in das die Karussells beim ersten Aufbau sofort den Preis schreiben.
Umgekehrte Reihenfolge und der Preis fehlte einen Wimpernschlag lang.

**Die 20 Stückpizza-Bilder (`slice-*.png`, `slice-ny-*.png`) liegen weiterhin in
`assets/images/` und wurden nicht gelöscht**, werden aber nirgends mehr referenziert.

### 19.3 Preis gehört jetzt zur Pizza, nicht zum Stil

Das ist die strukturelle Änderung des Tages. Früher stand **ein** Preis je Stil in
`MOTO_PIZZA_STYLES` und galt für alle zehn Sorten (Detroit 18,90 €, New York 22,00 €).
Jetzt hat **jede Sorte ihren eigenen**, und er unterscheidet sich zwischen den Stilen:

```js
// in MOTO_MENU, an jeder der zehn Pizzen
preise: { detroit: "23,90", newyork: "34,90" },
```

`MOTO_PIZZA_STYLES` trägt nur noch Beschriftung, Größenzeile und `preisFeld`
(`"detroit"` / `"newyork"`) — welcher der beiden Werte gilt. `initPizzaSelector`
bekommt `preisFeld` über seine Konfiguration und schreibt den Preis in `updatePanel()`,
also bei jedem Sortenwechsel.

| Sorte | Detroit | New York |
|---|---|---|
| MOTO | 23,90 | 34,90 |
| Pepperoni King | 22,90 | 33,90 |
| Beef Lover | 23,90 | 34,90 |
| Honey Inferno | 23,90 | 34,90 |
| Big Hog | 23,90 | 34,90 |
| Lemon Shrimp | 25,90 | 37,90 |
| Crème de Poulet | 22,90 | 32,90 |
| Root | 21,90 | 31,90 |
| PLANT | 20,90 | 30,90 |
| Frico | 18,90 | 26,90 |

### 19.4 MOTO MENÜS → MOTO DELIVERY DEALS

Die acht Kombi-Menüs sind durch **vier** Delivery Deals ersetzt. Überschrift jetzt
„MOTO DELIVERY DEALS", Eyebrow „Dein MOTO. · Dein Deal.", Kartenchip „Deal 01" statt
„Menü 01". Zähler und Punkte zählen die Liste, nicht eine feste Zahl im Markup — aus
vier Einträgen wird 01/04 von selbst.

| Nr | Name | Inhalt | Preis | Bild |
|---|---|---|---|---|
| 01 | Detroit Duo | 1 Pizza, 2 Getränke | 27,90 | `deal-1-detroit-duo.jpg` |
| 02 | Detroit Sweet Duo | + 1 MO MISU | 32,90 | `deal-2-detroit-sweet-duo.jpg` |
| 03 | New York Duo | 1 Pizza, 2 Getränke | 38,90 | `deal-3-new-york-duo.jpg` |
| 04 | New York Sweet Duo | + 1 MO MISU | 43,90 | `deal-4-new-york-sweet-duo.png` |

**Falle:** `bild` trägt die **Dateiendung selbst**, weil die vier Motive nicht alle im
selben Format kommen — Deal 1–3 sind JPG mit 1181 × 1181, Deal 4 ist PNG mit
1254 × 1254. Der Renderer hängt kein `.png` mehr an. Alle vier sind quadratisch, also
bleibt die Kartenhöhe gleich.

Deal 04 wurde am selben Tag noch einmal getauscht: das erste Motiv zeigte **zwei**
MO MISU, der Deal enthält aber nur **eins**. Das ersetzte Bild liegt unter
`MOTO-Originalbilder/DELIVERY DEALS 1181x1181 PX/ERSETZT …`.

**Die acht alten `menue-*.png` (19 MB) wurden nicht gelöscht**, werden aber nirgends
mehr referenziert.

### 19.5 Getränke: 8 → 13

Fünf Einwegflaschen zu 0,5 l vorangestellt, der bisherige Bestand unverändert dahinter.
Alle acht alten Einträge sind **byte-identisch** geblieben (maschinell verglichen).

| Reihenfolge | Produkt | Preis |
|---|---|---|
| 01 | Coca-Cola · Original Taste · 0,5 l | 2,50 |
| 02 | Coca-Cola · Light · 0,5 l | 2,50 |
| 03 | Coca-Cola · Zero Sugar · 0,5 l | 2,50 |
| 04 | Fanta · Orange · 0,5 l | 2,50 |
| 05 | Mezzo Mix · Cola + Orange · 0,5 l | 2,50 |
| 06–08 | Red Bull (3 Sorten) | 3,90 |
| 09–12 | San Pellegrino (4 Sorten) | 3,90 |
| 13 | S.Pellegrino Sprudel | 5,00 |

**Coca-Cola Light stand zunächst ohne Preis.** Die Excel führt Coca Cola, Cola Zero,
Fanta, Sprite und Mezzo Mix — Light kommt dort nicht vor, also blieb `price: ""` und
die Karte zeigte „Preis folgt". Noch am 19.12.2026 hat der Betreiber **2,50 €**
ausdrücklich nachgereicht (siehe Abschnitt 20); der Wert steht jetzt drin. Alle fünf
Flaschen zeigen damit denselben Preis und dieselbe Pfandzeile.

**Sprite steht in der Excel, ist aber nicht angelegt** — es gibt kein Produktbild.

Die Füllmenge steht in der `tag`-Zeile (`"Original Taste · 0,5 l"`), weil sie auf jeder
der fünf Flaschen **aufgedruckt** ist. Bei den bisherigen Getränken bleibt der `tag`
wie er war, weil für sie keine Menge belegt ist.

**Allergene und Zusatzstoffe bleiben leer und `allergensPending: true`** — wie bei allen
Getränken. Die Legende auf `allergene.html` kennt nur 2 / 3 / 5 (konserviert,
Antioxidationsmittel, geschwärzt). Für **Farbstoff, Coffein und Süßungsmittel**, bei
Cola, Light und Zero rechtlich relevant, gibt es dort keinen Code. Das braucht die
Herstellerdeklaration und eine erweiterte Legende — **offener Punkt**.

**Freistellen der Flaschen:** die Quellen hatten reinweiße Hintergründe. Verfahren:
„weiß" = `min(R,G,B) ≥ 248` und `Sättigung ≤ 8`, davon nur die **vom Bildrand
zusammenhängende** Fläche. Weiße Flächen *innerhalb* der Flasche (Schriftzug, die
„0,5L"-Prägung, das helle Light-Etikett) sind nicht randverbunden und bleiben dadurch
erhalten. Danach weiche Kante in einem 1-Pixel-Band, Weißschleier herausgerechnet,
Splitter unter 60 px entfernt, auf die Silhouette zugeschnitten.

Das Verfahren wurde **gegen eine mitgelieferte Freistellung validiert**: `Coca Cola 0,5
Kopie.png` war dasselbe Foto wie `Coca Cola 0,5.png`, nur mit Alphakanal. Das eigene
Ergebnis traf die Vorlage auf **1 Pixel** der Bounding-Box genau, mittlere
Alpha-Abweichung 0,6 von 255. Für Coca-Cola wurde trotzdem die gelieferte Fassung
übernommen.

### 19.6 Bildergalerie: 6 → 13 Motive

Neun Berliner Schauplätze, dann Restaurant innen (2) und Außenfassade (2). Dateien
`gallery-01.jpg` … `gallery-13.jpg`.

**Kein Beschnitt:** alle dreizehn Quellen sind 1536 × 1024, also exakt 3:2 — genau das
Format der Kachel (420 × 280). `object-fit: cover` schneidet bei keinem etwas ab,
`focus` steht folgerichtig überall auf `50% 50%`. Bei den alten sechs war das anders:
zwei waren 4:3 und verloren oben und unten je rund 11 %.

**Ausgeliefert als JPEG 1200 × 800, q92, ohne Farbunterabtastung, progressiv.** Das sind
2,9 Bildpunkte je dargestelltem CSS-Pixel, also mehr als Retina braucht. Aus 31,7 MB PNG
werden 4,9 MB; PSNR 38,2–42,1 dB.

**Behobener Altfehler — die Schleife war nie nahtlos.** Der Abstand steckte als `gap` in
der Bahn. Bei doppelt gesetztem Inhalt ist die Bahn dann `2N × Breite + (2N−1) × Abstand`
breit, die `-50 %` der Animation landen also um einen **halben Abstand** daneben: 9 px
Versatz bei jedem Durchlauf. Jetzt steckt der Abstand als `margin-right` **in der
Kachel**; die Bahn ist `2N × (Breite + Abstand)` breit und `-50 %` trifft exakt eine
Garnitur. Optisch identisch, rechnerisch sauber. **Nicht auf `gap` zurückbauen.**

**Geschwindigkeit bleibt konstant, obwohl die Bahn länger wurde.** Die Laufzeit ist nicht
mehr fest, sondern `--gallery-bilder × --gallery-pro-bild` (6,6667 s je Bild — das Tempo
der früheren 40 s bei sechs Bildern). `js/main.js` setzt `--gallery-bilder` aus
`MOTO_GALLERY.length`. Gemessen: 65,7 px/s ab Tablet, 47,4 px/s bei 390 px — beides
identisch mit vorher.

**Die sechs alten `lifestyle-*.jpg` (2,3 MB) wurden nicht gelöscht**, werden aber
nirgends mehr referenziert.

### 19.7 Originalbilder — alle außerhalb des Projektordners

Unter `~/Desktop/MOTO/MOTO-Originalbilder/` kamen hinzu:

| Ordner | Inhalt |
|---|---|
| `DELIVERY DEALS 1181x1181 PX` | 4 Deal-Motive + das ersetzte Deal-04-Bild + die 1254-px-Fassung |
| `GETRAENKE Coca-Cola 1024 PX` | 6 Quelldateien der fünf Getränke |
| `GALERIE Berlin 1536x1024 PX` | 13 PNG-Quellen der Galerie |

**Nichts davon gehört unter `assets/`** — alles dort ist öffentlich abrufbar.

### 19.8 Verwaiste Bilddateien im Repo

Drei Gruppen werden nicht mehr referenziert, liegen aber weiter im Repo und werden
öffentlich mit ausgeliefert. **Löschen wurde angeboten, ist aber nicht beauftragt:**

| Gruppe | Dateien | Größe |
|---|---|---|
| alte Menübilder | `menue-1-…` bis `menue-8-….png` | 19 MB |
| ungenutzte MO MISU | `snack-misu-oreo/-lotus/-pistazie/-saltedcaramel/-dubai.png` | 2,9 MB |
| alte Galeriebilder | `lifestyle-01…06.jpg` | 2,3 MB |
| Stückpizzabilder | `slice-*.png`, `slice-ny-*.png` (20 Dateien) | ~34 MB |

### 19.9 Offene Punkte

1. ~~Coca-Cola Light ohne Preis~~ — am 19.12.2026 erledigt, siehe Abschnitt 20.
2. **Sprite** steht in der Excel, fehlt als Produkt — es braucht ein Flaschenbild.
3. **Zusatzstoffe der Cola-Produkte** (Farbstoff, Coffein, Süßungsmittel) sind nicht
   deklariert, die Legende kennt keine Codes dafür.
4. ~~Markenfarben~~ — am 19.12.2026 umgestellt, siehe Abschnitt 21.1.
5. **„ab" auf den Dealkarten:** die Karten zeigen „ab 27,90 €". Die Excel nennt je Deal
   genau eine Zahl. Ob „ab" bleibt, ist nicht entschieden.
6. **Verwaiste Bilddateien** (19.8), zusammen rund 58 MB.


---

## 20. NACHTRAG — 19.12.2026, nach der Veröffentlichung von `3c71e6b`

Zwei Korrekturen, gemeinsam veröffentlicht als `dfd6698`.

### 20.1 Coca-Cola Light: 2,50 €

Der Preis stand in der Excel nicht und wurde vom Betreiber nachgereicht. In
`data/menu.js` ist nur `price` gesetzt; `deposit: "0,25"` stand schon vorher da.
Die Karte rendert dadurch automatisch dieselbe Preis- und Pfandzeile wie die anderen
vier Flaschen — der `--soon`-Modifikator entfällt von selbst, sobald `price` nicht
mehr leer ist. **Es war keine Änderung an CSS oder JS nötig.**

### 20.2 Die Bildergalerie blieb stehen — Ursache und Behebung

**Symptom:** der Streifen hielt scheinbar grundlos an, auf dem Telefon teils dauerhaft.

**Ursache**, eine einzige Zeile in `css/style.css`:

```css
.gallery:hover .gallery__track { animation-play-state: paused; }
```

Der Streifen läuft über die **volle Seitenbreite**. Der Mauszeiger muss ihn also gar
nicht ansteuern — er fährt beim Scrollen darüber, und die Animation hält an. Auf
Touchgeräten ist es gravierender: ein Tipp hinterlässt dort einen **klebenden
Hover-Zustand**, der bis zum nächsten Tipp an anderer Stelle bestehen bleibt. Der
Streifen stand dann dauerhaft still.

**Nachgewiesen, nicht vermutet.** Auf der damals noch alten Live-Version mit echtem
Mauszeiger über der Galerie: `animation-play-state: paused`, Bewegung **0,00 px in
3 Sekunden**. Mit der Korrektur an derselben Stelle: `running`, **153,9 px in
3 Sekunden**. Und nach einem echten Tipp bei 390 px Breite meldet die Galerie
`:hover === true` — also genau den klebenden Zustand — und läuft mit 142,3 bzw.
143,1 px je 3 Sekunden trotzdem weiter.

**Behebung:** die Hover-Regel ist ersatzlos entfernt. **Nicht wieder einbauen.**

An ihre Stelle tritt der richtige Hebel für Leute, die weniger Bewegung wollen:

```css
@media (prefers-reduced-motion: reduce) {
  .gallery__track { animation: none; }
}
```

Das ist die Systemeinstellung des Besuchers, nicht sein Mauszeiger. Für alle anderen
ändert sich dadurch nichts.

**Laufrichtung:** unverändert. Die Keyframes gehen `translateX(0)` → `translateX(-50%)`,
die Bahn wandert also nach links und die Bilder ziehen nach links aus dem Bild —
gemessen, nicht geschätzt. Daran wurde nichts gedreht. Wer die Gegenrichtung will,
ändert ausschliesslich `@keyframes galleryScroll`; Nahtlosigkeit und Tempo bleiben
davon unberührt.

### 20.3 Nach der Korrektur gemessen

| | Desktop 1440 | Tablet 834 | Smartphone 390 |
|---|---|---|---|
| Hover-Regel im Stylesheet | 0 | 0 | 0 |
| `animation-play-state` | running | running | running |
| Bewegung in 3 s | 197,1 px | 197,1 px | 142,3 px |
| Tempo | 65,7 px/s | 65,7 px/s | 47,4 px/s |
| Nahtlosigkeit, Abweichung | 0,0000 px | 0,0000 px | 0,0000 px |
| Kachel | 420 × 280 | 420 × 280 | 304 × 203 |

Kein horizontaler Überlauf, keine Console-Meldung, 13 verschiedene Motive, alle 26
Kacheln geladen. Bildgrößen, Abstände, Rundungen und Tempo sind unverändert — es wurde
ausschließlich die Pause entfernt.


---

## 21. DEIN STORE wird Franchise-Landingpage + neue Markenfarben — 19.12.2026

Veröffentlicht als `PLATZHALTER`. Geändert wurden genau drei Dateien:
`css/style.css`, `dein-store.html` und die neue `js/franchise-page.js`.
**Keine andere Seite wurde angefasst.**

### 21.1 Markenfarben der ganzen Website umgestellt

Auf ausdrückliche Entscheidung des Betreibers. Die alten Werte stammten laut
Kommentar „sampled from the MOTO PIZZA logo"; die offiziellen sind andere:

| Token | vorher | jetzt |
|---|---|---|
| `--pink` | `#ec1e8d` | **`#fa0381`** (MOTO Pink) |
| `--blue` | `#16a3e6` | **`#0181f0`** (Detroit Blue) |
| `--pink-dim` | `#b8156c` | **`#c10263`** |

`--pink-dim` ist nicht geraten: es ist `--pink` mit derselben relativen Abdunklung,
die `#b8156c` gegenüber `#ec1e8d` hatte — Helligkeit × 0,771 in HSL, Farbton und
Sättigung unangetastet.

Zusätzlich wurden **12 ausgeschriebene `rgba()`-Stellen** mitgezogen (6 × Pink,
6 × Blau). Hätte man nur die Tokens geändert, wären Schatten, gestrichelte Ringe und
Farbschleier auf dem alten Ton hängengeblieben. Im CSS existiert kein alter Wert mehr —
die Hexcodes kommen nur noch im erklärenden Kommentar vor.

**OFFENER PUNKT — die Logos folgen den Tokens NICHT.** `logo.png` und
`logo-hero.png` tragen ihre Farben als Pixel in sich:

| Datei | enthaltene Farben | verwendet für |
|---|---|---|
| `logo-hero.png` | Weiß + `#16a3e6` (zwei schmale blaue Balken) | großes Hero-Logo der Startseite |
| `logo.png` | `#ea2b93` + `#009fe3` | Favicon und Kopfzeile aller Unterseiten |

`logo.png` passte schon **vor** dieser Umstellung zu keinem der CSS-Werte — das ist
keine neue Abweichung. Die Dateien wurden **bewusst nicht umgefärbt**: ein Logo ist ein
Markenasset, und dafür lag keine Freigabe vor. Wer sie angleichen will, ersetzt im
Bild `#16a3e6` → `#0181f0` bzw. `#ea2b93` → `#fa0381` und `#009fe3` → `#0181f0`,
anteilig gewichtet, damit die Kantenpixel weich bleiben.

### 21.2 Franchise-Landingpage

Zwischen Hero und Bewerbungsformular stehen jetzt sieben Abschnitte:

| `data-section` | Inhalt |
|---|---|
| `franchise-konzept` | Konzept, Produktliste, drei Store-Bilder |
| `franchise-warum` | sieben Vorteile als Karten mit Icons |
| `franchise-system` | sechs Leistungsbereiche, dunkler Block |
| `franchise-invest` | sieben Kennzahlen-Kacheln + Hinweis |
| `franchise-formate` | vier Store-Formate |
| `franchise-weg` | Roadmap mit sieben Schritten an einer Linie |
| `franchise-cta` | „ARE YOU READY TO GO SQUARE?" + Knopf zum Formular |

**Inhaltliche Quelle** ist die Franchise-Broschüre 2026
(`~/Desktop/MOTO/Arbeitsanweisung-Franchise-Handbuch/Moto-Laden /MOTO_Pizza_Franchise_Broschuere_2026_V3.pdf`,
außerhalb des Repos). Zahlen, Formate und Roadmap stammen 1:1 von dort.
**Nichts dazuerfunden:** keine Umsatz- oder Renditeangaben, keine Vertragskonditionen.
Der Hinweis unter den Kennzahlen nennt dieselben Vorbehalte wie die Broschüre.

**Benennung und Scoping.** Jede neue Klasse trägt das Präfix `fr-`, und **jede** der
69 CSS-Regeln hängt an `.page-franchise` — maschinell geprüft. Damit kann nichts davon
auf die Startseite oder die Karriereseite durchschlagen. Das ist dieselbe Regel, die
schon für den Formularblock galt.

**Eigene Skriptdatei, und zwar mit Absicht.** Die Einblendungen brauchen einen
Beobachter für `[data-reveal]`; `js/main.js` bringt den mit, gehört aber der
Startseite und würde Karussells, Galerie und Hero mitziehen. `js/dein-store.js`
steuert ausschließlich das Formular und bleibt unberührt. Deshalb gibt es
**`js/franchise-page.js`** — rund 55 Zeilen, nur der Beobachter, mit derselben
Mechanik und denselben Klassennamen wie `main.js`.

Ohne diesen Beobachter bliebe die halbe Seite unsichtbar: die globale Regel
`[data-reveal]` setzt `opacity: 0`, und erst `.is-visible` holt sie zurück.

### 21.3 Das Bewerbungsformular ist unverändert

Maschinell geprüft: der Abschnitt `<section class="career-form" id="franchise-bewerbung">`
ist **byte-identisch** zum Stand davor (14.815 Zeichen vorher wie nachher).
`js/dein-store.js`, `netlify/functions/franchise.js` und `netlify.toml` wurden nicht
angefasst. Durchgespielt: 1/7 → 2/7 → zurück zu 1/7, Eingabe erhalten,
Fortschrittsbalken und Knopfzustände korrekt.

### 21.4 Zwei Messfallen, die hier keine Fehler waren

**„39 von 61 Einblendungen unsichtbar."** Artefakt eines zu hastigen Testscrolls
(400 px je 90 ms). Der IntersectionObserver kann Elemente überspringen, die zwischen
zwei Beobachtungszeitpunkten komplett durchs Bild springen. Mit menschlichem Tempo
(200 px je 180 ms): **0 von 61** bleiben unsichtbar, auf allen drei Breiten.

**„Der Knopf scrollt nicht richtig zum Formular."** Das Formular ist der **letzte**
Abschnitt der Seite. Der Browser scrollt bis zum Seitenende (`scrollY` = maximal
möglich) und kann die Oberkante des Abschnitts deshalb nicht auf `y = 0` bringen —
sie bleibt 148 px darunter. Formularüberschrift und erstes Eingabefeld sind
vollständig sichtbar. Das ist das einzig mögliche Ergebnis, kein Fehler.

### 21.5 Geprüft

| | Desktop 1280 | Tablet 834 | Smartphone 390 |
|---|---|---|---|
| Einblendungen offen | 0 / 61 | 0 / 61 | 0 / 61 |
| Vorteile-Karten | 3 Spalten | 2 Spalten | 1 Spalte |
| Store-Formate | 4 Spalten | 2 Spalten | 1 Spalte |
| Kennzahlen | 3 Spalten | 2 Spalten | 1 Spalte |
| Roadmap-Linie | sichtbar | sichtbar | ausgeblendet (unter 620 px) |
| Querscroll | kein | kein | kein |
| Kaputte Bilder | 0 | 0 | 0 |

Keine Console-Meldung. Beide Knöpfe (Hero und Abschluss) führen zum Formular.
