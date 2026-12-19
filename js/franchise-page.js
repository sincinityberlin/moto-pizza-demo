/* ==========================================================================
   DEIN STORE — Einblendungen der Franchise-Landingpage
   Bewusst eine EIGENE Datei neben js/dein-store.js: dort steckt das
   siebenstufige Bewerbungsformular samt Validierung, Datei-Upload und dem
   Weg zu /api/franchise. Daran wird nichts angefasst, also bekommt die
   Seitendramaturgie ihren eigenen Platz.

   Die Seite laedt js/main.js nicht (das gehoert der Startseite und zieht
   Karussells, Galerie und Hero mit), deshalb gibt es hier auch keinen
   Beobachter fuer [data-reveal]. Genau den bringt diese Datei nach — mit
   derselben Mechanik und denselben Klassennamen wie main.js, damit sich die
   Unterseite anfuehlt wie der Rest der Website.

   Ohne diesen Beobachter blieben alle Abschnitte unsichtbar: die globale
   Regel [data-reveal] setzt opacity auf 0, und erst .is-visible holt sie
   zurueck.
   ========================================================================== */
(function () {
  "use strict";

  var knoten = document.querySelectorAll("[data-reveal]");
  if (!knoten.length) return;

  /* Wer weniger Bewegung angefordert hat, bekommt den Inhalt sofort und ohne
     Beobachter. Die globale Reduced-Motion-Regel setzt opacity und transform
     ohnehin zurueck; .is-visible hier mitzusetzen kostet nichts und macht den
     Zustand eindeutig. */
  var wenigerBewegung =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (wenigerBewegung || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(knoten, function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  /* rootMargin schneidet unten 12 % ab: ein Abschnitt blendet sich ein, wenn
     er ein gutes Stueck im Bild ist, nicht schon beim ersten Pixel. Einmal
     sichtbar bleibt sichtbar — unobserve verhindert, dass etwas beim
     Zurueckscrollen erneut aufblitzt. */
  var beobachter = new IntersectionObserver(
    function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        beobachter.unobserve(e.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -12% 0px" }
  );

  Array.prototype.forEach.call(knoten, function (el) {
    beobachter.observe(el);
  });
})();
