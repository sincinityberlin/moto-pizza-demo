/* ==========================================================================
   MOTO PIZZA — Menu data
   Edit this file to change pizzas, prices or descriptions.
   Each item: id (matches an image in assets/images/pizza-*.jpg), name,
   tag (short vibe word / category), short (one-line teaser for the pizza
   selector), desc (ingredients), badge (optional).

   Pizza prices are NOT on the items — every pizza is offered in both styles
   below at the same two prices, so the price belongs to the style, not to
   the pizza. See MOTO_PIZZA_STYLES. Snacks and drinks keep their own price.

   ALLERGEN LABELLING — read before editing `allergens`
   ---------------------------------------------------
   Source of truth for the ten pizzas is the printed MOTO PIZZA menu, which
   sets the codes as a superscript after each pizza name (e.g. BEEF LOVER
   V,Y,R,T,M). Those were transcribed verbatim, letters into `allergens` and
   digits into `additives`, in the printed order. Nothing here is inferred
   from a product name, a photo, or "what a dish like this usually contains".

   allergens:        letter codes, see the legend on allergene.html.
   allergensPending: false once the codes come from a real declaration — the
                     ten pizzas are all false because the printed menu is that
                     declaration. Still true for every item the printed menu
                     does not label, so the card shows a "noch zu bestätigen"
                     note and a blank line can never be read as "contains no
                     allergens".
   additives:        additive numbers (2 conserved / 3 antioxidant /
                     5 blackened), also straight off the printed menu.

   Still open, because the printed menu carries no codes for them: the drinks
   page lists Sanpellegrino, Red Bull and Pellegrino with no allergen or
   additive marks at all, and the Misu tiramisus replaced the printed menu's
   desserts (Cheesecake / Lavacake), so nothing on paper covers them. Their
   codes need the manufacturer's own declaration.

   One caveat worth knowing: the printed menu defines R as "Krebs- ODER
   Weichtiere" — one code for both groups. allergene.html splits them into
   R (crustaceans) and E (molluscs) per the 14-group EU scheme, so the R on
   Beef Lover is as precise as the printed source allows.
   ========================================================================== */

/* ==========================================================================
   PIZZA STYLES — die Kopfzeile ueber dem Preis
   Seit 19.12.2026 werden online ausschliesslich GANZE Pizzen verkauft. Die
   fruehere Wahl zwischen ganzer Pizza und Stueckpizza ist damit entfallen:
   es gibt nur noch eine Verkaufsform, also ist der Kasten darunter kein
   Umschalter mehr, sondern die Preisangabe zur gezeigten Pizza.

   Hier stehen deshalb nur noch Beschriftung und Groessenzeile je Stil. Der
   PREIS steht nicht mehr hier, sondern an der einzelnen Pizza in MOTO_MENU
   unter `preise` — jede Sorte hat ihren eigenen, und er unterscheidet sich
   zwischen Detroit und New York. `preisFeld` sagt, welcher der beiden gilt.

   Welcher Eintrag zu welchem Karussell gehoert, entscheidet data-style im
   Markup (index.html). Eine Zeile hier aendern und der Kasten folgt, ohne
   Aenderung in js/main.js oder css/style.css.

   Die Auswahl zwischen Detroit Style und New York Style bleibt davon
   unberuehrt: das sind zwei eigene Karussells, keine Verkaufsformen.
   ========================================================================== */
const MOTO_PIZZA_STYLES = [
  {
    id: "detroit",
    name: "Detroit Style",
    label: "Ganze Pizza",
    note: "Detroit Style · 25 × 25 cm",
    preisFeld: "detroit",
  },
  {
    id: "newyork",
    name: "New York Style",
    label: "Ganze Pizza",
    note: "New York Style · rund · 45 cm",
    preisFeld: "newyork",
  },
];

const MOTO_MENU = [
  {
    id: "moto",
    preise: { detroit: "23,90", newyork: "34,90" },
    maxPick: true, // flagged as Max' Pick — shown by the selector panel
    name: "MOTO",
    tag: "Der Klassiker",
    short: "Der Detroit-Klassiker: würzige Peperoni-Salami trifft auf Champignons, Oliven und Paprika.",
    desc: "Peperoni-Salami, Champignons, Zwiebeln, grüne Paprika, Oliven, Parmesan & Tomatensoße",
    badge: "Signature",
    allergens: ["V", "Y"],
    allergensPending: false,
    additives: ["2", "3", "5"],
  },
  {
    id: "pepperoniking",
    preise: { detroit: "22,90", newyork: "33,90" },
    name: "Pepperoni King",
    tag: "Für Salami-Fans",
    short: "Für alle, die es deftig mögen: extra viel Pepperoni-Salami auf MOTO-Käse.",
    desc: "Extra viel Pepperoni-Salami, Parmesan & Tomatensauce",
    allergens: ["V", "Y"],
    allergensPending: false,
    additives: ["2", "3"],
  },
  {
    id: "beeflover",
    preise: { detroit: "23,90", newyork: "34,90" },
    // single source of truth for the current top seller: this flag drives
    // both the "Top Seller" label and where Max' Pick jumps to. Move it to
    // another pizza and both follow — nothing else needs changing.
    topSeller: true,
    name: "Beef Lover",
    tag: "Herzhaft & scharf",
    short: "Rind, Kimchi und Knoblauchsauce – herzhaft, scharf und mit koreanischem Twist.",
    desc: "Beef, Zwiebeln, Knoblauchsauce, eingelegter Kohl, Kimchi, schwarzer Sesam & Rohrzuckeressig",
    badge: "Bestseller",
    allergens: ["V", "Y", "R", "T", "M"],
    allergensPending: false,
    additives: [],
  },
  {
    id: "honeyinferno",
    preise: { detroit: "23,90", newyork: "34,90" },
    name: "Honey Inferno",
    tag: "Süß trifft scharf",
    short: "Scharfe Salami und Kabanossi, gekrönt von einem Schuss scharfem Honig.",
    desc: "Pepperoni-Salami, Kabanossi, Parmesan & Tomatensauce, getoppt mit scharfem Honig",
    allergens: ["V", "Y", "S", "U"],
    allergensPending: false,
    additives: ["2", "5"],
  },
  {
    id: "bighog",
    preise: { detroit: "23,90", newyork: "34,90" },
    name: "Big Hog",
    tag: "BBQ Deluxe",
    short: "Speck, Kabanossi und eine BBQ-Sauce mit Calamansi-Limette – deftig und rauchig.",
    desc: "Speckwürfel, Kabanossi, Zwiebeln, Parmesan, Calamansi-Limetten-Sauce & BIG HOG BBQ-Sauce",
    allergens: ["V", "Y", "S", "U"],
    allergensPending: false,
    additives: ["2", "3"],
  },
  {
    id: "lemonshrimp",
    preise: { detroit: "25,90", newyork: "37,90" },
    name: "Lemon Shrimp",
    tag: "Vom Meer",
    short: "Scharfe Garnelen, Chiliöl und cremige Sauce Hollandaise – MOTO vom Meer.",
    desc: "Scharfe Garnelen, Parmesan, Schnittlauch, Calamansi-Limetten-Sauce, Chiliöl & Sauce Hollandaise",
    allergens: ["V", "Y", "P", "S", "X"],
    allergensPending: false,
    additives: [],
  },
  {
    id: "cremedepoulet",
    preise: { detroit: "22,90", newyork: "32,90" },
    name: "Crème de Poulet",
    tag: "Cremig & mild",
    short: "Zartes Hähnchen, Crème fraîche und ein Hauch Sriracha – mild und cremig.",
    desc: "Crème fraîche, Hähnchenbruststreifen, Frühlingszwiebeln & Sriracha-Sauce",
    allergens: ["V", "Y", "S"],
    allergensPending: false,
    additives: [],
  },
  {
    id: "root",
    preise: { detroit: "21,90", newyork: "31,90" },
    name: "Root",
    tag: "Für Pilzfans",
    short: "Waldig & erdig: eine Oyster-Pilzmischung auf cremiger Ricotta-Sauce.",
    desc: "Oyster-Pilzmischung, Ricotta-Sauce & Parmesan",
    allergens: ["V", "Y"],
    allergensPending: false,
    additives: [],
  },
  {
    id: "plant",
    preise: { detroit: "20,90", newyork: "30,90" },
    name: "Plant",
    tag: "Vegetarisch",
    short: "Rucola, eingelegter Kohl und Knoblauchsauce – frisch, vegetarisch, würzig.",
    desc: "Rucola, eingelegter Kohl, Parmesan, Knoblauchsauce, Tomatensauce, Meersalz & schwarzer Sesam",
    badge: "Veggie",
    allergens: ["V", "Y", "M"],
    allergensPending: false,
    additives: [],
  },
  {
    id: "frico",
    preise: { detroit: "18,90", newyork: "26,90" },
    name: "Frico",
    tag: "Simply cheesy",
    short: "Puristisch und ehrlich: nur MOTO-Käsemischung, Parmesan und Tomatensauce.",
    desc: "MOTO-Käsemischung, Parmesan & Tomatensauce",
    allergens: ["V", "Y"],
    allergensPending: false,
    additives: [],
  },
];

/* ==========================================================================
   MOTO DELIVERY DEALS — die vier Kombi-Angebote
   Eigene Liste, bewusst getrennt von MOTO_MENU: ein Deal ist eine
   Kombination zu eigenem Preis, keine Pizza — die zehn Pizzen bleiben davon
   unberührt.

   Seit 19.12.2026 lösen vier Delivery Deals die acht früheren MOTO MENÜS
   ab. Zu jedem Deal gehört ein Aktionsmotiv unter `bild` — jedes genau so
   übernommen, wie es geliefert wurde: nicht beschnitten, nicht skaliert,
   nicht neu komprimiert. `bild` trägt deshalb die Endung selbst, denn die
   Dateien kommen nicht alle im selben Format: Deal 1–3 sind JPG mit
   1181 x 1181, Deal 4 ist seit dem 19.12.2026 ein PNG mit 1254 x 1254
   (Austausch: das frühere Motiv zeigte zwei MO MISU, der Deal enthält aber
   nur eins). Alle vier sind quadratisch, also bleibt die Kartenhöhe gleich.
   Das Motiv trägt
   Dealnummer, Dealnamen, MOTO-Logo, Adresse und die enthaltenen Produkte
   bereits selbst; `bw`/`bh` sind seine echten Pixelmaße und stehen als
   width/height im Markup, damit der Browser den Platz vor dem Laden kennt
   und nichts springt.

   Die Karte wiederholt die Information in Text, damit Vorlesen, Suche und
   Bildausfall dieselbe Auskunft geben wie das Motiv: `name`, `desc` (ein
   Satz im MOTO-Ton, nichts erfinden, was nicht im Deal ist), `items`
   (Inhalt, eine Zeile je Eintrag) und `price`.

   `price: ""` ist Absicht, kein Versehen: die Preise der Delivery Deals sind
   noch nicht festgelegt. Die Karte rendert dann "Preis folgt", statt eine
   Zahl zu erfinden oder einen alten Menüpreis weiterzuschleppen. Sobald die
   Preise vorliegen, hier eintragen — sonst ist nichts zu tun.

   `stil` unterscheidet Detroit (Deal 1–2) von New York (Deal 3–4) und wird
   als kleiner Chip ausgegeben, ohne die Sektion zu teilen.

   Reihenfolge = Anzeigereihenfolge. Leert man die Liste, rendert die Sektion
   nichts und blendet sich aus, ohne Änderung in index.html oder js/main.js.
   Der Zähler (01/04) und die Punkte zählen diese Liste, nicht eine feste
   Zahl im Markup.
   ========================================================================== */
const MOTO_MENUES = [
  {
    nr: 1,
    name: "Detroit Duo",
    stil: "Detroit Style · 25 × 25 cm",
    desc: "Knusprig im Blech, zweimal Durst gelöscht: eine Detroit Style Pizza und zwei Getränke zu 0,5 l.",
    bild: "deal-1-detroit-duo.jpg",
    bw: 1181, bh: 1181,
    items: ["1× Detroit Style Pizza (25 × 25 cm)", "2× Getränke (0,5 l)"],
    price: "27,90",
  },
  {
    nr: 2,
    name: "Detroit Sweet Duo",
    stil: "Detroit Style · 25 × 25 cm",
    desc: "Derselbe Deal mit süßem Schluss: Detroit Style Pizza, zwei Getränke zu 0,5 l und ein MO MISU.",
    bild: "deal-2-detroit-sweet-duo.jpg",
    bw: 1181, bh: 1181,
    items: ["1× Detroit Style Pizza (25 × 25 cm)", "2× Getränke (0,5 l)", "1× MO MISU"],
    price: "32,90",
  },
  {
    nr: 3,
    name: "New York Duo",
    stil: "New York Style · 45 cm",
    desc: "Große Scheiben, großer Abend: eine New York Style Pizza mit 45 cm und zwei Getränke zu 0,5 l.",
    bild: "deal-3-new-york-duo.jpg",
    bw: 1181, bh: 1181,
    items: ["1× New York Style Pizza (45 cm)", "2× Getränke (0,5 l)"],
    price: "38,90",
  },
  {
    nr: 4,
    name: "New York Sweet Duo",
    stil: "New York Style · 45 cm",
    desc: "Der volle Lauf: eine New York Style Pizza mit 45 cm, zwei Getränke zu 0,5 l und ein MO MISU.",
    bild: "deal-4-new-york-sweet-duo.png",
    bw: 1254, bh: 1254,
    items: ["1× New York Style Pizza (45 cm)", "2× Getränke (0,5 l)", "1× MO MISU"],
    price: "43,90",
  },
];
/* id matches assets/images/snack-<id>.png. price: "" rendert in
   renderProductGrid (js/main.js) den Platzhalter "Preis folgt", statt eine
   Zahl zu erfinden.

   Die sechs Sorten und ihre Schreibweise stammen vom Aufdruck der fertigen
   Verpackungen (Stand 06.10.2026) und sind final. Die früheren Bezeichnungen
   Lotus, Oreo, Dubai Schokolade und "Salted Caramel & Schokolade" sind damit
   abgelöst und dürfen nicht zurückkommen. */
const MOTO_SNACKS = [
  {
    id: "misu-classic",
    name: "Misu",
    tag: "Classic Tiramisu",
    desc: "Das klassische Tiramisu — cremig und mit Kakao bestäubt.",
    price: "5,90",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "misu-dark-cookies",
    name: "Misu",
    tag: "Dark-Cookies Tiramisu",
    desc: "Cremiges Tiramisu mit reichlich dunklen Keksstückchen.",
    price: "5,90",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "misu-golden-biskuit",
    name: "Misu",
    tag: "Golden-Biskuit Tiramisu",
    desc: "Cremiges Tiramisu mit knusprigem Karamellkeks.",
    price: "5,90",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "misu-pistachio",
    name: "Misu",
    tag: "Pistachio-Tiramisu",
    desc: "Cremiges Tiramisu mit gerösteten Pistazien.",
    price: "5,90",
    allergens: ["B"],
    allergensPending: true,
    additives: [],
  },
  {
    id: "misu-chocolate",
    name: "Misu",
    tag: "Chocolate Tiramisu",
    desc: "Cremiges Tiramisu mit Schokolade und Schokoladenlocken.",
    price: "5,90",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "misu-salted-caramel",
    name: "Misu",
    tag: "Salted-Caramel Tiramisu",
    desc: "Cremiges Tiramisu mit gesalzenem Karamell.",
    price: "5,90",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
];

/* id matches assets/images/drink-<id>.png.

   Reihenfolge seit 19.12.2026: die fünf neuen Einwegflaschen zuerst, die
   drei Coca-Cola-Sorten voran, dann Fanta und Mezzo Mix — danach unverändert
   der bisherige Bestand: Red Bull (3 Sorten) → San Pellegrino Aromen (4) →
   S.Pellegrino Sprudel. An den bestehenden Einträgen wurde nichts geändert.

   `tag` trägt bei den Flaschen zusätzlich die Füllmenge. Die 0,5 l stehen
   auf jeder der fünf Flaschen aufgedruckt und sind damit am Produkt belegt —
   nicht aus dem Namen geschlossen. Bei den bisherigen Getränken bleibt der
   tag so, wie er war, weil für sie keine Menge belegt ist.

   Preise: aus der Excel-Preisliste „MOTO Onlien  Speisekarte" (Stand
   19.12.2026) — Coca Cola, Cola Zero, Fanta und Mezzo Mix je 2,50 €.
   Coca-Cola Light fehlt in dieser Liste; die 2,50 € dort sind vom Betreiber
   ausdrücklich nachgereicht und stehen seit dem 19.12.2026 ebenfalls drin.
   Alle fünf Flaschen zeigen damit denselben Preis und dieselbe Pfandzeile.
   Die Excel führt zusätzlich Sprite, wofür es weder Bild noch Produkt auf
   der Seite gibt — deshalb hier bewusst nicht angelegt.

   `deposit: "0,25"` für alle fünf — Einwegpfand pro Flasche.

   Allergene und Zusatzstoffe bleiben leer und `allergensPending: true`, wie
   bei allen Getränken: die gedruckte Karte führt für Getränke keine Codes,
   und die Legende auf allergene.html kennt nur 2 / 3 / 5 (konserviert,
   Antioxidationsmittel, geschwärzt). Farbstoff, Coffein und Süßungsmittel
   haben dort keinen Code. Nichts wird aus Produktnamen oder Foto abgeleitet —
   dafür braucht es die Herstellerdeklaration. */
const MOTO_DRINKS = [
  {
    id: "coca-cola",
    name: "Coca-Cola",
    tag: "Original Taste · 0,5 l",
    desc: "Der Klassiker mit unverwechselbarem Geschmack.",
    price: "2,50",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    /* Preis am 19.12.2026 nachgetragen. Die Excel-Preisliste fuehrt Coca-Cola
       Light nicht; die 2,50 € sind ausdruecklich vom Betreiber bestaetigt
       und entsprechen den uebrigen 0,5-l-Flaschen. */
    id: "coca-cola-light",
    name: "Coca-Cola",
    tag: "Light · 0,5 l",
    desc: "Die leichte Variante des Klassikers, ohne Zucker.",
    price: "2,50",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "coca-cola-zero",
    name: "Coca-Cola",
    tag: "Zero Sugar · 0,5 l",
    desc: "Voller Cola-Geschmack, null Zucker.",
    price: "2,50",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "fanta-orange",
    name: "Fanta",
    tag: "Orange · 0,5 l",
    desc: "Spritzige Orangenlimonade, fruchtig und frisch.",
    price: "2,50",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "mezzo-mix",
    name: "Mezzo Mix",
    tag: "Cola + Orange · 0,5 l",
    desc: "Cola trifft Orange — der Klassiker aus beidem.",
    price: "2,50",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "redbull-classic",
    name: "Red Bull",
    tag: "Classic / Original",
    desc: "Der Original Energy Drink.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "redbull-juneberry",
    name: "Red Bull",
    tag: "Juneberry",
    desc: "Erfrischender Energy Drink mit fruchtigem Juneberry-Geschmack.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "redbull-whitepeach",
    name: "Red Bull",
    tag: "White Peach",
    desc: "Energy Drink mit sommerlichem Geschmack von weißem Pfirsich.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "limonata",
    name: "San Pellegrino",
    tag: "Limonata",
    desc: "Italienische Sparkling-Limonade mit echtem Zitronensaft.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "pompelmo",
    name: "San Pellegrino",
    tag: "Pompelmo",
    desc: "Italienische Sparkling-Limonade mit Grapefruit.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "limone-menta",
    name: "San Pellegrino",
    tag: "Limone & Menta",
    desc: "Italienische Sparkling-Limonade mit Zitrone und Minze.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "limonata-lila",
    name: "San Pellegrino",
    tag: "Melograno & Arancia",
    desc: "Spritzige italienische Limonade mit Granatapfel und Orange.",
    price: "3,90",
    deposit: "0,25",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
  {
    id: "sprudel",
    name: "S.Pellegrino",
    tag: "Sprudel",
    desc: "Italienisches Sparkling-Mineralwasser.",
    price: "5,00",
    allergens: [],
    allergensPending: true,
    additives: [],
  },
];

const MOTO_INFO = {
  address: "Chausseestraße 2, 10115 Berlin",
  phone: "030 000 000 00",
  site: "www.motopizza.de",
  hoursLine1: "Mo. – Do. durchgehend geöffnet",
  hoursLine2: "Fr. – So. durchgehend geöffnet",
  deliveryZip: "10115",
};
