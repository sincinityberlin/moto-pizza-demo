/* ==========================================================================
   MOTO PIZZA — Site behaviour
   Organized by feature. Each block is independent — safe to edit in isolation.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal(); // must run first: initPizzaSelector()/renderGallery() observe new nodes via revealObserver
  /* Two instances of the very same carousel. Everything visual and
     behavioural lives in initPizzaSelector(); an instance only says which
     elements it owns, which pizzas it shows, where its photos are and how
     tall its image frame is.

     Both read MOTO_MENU: the ten pizzas are the same ten recipes in either
     style — that is exactly what the note beside UNSERE PIZZEN promises —
     so names, descriptions, ingredients and allergens must come from one
     list, not from a second copy that could drift out of step.

     ratio is the image frame's height relative to its width, and it is the
     one number that has to differ: the Detroit photos are landscape
     (1100x664), the round New York cut-outs are flatter to the eye but
     nearly square in file terms, so 0.62 would render them about a third
     smaller than the square pizzas. 0.72 gives the round pizza the same
     width on screen as the square one. */
  /* Erst die Preiskarten, dann die Karussells: die Karte bringt das Element
     mit, in das initPizzaSelector beim ersten Aufbau sofort den Preis der
     gezeigten Pizza schreibt. Umgekehrt stuende dort einen Wimpernschlag
     lang nichts. */
  initPizzaStyles();
  initPizzaSelector({
    root: "pizzaSelector", prefix: "sel", data: MOTO_MENU, ratio: 0.62,
    imgPrefix: "pizza-", ext: "png", alt: "vollständige Detroit Style Pizza",
    preisFeld: "detroit",
  });
  initPizzaSelector({
    root: "nySelector", prefix: "ny", data: MOTO_MENU, ratio: 0.72,
    imgPrefix: "pizza-ny-", ext: "png", alt: "vollständige New York Style Pizza",
    preisFeld: "newyork",
  });
  renderGallery();
  initMenues();
  renderProductGrid("snacksGrid", MOTO_SNACKS, "snack");
  renderProductGrid("drinksGrid", MOTO_DRINKS, "drink");
  initNavScroll();
  initHeroMax();
  initMobileNav();
  initMagneticButtons();
  initHeroParallax();
  initHeroToppingsParallax();
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ---------- MOTO wordmark in data-driven copy ----------------------------
   Text coming out of data/menu.js is rendered as HTML in the few places it
   can contain the brand name, so "MOTO" gets drawn as the logotype there too
   (same <symbol> the static markup in index.html instances). The word
   boundary at the end is what keeps "MOTOR CITY" and "Motoren" as ordinary
   text — only the standalone brand word is swapped.
   ---------------------------------------------------------------------- */
const MOTO_MARK = '<svg class="moto-mark" role="img" aria-label="MOTO"><use href="#moto-wordmark"/></svg>';

/* menu data is authored in this repo, not user input, but these strings go
   through innerHTML — escape first so a stray & or < in a description can
   never become markup */
function escapeHtml(str) {
  return String(str).replace(
    /[&<>"]/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]
  );
}

function withMotoMark(str) {
  return escapeHtml(str).replace(/\bMOTO\b/g, MOTO_MARK);
}

/* ---------- Allergen / additive labelling --------------------------------
   Renders the small line that sits under every product's description. The
   codes themselves live in data/menu.js — see the labelling notes at the top
   of that file for the rule on when a code may be listed at all.

   The "noch zu bestätigen" note is deliberate and load-bearing: a partial
   allergen list is more dangerous than none, because someone with an allergy
   will read a list of codes as complete. While `allergensPending` is true the
   line always says so, whether or not any codes were confirmed.
   ---------------------------------------------------------------------- */
function allergenLine(item) {
  const codes = Array.isArray(item.allergens) ? item.allergens : [];
  const additives = Array.isArray(item.additives) ? item.additives : [];
  const pending = item.allergensPending !== false;

  if (!codes.length && !additives.length && !pending) return "";

  // one line per category, and no "Zusatzstoffe" line at all when there are none
  let html = "";
  if (codes.length) {
    html += `<span class="allergen__row"><span class="allergen__label">Allergene:</span> <span class="allergen__codes">${escapeHtml(codes.join(", "))}</span></span>`;
  }
  if (additives.length) {
    html += `<span class="allergen__row"><span class="allergen__label">Zusatzstoffe:</span> <span class="allergen__codes">${escapeHtml(additives.join(", "))}</span></span>`;
  }
  if (pending) {
    html += `<span class="allergen__row allergen__pending">${
      codes.length ? "weitere Angaben noch zu bestätigen" : "Allergenangaben noch zu bestätigen"
    }</span>`;
  }
  return `<p class="allergen">${html}</p>`;
}

/* ---------- Interactive pizza selector: semicircle swipe carousel ---------
   Pizzas sit on the upper half of a virtual circle: the active pizza is the
   circle's lowest/frontmost point (large, centered), and neighbours curve
   away up and back along the arc (smaller, higher, faded) the further their
   offset from the active slide. `pos` is a continuous (float) ring position;
   every slide's translateX/translateY/scale/rotate/opacity is derived from
   its distance to `pos` via simple trigonometry and redrawn every frame,
   both while dragging AND while the momentum/snap settle animation runs —
   there is no CSS transition here, the rAF loop *is* the motion. Pure 2D
   transforms only (no perspective/rotateY/translateZ) — deliberately, to
   stay cheap and avoid any 3D-compositing edge cases. Infinite wrap is done
   by rendering a few clone slides on each side of the real 10 and silently
   re-basing `pos` by one full lap once a settle lands past the real range
   (see normalizePos) — a clone looks identical to the real pizza it stands
   in for, so the jump is invisible.
   ---------------------------------------------------------------------- */
function initPizzaSelector(cfg) {
  const id = (suffix) => document.getElementById(cfg.prefix + suffix);
  const root = document.getElementById(cfg.root);
  const stage = id("Stage");
  const track = id("Track");
  const panel = id("Panel");
  const data = cfg.data;
  if (!root || !stage || !track || !panel || !Array.isArray(data) || !data.length) return;

  const els = {
    current: id("IndexCurrent"),
    total: id("IndexTotal"),
    category: id("Category"),
    name: id("Name"),
    short: id("Short"),
    ingredients: id("Ingredients"),
    allergens: id("Allergens"),
    // die Preiszeile der Karte unter dem Panel: sie gehoert zur gezeigten
    // Pizza, nicht zum Stil, und wandert deshalb mit dem Karussell mit
    preis: id("Preis"),
    // both are optional: an instance whose markup omits them simply never
    // shows them, and every use below is already null-guarded
    pick: id("Pick"),
    top: id("Top"),
  };

  /* Es gibt nur noch eine Bildstrecke: die ganze Pizza. Die frueheren zwei
     Varianten (ganz / Stueck) und das Umschalten dazwischen sind entfallen,
     weil online ausschliesslich ganze Pizzen verkauft werden. Damit braucht
     es auch kein Vorladen einer zweiten Strecke mehr. */
  const bildPfad = (p) => `assets/images/${cfg.imgPrefix}${p.id}.${cfg.ext}`;
  const bildAlt = (p) => `${p.name} – ${cfg.alt}`;

  const count = data.length;
  const CLONES = 3; // buffer slides per side — also the max steps one flick may cover
  const totalSlides = count + CLONES * 2;
  const dataIndexOf = (trackIdx) => (((trackIdx - CLONES) % count) + count) % count;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  track.innerHTML = Array.from({ length: totalSlides }, (_, trackIdx) => {
    const p = data[dataIndexOf(trackIdx)];
    return `
    <div class="selector__slide">
      <div class="selector__frame">
        <span class="selector__ring" aria-hidden="true"></span>
        <img src="${bildPfad(p)}" alt="${bildAlt(p)}" loading="lazy" draggable="false" />
      </div>
    </div>`;
  }).join("");

  const slideEls = [...track.children];
  els.total.textContent = String(count).padStart(2, "0");

  let pos = CLONES; // continuous ring position, in slide units
  let slideUnit = 0; // px dragged per one ring step (drag sensitivity), remeasured on resize
  let radiusX = 0; // px — how far the arc spreads horizontally
  let radiusY = 0; // px — how far side slides rise up the arc
  let activeData = -1;
  let panelTimer = null;
  let settleFrame = null;
  let settleTarget = CLONES; // last commanded target — lets rapid arrow/key taps accumulate

  const ANGLE_STEP = 24; // degrees of arc per ring step
  const MAX_ANGLE = 78; // clamp — stay short of 90° so slides never fold back past the sides

  function measure() {
    const stageStyles = getComputedStyle(stage);
    const contentWidth = stage.clientWidth - parseFloat(stageStyles.paddingLeft) - parseFloat(stageStyles.paddingRight);
    const slidePercent = parseFloat(getComputedStyle(root).getPropertyValue("--slide-w")) || 60;
    const slideWidth = contentWidth * (slidePercent / 100);
    slideUnit = slideWidth + Math.max(contentWidth * 0.05, 16);

    // height/width ratio — matches the pizza photos' own ~0.605 aspect
    // (1100x664px, all 10 identically cropped) plus a little breathing
    // room. Previously 1 (mobile, square) / 5:4 (desktop, portrait) — both
    // far taller than a landscape pizza actually needs, which left large
    // empty top/bottom margins inside the frame and made the pizza itself
    // look small even though the card was big. A frame shaped like the
    // photo lets object-fit:contain fill it edge to edge instead.
    // 0.62 (was 0.68) hugs the photo aspect more tightly, so the now much
    // wider slide does not drag a band of dead pink along with it.
    const ratio = cfg.ratio;
    const slideHeight = slideWidth * ratio;

    // wider slides need a wider arc, otherwise the neighbours creep in over
    // the active pizza instead of sitting clearly behind it
    radiusX = contentWidth * 0.62;
    radiusY = slideHeight * 0.5;

    // track needs room above the base slide height for the arc's rise, plus
    // the base slide sits flush at the bottom (the circle's front/lowest point)
    track.style.height = `${Math.round(slideHeight + radiusY + 20)}px`;
    slideEls.forEach((el) => {
      el.style.height = `${Math.round(slideHeight)}px`;
    });
  }

  function layout() {
    slideEls.forEach((el, trackIdx) => {
      const offset = trackIdx - pos;
      const abs = Math.abs(offset);
      if (abs > CLONES + 0.55) {
        el.style.opacity = "0";
        return;
      }
      const angleDeg = reducedMotion ? 0 : Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, offset * ANGLE_STEP));
      const rad = (angleDeg * Math.PI) / 180;
      const x = Math.sin(rad) * radiusX;
      const y = -(1 - Math.cos(rad)) * radiusY; // rises (negative/up) the further from center
      const rotate = reducedMotion ? 0 : Math.max(-16, Math.min(16, offset * -6));
      // steeper falloff than before (was 0.22 / min 0.4): the neighbours
      // give up more size per step, so the depth reads stronger without
      // scaling the active slide past 1 — upscaling it would only soften
      // the 1100px source photo.
      const scale = Math.max(1 - abs * 0.3, 0.34);
      el.style.transform = `translateX(${x}px) translateY(${y}px) rotate(${rotate}deg) scale(${scale})`;
      el.style.opacity = String(Math.max(1 - abs * 0.38, 0));
      el.style.zIndex = String(Math.round(1000 - abs * 10));
    });
  }

  function updatePanel(dataIdx, instant) {
    if (dataIdx === activeData) return;
    activeData = dataIdx;
    root.dataset.tone = dataIdx % 2 === 0 ? "pink" : "blue";
    clearTimeout(panelTimer);
    panel.classList.add("is-changing");
    panelTimer = setTimeout(
      () => {
        const p = data[dataIdx];
        els.current.textContent = String(dataIdx + 1).padStart(2, "0");
        els.category.textContent = p.tag;
        els.name.innerHTML = withMotoMark(p.name);
        els.short.innerHTML = withMotoMark(p.short || p.desc);
        els.ingredients.innerHTML = withMotoMark(p.desc);
        if (els.allergens) els.allergens.innerHTML = allergenLine(p);
        /* Jede Sorte hat ihren eigenen Preis, und er unterscheidet sich
           zwischen Detroit und New York. Fehlt er, bleibt die Zeile leer
           statt eine Zahl von einer anderen Sorte zu zeigen. */
        if (els.preis) {
          const betrag = p.preise && p.preise[cfg.preisFeld];
          els.preis.textContent = betrag ? `${betrag}\u00a0€` : "";
        }
        // Max' Pick rides along with the panel's own fade, so it appears and
        // disappears with the rest of the copy instead of popping separately
        if (els.pick) els.pick.hidden = !p.maxPick;
        if (els.top) els.top.hidden = !p.topSeller;
        panel.classList.remove("is-changing");
      },
      instant ? 0 : 160
    );
  }

  // keep pos within one lap of the real range — clones are visually
  // identical to their real counterpart, so re-basing here is invisible
  function normalizePos() {
    while (pos >= CLONES + count) pos -= count;
    while (pos < CLONES) pos += count;
  }

  function cancelSettle() {
    if (settleFrame) cancelAnimationFrame(settleFrame);
    settleFrame = null;
  }

  function settleTo(target) {
    cancelSettle();
    settleTarget = target;
    const start = pos;
    const distance = target - start;
    if (Math.abs(distance) < 0.001) {
      normalizePos();
      layout();
      updatePanel(dataIndexOf(Math.round(pos)), false);
      return;
    }
    const duration = reducedMotion ? 1 : Math.min(700, 320 + Math.abs(distance) * 240);
    const startTime = performance.now();
    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic — decelerating "snap"
      pos = start + distance * eased;
      layout();
      if (t < 1) {
        settleFrame = requestAnimationFrame(tick);
      } else {
        pos = target;
        normalizePos();
        layout();
        updatePanel(dataIndexOf(Math.round(pos)), false);
        settleFrame = null;
      }
    };
    settleFrame = requestAnimationFrame(tick);
  }

  function goTo(steps) {
    // base on the last commanded target (not the live, still-interpolating
    // pos) so rapid arrow/key taps accumulate instead of each one cancelling
    // the previous step before it visibly moved
    const base = settleFrame ? settleTarget : Math.round(pos);
    settleTo(base + steps);
  }

  /* Jump straight to one pizza by its index in this instance's data. Converts the target
     into a relative step count and hands off to goTo(), so the movement, the
     easing and the panel update are the very same code path a swipe or an
     arrow tap uses — no second navigation. The step count takes the shorter
     way round the ring, so nothing ever travels the long way for a pizza
     sitting just behind the current one. */
  function goToData(dataIdx) {
    const base = settleFrame ? settleTarget : Math.round(pos);
    let delta = (((dataIdx - dataIndexOf(base)) % count) + count) % count;
    if (delta > count / 2) delta -= count; // shorter direction
    if (delta !== 0) goTo(delta);
  }

  /* Max' Pick is a recommendation, so the whole unit — figure, bubble and
     both lines — behaves like one button that carries you to the pizza he is
     recommending. Keyboard included, because it is a control now. */
  if (els.pick) {
    /* the destination is whatever data/menu.js currently flags as topSeller —
       move that flag to another pizza and both the label and this jump follow,
       with no change here. Falls back to the maxPick pizza if no top seller is
       set, so the control is never left pointing at nothing. */
    const pickIdx = data.findIndex((p) => p.topSeller) >= 0
      ? data.findIndex((p) => p.topSeller)
      : data.findIndex((p) => p.maxPick);
    if (pickIdx >= 0) {
      els.pick.tabIndex = 0;
      els.pick.setAttribute("role", "button");
      els.pick.setAttribute("aria-label", `Zu Max' Empfehlung wechseln: ${data[pickIdx].name}`);
      els.pick.addEventListener("click", () => goToData(pickIdx));
      els.pick.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
          e.preventDefault();
          goToData(pickIdx);
        }
      });
    }
  }

  id("Prev").addEventListener("click", () => goTo(-1));
  id("Next").addEventListener("click", () => goTo(1));

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(-1);
    if (e.key === "ArrowRight") goTo(1);
  });

  // ---- drag / swipe: unified mouse + touch via the Pointer Events API ----
  let dragging = false;
  let axis = null; // 'x' | 'y' | null (undecided, within the deadzone)
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartPos = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0; // px/ms

  track.addEventListener("pointerdown", (e) => {
    cancelSettle();
    dragging = true;
    axis = null;
    dragStartX = lastX = e.clientX;
    dragStartY = e.clientY;
    dragStartPos = pos;
    lastT = performance.now();
    velocity = 0;
    track.classList.add("is-dragging");
    track.setPointerCapture(e.pointerId);
  });

  track.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;

    if (axis === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; // small deadzone before committing to an axis
      axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (axis === "y") {
        // vertical intent — hand the gesture back to the page (normal scroll)
        dragging = false;
        track.classList.remove("is-dragging");
        return;
      }
    }
    if (axis !== "x") return;

    e.preventDefault(); // committed to a horizontal drag — stop any scroll-chaining
    pos = dragStartPos - dx / slideUnit;
    layout();

    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = now;
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("is-dragging");
    if (axis !== "x") return;

    // project the release velocity forward, then snap to the nearest ring
    // slot — a firm flick lands one slot further even if barely dragged
    const unitVelocity = velocity / slideUnit;
    const projected = pos - unitVelocity * 140;
    const clamped = Math.max(dragStartPos - CLONES, Math.min(dragStartPos + CLONES, projected));
    settleTo(Math.round(clamped));
  }
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", (e) => {
    if (dragging && e.buttons === 0) endDrag();
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      measure();
      layout();
    }, 120);
  });

  measure();
  layout();
  updatePanel(dataIndexOf(Math.round(pos)), true);
}

/* ---------- Preiskarte unter dem Karussell -------------------------------
   Bis zum 19.12.2026 standen hier zwei Kaesten nebeneinander — "Ganze Pizza"
   und "Stueckpizza" —, die zugleich der Umschalter zwischen beiden
   Bildstrecken waren. Online werden jetzt ausschliesslich ganze Pizzen
   verkauft. Damit gibt es nichts mehr zu waehlen: aus dem Schalter wird eine
   Angabe.

   Geblieben ist genau eine Karte, mittig unter der Produktbeschreibung. Sie
   sieht aus wie frueher die gewaehlte Karte (dieselbe Klasse is-active,
   dieselben Farben, derselbe Schatten) — nur ist sie kein Knopf mehr: kein
   role, kein tabindex, keine Pfeiltasten, kein Hover-Wechsel. Wer nichts
   waehlen kann, soll auch nichts angeboten bekommen.

   Beschriftung und Groessenzeile kommen aus MOTO_PIZZA_STYLES. Der PREIS
   kommt nicht von hier: er gehoert zur einzelnen Pizza und wird von
   initPizzaSelector in das <span id="<prefix>Preis"> geschrieben, sobald das
   Karussell eine Sorte zeigt. Deshalb laeuft diese Funktion VOR den
   Karussells — sie legt das Element an, das die anderen dann fuellen.
   ---------------------------------------------------------------------- */
function initPizzaStyles() {
  if (typeof MOTO_PIZZA_STYLES === "undefined") return;

  document.querySelectorAll("[data-style]").forEach((box) => {
    const style = MOTO_PIZZA_STYLES.find((st) => st.id === box.dataset.style);
    if (!style) return;

    /* Die id der Preiszeile folgt derselben Namensregel wie der Rest des
       Panels (selPreis / nyPreis), damit initPizzaSelector sie ueber sein
       cfg.prefix findet, ohne dass hier eine zweite Liste gepflegt wird. */
    const preisId = box.id.replace(/StyleBox$/, "") + "Preis";

    box.innerHTML = `
      <div class="selector__style selector__style--solo is-active">
        <span class="selector__style-name">${escapeHtml(style.label)}</span>
        <span class="selector__style-note">${escapeHtml(style.note)}</span>
        <span class="selector__style-price" id="${escapeHtml(preisId)}"></span>
      </div>`;
  });
}

/* ---------- Infinite gallery strip ----------------------------------------
   Fertige Kampagnenfotos, nicht die freigestellten Produktbilder der
   Speisekarte: jedes Motiv bringt seine eigene Pizza, seinen Schauplatz und
   seine MOTO-Markierung schon mit, deshalb speist sich der Streifen aus
   dieser Liste und nicht aus MOTO_MENU.

   Seit dem 19.12.2026 sind es dreizehn Motive (vorher sechs): neun Berliner
   Schauplätze, dann das Restaurant innen und die Außenfassade. Die Reihen-
   folge hier ist die Reihenfolge im Streifen.

   Alle dreizehn Quellen sind 1536 × 1024, also exakt 3:2 — genau das Format
   der Kachel (420 × 280). `object-fit: cover` schneidet deshalb bei KEINEM
   Bild etwas ab, und `focus` steht folgerichtig überall auf der Mitte. Es
   bleibt trotzdem erhalten: käme je ein Motiv in einem anderen Format dazu,
   ist der Hebel da, ohne dass das Markup angefasst werden muss.

   Ausgeliefert werden sie als JPEG 1200 × 800 (q92, ohne Farbunterabtastung,
   progressiv) — dieselbe Größe und dieselbe Dateigrößenordnung wie die
   früheren sechs. Das sind 2,9 Bildpunkte je dargestelltem CSS-Pixel, also
   mehr als Retina braucht; aus 31,7 MB PNG werden so 4,9 MB.
   ------------------------------------------------------------------------ */
const MOTO_GALLERY = [
  { file: "gallery-01", alt: "MOTO PIZZA vor dem Brandenburger Tor, daneben der pinke MOTO Lieferwagen", focus: "50% 50%" },
  { file: "gallery-02", alt: "MOTO PIZZA am Alexanderplatz mit dem Fernsehturm im Hintergrund", focus: "50% 50%" },
  { file: "gallery-03", alt: "MOTO PIZZA in den Hackeschen Höfen, daneben ein Stapel bunter MOTO Kartons", focus: "50% 50%" },
  { file: "gallery-04", alt: "MOTO PIZZA an der Spree vor dem Berliner Dom, daneben der MOTO Lieferwagen", focus: "50% 50%" },
  { file: "gallery-05", alt: "MOTO PIZZA im gelben Karton auf den Stufen am Gendarmenmarkt", focus: "50% 50%" },
  { file: "gallery-06", alt: "MOTO PIZZA in der Friedrichstraße, daneben der pinke MOTO Lieferwagen", focus: "50% 50%" },
  { file: "gallery-07", alt: "Picknick mit MOTO PIZZA an der Spree, im Hintergrund Museumsinsel und Fernsehturm", focus: "50% 50%" },
  { file: "gallery-08", alt: "MOTO PIZZA am Rosenthaler Platz am Abend, daneben der MOTO Lieferwagen", focus: "50% 50%" },
  { file: "gallery-09", alt: "MOTO PIZZA auf den Stufen der Alten Nationalgalerie", focus: "50% 50%" },
  { file: "gallery-10", alt: "Sitzbereich im MOTO Store mit der MOTO MAX Wandgrafik und zwei Detroit Style Pizzen", focus: "50% 50%" },
  { file: "gallery-11", alt: "Thekenbereich im MOTO Store mit Menütafel und gestapelten Pizzakartons", focus: "50% 50%" },
  { file: "gallery-12", alt: "MOTO PIZZA im gelben Karton vor der beleuchteten MOTO Außenfassade", focus: "50% 50%" },
  { file: "gallery-13", alt: "MOTO PIZZA im pinken Karton vor der beleuchteten MOTO Außenfassade mit dem Lieferwagen", focus: "50% 50%" },
];

function renderGallery() {
  const track = document.getElementById("galleryTrack");
  if (!track) return;

  const items = MOTO_GALLERY.map(
    (g) =>
      `<div class="gallery__item"><img src="assets/images/${g.file}.jpg" alt="${escapeHtml(g.alt)}" style="object-position:${g.focus}" loading="lazy" decoding="async" /></div>`
  ).join("");

  /* Der Inhalt steht zweimal da, damit die CSS-Schleife bei -50% wieder am
     Anfang ist. Entscheidend fuer die Nahtlosigkeit: der Abstand zwischen
     den Kacheln steckt als margin-right IN der Kachel, nicht als `gap` in
     der Bahn. Mit `gap` waere die Bahn 2N*Breite + (2N-1)*Abstand breit,
     die Haelfte davon also um einen halben Abstand zu kurz — die Schleife
     haette bei jedem Durchlauf einen sichtbaren Versatz. Mit margin-right
     ist die Bahn 2N*(Breite+Abstand) breit und -50% trifft exakt eine
     Garnitur. */
  track.innerHTML = items + items;

  /* Die Laufzeit waechst mit der Zahl der Bilder, damit die Geschwindigkeit
     auf dem Schirm gleich bleibt: mehr Motive heisst laengere Bahn, also
     muss die Runde laenger dauern. Die Sekunden je Bild stehen im CSS. */
  track.style.setProperty("--gallery-bilder", String(MOTO_GALLERY.length));
}

/* ---------- MOTO DELIVERY DEALS slider ---------------------------------------------
   Dieselbe Mechanik wie zuvor die Deals, weil sie sich bewährt hat: der
   Transport ist CSS scroll-snap. Touch-Swipe, Trackpad, Shift-Wheel,
   Pfeiltasten und die Scrollbar funktionieren dadurch von selbst, die
   Trägheit fühlt sich auf jedem Gerät nativ an, und weil die Karten INNERHALB
   der Bahn scrollen, kann die Seite selbst nie eine Querscrollbar bekommen.

   Ein Unterschied zu den früheren Deal-Karten: dort lagen mehrere Karten
   nebeneinander und die Bahn rastete links ein. Ein Delivery Deal ist ein
   ganzes Werbemotiv und will die Bühne für sich — die Karten rasten deshalb
   MITTIG ein. Auf dem Desktop steht ein Deal im Fokus, links und rechts
   schauen die Nachbarn an, damit
   ohne Erklärung sichtbar ist, dass es weitergeht.

   JS macht nur, was CSS nicht kann: Zähler und Punkte mit der Scrollposition
   synchron halten, die Bahn bewegen, wenn Pfeil oder Punkt benutzt wird, und
   die Bedienelemente ausblenden, wenn ohnehin alles passt.

   Die Sektion startet `hidden` in index.html und wird erst sichtbar, wenn es
   etwas zu zeigen gibt: leert man MOTO_MENUES, verschwindet sie ohne weitere
   Änderung. Zähler und Punkte zählen die Liste, nicht eine feste Zahl — aus
   vier Einträgen wird 01/04 von selbst.
   ---------------------------------------------------------------------- */
function initMenues() {
  const section = document.getElementById("menues");
  const track = document.getElementById("menuesTrack");
  const nav = document.getElementById("menuesNav");
  const dots = document.getElementById("menuesDots");
  const zaehler = document.getElementById("menuesCount");
  const prev = document.getElementById("menuesPrev");
  const next = document.getElementById("menuesNext");
  if (!section || !track || typeof MOTO_MENUES === "undefined" || !MOTO_MENUES.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehavior = reducedMotion ? "auto" : "smooth";
  const zwei = (n) => String(n).padStart(2, "0");

  /* Das Motiv trägt Nummer, Namen und Inhalt bereits selbst; die Karte sagt
     dasselbe noch einmal in Text — in der Lesereihenfolge Bild, Name, ein
     Satz, Inhalt, Preis. Der Alternativtext nennt den Inhalt, damit Vorlesen
     und Bildausfall dieselbe Information liefern. `bild` trägt die Endung
     selbst, weil die Delivery Deals als JPG geliefert wurden und unverändert
     bleiben sollen; nur der Pfad davor ist fest. */
  track.innerHTML = MOTO_MENUES.map(
    (m) => `
    <article class="menue-card" aria-roledescription="Delivery Deal">
      <div class="menue-card__media">
        <img src="assets/images/${escapeHtml(m.bild)}"
             alt="${escapeHtml(m.items.join(", "))} — Delivery Deal ${zwei(m.nr)}, ${escapeHtml(m.name)}"
             width="${m.bw}" height="${m.bh}" loading="lazy" decoding="async" draggable="false" />
      </div>
      <div class="menue-card__body">
        <p class="menue-card__meta">
          <span class="menue-card__nr">Deal ${zwei(m.nr)}</span>
          <span class="menue-card__stil">${escapeHtml(m.stil)}</span>
        </p>
        <h3 class="menue-card__name">${withMotoMark(m.name)}</h3>
        <p class="menue-card__desc">${withMotoMark(m.desc)}</p>
        <ul class="menue-card__items">
          ${m.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}
        </ul>
        <p class="menue-card__price${m.price ? "" : " menue-card__price--soon"}">${
          m.price ? `<span class="menue-card__ab">ab</span> ${escapeHtml(m.price)}&nbsp;€` : "Preis folgt"
        }</p>
      </div>
    </article>`
  ).join("");

  section.hidden = false;

  const cards = [...track.children];

  dots.innerHTML = MOTO_MENUES.map(
    (m, i) => `<button type="button" role="tab" class="menues__dot" data-idx="${i}"
                 aria-selected="${i === 0}" aria-label="Delivery Deal ${i + 1} von ${MOTO_MENUES.length}: ${escapeHtml(m.name)}"></button>`
  ).join("");
  const dotEls = [...dots.children];
  const jetzt = zaehler ? zaehler.querySelector(".menues__count-now") : null;
  const alle = zaehler ? zaehler.querySelector(".menues__count-all") : null;
  if (alle) alle.textContent = zwei(MOTO_MENUES.length);

  /* Die Karten rasten mittig ein, also entscheidet die Bildmitte — nicht die
     linke Kante wie bei einer links ausgerichteten Bahn. Das ist dieselbe
     Antwort, auf die scroll-snap selbst zuläuft, sodass Zähler und Punkte
     nie etwas anderes behaupten als das Auge sieht. */
  /* Gemessen wird über die tatsächlichen Rechtecke, nicht über offsetLeft:
     offsetLeft zählt ab dem positionierten Vorfahren und weiß nichts von der
     Scrollposition der Bahn — damit läge die Mitte je nach Scrollstand
     woanders. Der Versatz zwischen Kartenmitte und Bahnmitte ist dagegen
     immer genau die Strecke, die noch zu scrollen ist. Die Fokuskarte ist
     zudem skaliert; ihre Mitte bleibt davon unberührt, ihre Breite nicht —
     deshalb wird ausschließlich die Mitte verwendet. */
  function versatz(card) {
    const c = card.getBoundingClientRect();
    const t = track.getBoundingClientRect();
    return c.left + c.width / 2 - (t.left + t.width / 2);
  }

  function activeIndex() {
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(versatz(card));
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  }

  function scrollToCard(i) {
    const card = cards[Math.max(0, Math.min(cards.length - 1, i))];
    track.scrollTo({ left: track.scrollLeft + versatz(card), behavior: scrollBehavior });
  }

  let syncFrame = null;
  function sync() {
    if (syncFrame) return;
    syncFrame = requestAnimationFrame(() => {
      syncFrame = null;
      const i = activeIndex();
      cards.forEach((card, ci) => card.classList.toggle("is-active", ci === i));
      dotEls.forEach((dot, di) => {
        dot.classList.toggle("is-active", di === i);
        dot.setAttribute("aria-selected", String(di === i));
      });
      if (jetzt) jetzt.textContent = zwei(i + 1);
      // an den Enden gibt es nichts mehr zu holen — das zu zeigen ist
      // ehrlicher, als eine Schaltfläche anzubieten, die nichts tut
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= max - 1;
    });
  }

  /* Bedienelemente gibt es nur, solange die Bahn wirklich überläuft */
  function updateControls() {
    const overflows = track.scrollWidth - track.clientWidth > 2;
    nav.hidden = !overflows;
    prev.hidden = !overflows;
    next.hidden = !overflows;
    sync();
  }

  track.addEventListener("scroll", sync, { passive: true });
  dotEls.forEach((dot, i) => dot.addEventListener("click", () => scrollToCard(i)));
  prev.addEventListener("click", () => scrollToCard(activeIndex() - 1));
  next.addEventListener("click", () => scrollToCard(activeIndex() + 1));

  /* Maus-Drag, für Zeiger ohne Swipe. Touch bleibt vollständig dem Browser
     überlassen, damit native Trägheit und Snap unangetastet bleiben. Die 6px
     Totzone verhindert, dass ein simpler Klick als Zug gelesen wird. */
  if (window.matchMedia("(pointer: fine)").matches) {
    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
    });
    track.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true;
      track.setPointerCapture(e.pointerId);
      track.scrollLeft = startScroll - dx;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("is-dragging");
      if (moved) scrollToCard(activeIndex()); // auf den nächsten Rastpunkt setzen
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("pointerleave", endDrag);
  }

  let menuesResizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(menuesResizeTimer);
    menuesResizeTimer = setTimeout(updateControls, 120);
  });

  /* Die erste Messung fällt, bevor Webfonts und Motive die Kartenhöhe
     festgelegt haben — ob die Bahn überläuft, kann sich also noch unter uns
     ändern. Die Bahn selbst beobachten und neu entscheiden, wenn sie sich
     ändert. */
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => updateControls()).observe(track);
  }
  window.addEventListener("load", updateControls);

  observeReveal(section.querySelectorAll("[data-reveal]"));
  updateControls();
}

/* ---------- Snacks / Getränke product grids ------------------------------
   Shared renderer for both simple product sections (Snacks, Getränke) —
   image + name + tag/flavor + description + price, image filename prefix
   distinguishes the two (snack-<id>.png / drink-<id>.png).
   The deposit line is data-driven: only items carrying a `deposit` field
   render it, so the canned drinks get it while snacks and the bottled
   Sprudel stay exactly as they were — no per-section branching needed. */
function renderProductGrid(gridId, items, imgPrefix) {
  const grid = document.getElementById(gridId);
  if (!grid || !items) return;

  grid.innerHTML = items
    .map(
      (p) => `
    <article class="product-card reveal" data-reveal>
      <div class="product-card__media">
        <img src="assets/images/${imgPrefix}-${p.id}.png" alt="${p.name}${p.tag ? " – " + p.tag : ""}" loading="lazy" />
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__tag">${p.tag}</p>
        <p class="product-card__desc">${p.desc}</p>
        ${allergenLine(p)}
        <p class="product-card__price${p.price ? "" : " product-card__price--soon"}">${p.price ? p.price + "&nbsp;€" : "Preis folgt"}</p>
        ${p.deposit ? `<p class="product-card__deposit">zzgl. ${p.deposit}&nbsp;€ Pfand</p>` : ""}
      </div>
    </article>`
    )
    .join("");

  observeReveal(grid.querySelectorAll("[data-reveal]"));
}

/* ---------- Nav background on scroll -------------------------------------- */
function initNavScroll() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Moto Max peeking round the right screen edge ------------------
   He is position:fixed against the viewport, so the page scrolls underneath
   him and he stays glued to the edge he is hiding behind. Only one number is
   animated — how much of him is still tucked away, as a percentage of his
   own width, written to --max-x:

     at rest   24% hidden — the whole face, cap and the gripping glove are
               over the edge, the rest of him is not (30% on phones, which
               have less width to give away)
     scrolling he pulls himself round, past 0% to -6%, i.e. clear of the edge
     the last   slides to 118% and is clear of the screen, easing out rather
     fifth      than being cut off

   A couple of degrees of counter-rotation ride along, straightening as he
   emerges, so the lean looks like a body moving rather than an image sliding.

   The handler writes two custom properties and is rAF-coalesced, so a fast
   flick costs at most one style write per frame; CSS eases between the
   values, which is what keeps it smooth instead of welded to scrollY. It
   runs in reverse on the way back up for free, because everything is derived
   from the scroll position, not from a direction.
   -------------------------------------------------------------------- */
function initHeroMax() {
  const max = document.querySelector(".hero__max");
  const hero = document.querySelector(".hero");
  if (!max || !hero) return;

  /* Percentages of his own width still behind the edge. The asset is already
     just head + arm, so at rest only a quarter needs hiding for the face to
     read fully while the grip sits on the edge; by the end of the hero he has
     pulled himself right around it and a little way into the page. */
  const REST = 24;   // % of his own width behind the edge at rest
  const OUT = -6;    // % once the hero has scrolled by — fully round the corner
  const GONE = 118;  // % — fully clear of the viewport
  const EXIT = 0.86; // share of the hero after which he leaves

  const phone = () => window.matchMedia("(max-width: 640px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking = false;

  function update() {
    ticking = false;
    const rest = phone() ? REST + 6 : REST; // a little less of him on phones
    // spans almost the whole hero, so 25/50/75% of scrolling the hero really
    // is 25/50/75% of his emergence; he only starts leaving once the hero
    // itself is on its way out
    const travel = hero.offsetHeight - window.innerHeight * 0.12;
    const p = Math.min(Math.max(window.scrollY / Math.max(travel, 1), 0), 1);

    let x, rot;
    if (p <= EXIT) {
      const t = p / EXIT;
      x = rest + (OUT - rest) * t;   // emerges, progressively
      rot = -3 + 3 * t;              // and straightens up as he does
    } else {
      const t = (p - EXIT) / (1 - EXIT);
      x = OUT + (GONE - OUT) * t;    // then slides away to the right
      rot = 3 * t;
    }
    max.style.setProperty("--max-x", x.toFixed(2) + "%");
    max.style.setProperty("--max-rot", rot.toFixed(2) + "deg");
    max.classList.toggle("is-in", p < 0.99);
  }

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  update();
  // let the hero's own entrance finish first, then he leans into frame
  setTimeout(() => { update(); max.classList.add("is-in"); }, reduced ? 200 : 2400);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}

/* ---------- Mobile nav toggle ---------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById("burgerBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  const close = () => {
    btn.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
  };

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("is-open", !open);
  });

  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

/* ---------- Scroll reveal (IntersectionObserver) --------------------------- */
let revealObserver;
function initScrollReveal() {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  observeReveal(document.querySelectorAll("[data-reveal]"));
}

function observeReveal(nodes) {
  nodes.forEach((el) => {
    const delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--d", delay);
    revealObserver.observe(el);
  });
}

/* ---------- Magnetic button hover ------------------------------------------ */
function initMagneticButtons() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (!isFinePointer) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.28}px, ${y * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  });
}

/* ---------- Hero image subtle parallax -------------------------------------- */
function initHeroParallax() {
  const img = document.getElementById("heroImg");
  const hero = document.querySelector(".hero");
  if (!img || !hero) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // gentle drift only — the product image is object-fit:contain now, not a
  // full-bleed cover photo, so no scale-up is needed to avoid edge gaps
  window.addEventListener(
    "scroll",
    () => {
      const p = Math.min(window.scrollY / hero.offsetHeight, 1);
      img.style.transform = `translateY(${p * 36}px)`;
    },
    { passive: true }
  );
}

/* ---------- Floating hero toppings: scroll-linked depth/parallax ----------
   Each .hero__topping carries its own data-speed/-drift/-rotate/-tilt/-scale,
   read once on init. `progress` is a direct, un-normalized function of
   window.scrollY (not divided by the hero's own height) — that's the fix
   over the first version, which divided by ~950px of hero height and made
   the motion barely perceptible until the section had nearly scrolled past.
   Tying it straight to scrollY means a normal scroll gesture (a few hundred
   px) already produces a clearly visible shift. It's a pure function of
   scroll position, so it runs forwards AND backwards in exact lockstep with
   the scrollbar — never fixed/pinned, never "stuck". Each element gets its
   own translateY(speed) / translateX(drift) / rotate / scale off that same
   progress, so they drift apart at different rates (some faster, some
   slower, some barely) for the layered floating look, plus a fixed
   data-tilt base rotation so they read as loosely scattered stickers even
   at rest. rAF-throttled so the scroll handler itself stays cheap. */
function initHeroToppingsParallax() {
  const toppings = document.querySelectorAll(".hero__topping");
  if (!toppings.length) return;

  const items = Array.from(toppings).map((el) => ({
    el,
    speed: parseFloat(el.dataset.speed) || 100,
    drift: parseFloat(el.dataset.drift) || 20,
    rotate: parseFloat(el.dataset.rotate) || 16,
    tilt: parseFloat(el.dataset.tilt) || 0,
    scale: parseFloat(el.dataset.scale) || 0.15,
  }));

  // the CSS entrance animation (heroToppingIn, see style.css) owns each
  // element's transform first and — while it's running — wins over any
  // inline style we set below (CSS animations outrank plain inline styles
  // in the cascade). Once it finishes we clear it so the scroll-driven
  // inline transform underneath (already being kept up to date the whole
  // time) becomes visible — its 0%/100% keyframe ends exactly at this
  // topping's resting transform, so the handoff has no visible snap.
  // Opacity must be set explicitly too: the base rule that declares the
  // animation also sets opacity:0 as its static (non-animated) value, so
  // clearing the animation alone would make the topping fall straight
  // back to invisible the instant its entrance finishes.
  items.forEach(({ el }) => {
    el.addEventListener("animationend", () => {
      el.style.animation = "none";
      el.style.opacity = "1";
    }, { once: true });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(({ el, tilt }) => {
      el.style.animation = "none";
      el.style.opacity = "1";
      el.style.transform = `rotate(${tilt}deg)`;
    });
    return;
  }

  let ticking = false;

  function apply() {
    ticking = false;
    const mobile = window.innerWidth < 640;
    const intensity = mobile ? 0.55 : 1; // smaller travel distance on mobile, per spec
    // 560px of scroll = one full "unit" of motion — reached well within the
    // hero's own height, so the float is visible throughout a normal scroll,
    // not just in the last few px before the section leaves the viewport.
    const progress = Math.max(-0.4, Math.min(window.scrollY / 560, 2.4));

    items.forEach(({ el, speed, drift, rotate, tilt, scale }) => {
      const y = progress * speed * intensity;
      const x = progress * drift * intensity;
      const r = tilt + progress * rotate * intensity;
      const s = 1 + progress * scale * intensity;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`;
    });
  }

  function onScrollOrResize() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(apply);
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
  apply();
}
