/* Cotla sheep guide (hilo-24, made small in hilo-34). The founder asked for "the sheep walking and explaining each thing".
   Rules:
   - The first time a screen opens, a small sheep walks in at the bottom, to her corner above the tab bar.
     She says one short line per part in a small bubble next to her (hilo-34: no big bubble in the middle),
     and a thin gold ring shows the part she talks about. Then she settles in her corner (helper.js).
   - The app chooses the pose (wave, point, unsure, happy). People cannot choose poses; there are no pose buttons.
   - The bubble text is read by the screen reader (aria-live). The bubble never blocks the app: it is not a pop-up window.
   - "Hide the sheep" turns it off. In Learn, "Show the sheep again" and "Show the sheep" bring it back.
   - With "reduce motion" the sheep does not walk: it just stands in its place.
   - When it is done, the sheep is removed, so it uses no battery.
   - It keeps one small note on this device ("hilo-guide", see hilo.js): if it is hidden, and which screens it showed.
   - Nothing is loaded from the internet. Inside a frame (tests, the all-screens page) it does not run, unless ?sheep=1. */
(function () {
  "use strict";
  if (typeof document === "undefined" || !document.body || !window.HiloSheep || !window.HILO_GUIDE_STORE) return;
  var ask = /[?&]sheep=1(&|$)/.test(location.search), framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed && !ask) return;
  var S = window.HILO_GUIDE_STORE;

  function T(s) { var d = { es: window.HILO_ES, fr: window.HILO_FR }[document.documentElement.lang]; return d && d.ui && d.ui[s] || s; }
  function calm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* Each step: where the sheep goes, what it says, and the pose the app picks. */
  /* Each step: where it points, a SHORT line (hilo-34, Manager: at most about 10 words), and the pose the app picks. */
  var STEPS = {
    home: [
      ["#main .hero .hshot", "Hi! Every garment has a label. I help read it.", "wave"],
      ['#main .pad [data-go="scan"]', "Scan the label inside your garment here.", "point"],
      [".tabs", "Fabrics, shops and more are down here.", "point"]
    ],
    result: [
      ["#main .vitrine .stage", "Your garment, drawn in its label's colours.", "happy"],
      ["#main .woven", "What it is made of, and how much.", "point"],
      ["#main .could", "Not sure here. Please check the label.", "unsure"],
      ["#main .wash", "How to wash it.", "point"]
    ],
    fabrics: [["#main h1", "Tap a fibre to read about it.", "point"]],
    compare: [["#main h1", "Put two labels side by side here.", "point"]],
    shops: [["#main h1", "Shops and brands, with fibres according to them.", "point"]],
    learn: [
      ["#main h1", "What label words and logos promise.", "point"],
      ["#main #guide", "Show me again, or hide me, here.", "happy"]
    ]
  };

  var tour = null, SIZE = 48;

  function start(v) {
    if (tour || !STEPS[v]) return;
    var o = S.read();
    if (o.off || o.seen[v]) return;
    /* Wait until the opening is gone. */
    if (document.getElementById("intro") || document.getElementById("closeup")) {
      setTimeout(function () { if (window.HILO_NOW && window.HILO_NOW() === v) start(v); }, 500);
      return;
    }
    var list = STEPS[v].filter(function (s) { return document.querySelector(s[0]); });
    if (!list.length) return;
    o.seen[v] = 1; S.write(o);

    var box = document.createElement("div");
    box.id = "guide-sheep";
    box.innerHTML = '<div class="gb" role="region" aria-label="' + T("Sheep guide") + '"><div class="glane"><div class="gs" aria-hidden="true"><div class="gsf"></div></div></div>' +
      '<div class="gbub"><p class="gt" aria-live="polite"></p><div class="gbtn"><button type="button" class="gnext"></button><button type="button" class="ghide">' + T("Hide the sheep") + "</button></div></div></div>";
    document.body.appendChild(box);
    document.body.classList.add("guiding");
    var walker = box.querySelector(".gs"), flip = box.querySelector(".gsf"), text = box.querySelector(".gt"), next = box.querySelector(".gnext");
    var sheep = window.HiloSheep.mount(flip, { label: T("Cotla sheep") }); // hilo-35: sheep D colours (cream fleece), like the opening
    walker.setAttribute("aria-hidden", "true");
    tour = { v: v, box: box, sheep: sheep, list: list, i: -1, x: 0, ring: null, timer: 0 };
    next.addEventListener("click", function (e) { if (tour && !(e && e.detail > 1)) step(tour.i + 1); }); // hilo-36: a double tap counts as one tap; no error after the end
    box.querySelector(".ghide").addEventListener("click", hide);
    document.addEventListener("keydown", key);
    /* She starts just outside the left edge and walks in. */
    tour.x = calm() ? end(box, walker) : -(walker.offsetWidth || SIZE);
    place(walker, tour.x, true);
    sheep.pose("wave");
    step(0);
  }

  /* Her corner: the right end of the lane, where the helper sheep sits (helper.js). */
  function end(box, walker) {
    var w = box.querySelector(".glane").getBoundingClientRect().width;
    return Math.max(0, w - (walker.offsetWidth || SIZE));
  }

  function key(e) { if ((e.key === "Escape" || e.key === "Esc") && tour && !document.getElementById("closeup")) stop(); }

  function place(walker, x, now) {
    walker.style.transitionDuration = now ? "0s" : "";
    walker.style.transform = "translate3d(" + x.toFixed(0) + "px,0,0)";
  }

  function step(i) {
    var t = tour;
    if (!t) return;
    if (i >= t.list.length) return stop(true);
    t.i = i;
    clearTimeout(t.timer);
    if (t.ring) t.ring.classList.remove("gfocus");
    var s = t.list[i], el = document.querySelector(s[0]);
    if (!el) return step(i + 1);
    var still = calm();
    el.classList.add("gfocus");
    t.ring = el;
    t.box.querySelector(".gnext").textContent = T(i === t.list.length - 1 ? "OK" : "Next");
    /* Say it after a short moment, so the screen reader notices the change. */
    /* Scroll only after the new text is in: a longer text makes the bubble taller, and the part must stay above it. */
    setTimeout(function () { if (tour !== t) return; t.box.querySelector(".gt").textContent = T(s[1]); band(t); if (s[0] !== ".tabs") clear(t, el, still); }, 60);

    /* She walks once, to her corner; after that she stays and only her pose changes. */
    var walker = t.box.querySelector(".gs"), flip = t.box.querySelector(".gsf");
    var size = walker.offsetWidth || SIZE;
    var x = end(t.box, walker), dx = x - t.x;
    t.x = x;
    if (still || Math.abs(dx) < 4) { place(walker, x, true); t.sheep.pose(s[2]); return; }
    /* The walk speed fits the steps of the drawing (sheep D, hilo-32: about 0.24 of its width per second),
       but never longer than 3 s, so the guide does not keep people waiting. */
    var secs = Math.min(3, Math.abs(dx) / (size * 0.24));
    flip.style.transform = dx < 0 ? "scaleX(-1)" : "";
    walker.style.transitionDuration = secs.toFixed(2) + "s";
    t.sheep.pose("idle");
    t.sheep.walk(true);
    place(walker, x, false);
    walker.style.transitionDuration = secs.toFixed(2) + "s";
    t.timer = setTimeout(function () {
      if (tour !== t) return;
      t.sheep.walk(false);
      flip.style.transform = "";
      t.sheep.pose(s[2]);
    }, secs * 1000);
  }

  /* hilo-37 (Manager): the band must never hide a button. The page gets room at the bottom as tall as the band,
     so everything can scroll above it (hilo.css, body.guiding .app). */
  function band(t) { var s = document.body.style; if (s.setProperty) s.setProperty("--gband", (t.box.offsetHeight || 150) + "px"); }

  /* Scroll so the part it explains sits above the bubble, never under it. */
  function clear(t, el, still) {
    var r = el.getBoundingClientRect(), top = t.box.querySelector(".gbub").getBoundingClientRect().top, head = 76;
    var dy = r.bottom > top - 16 ? Math.min(r.bottom - (top - 16), r.top - head) : r.top < head ? r.top - head : 0;
    if (dy && window.scrollBy) window.scrollBy({ top: dy, behavior: still ? "auto" : "smooth" });
  }

  function hide() {
    var o = S.read();
    o.off = true; S.write(o);
    var t = tour;
    if (!t) return;
    t.box.querySelector(".gbtn").hidden = true;
    t.box.querySelector(".gt").textContent = T("The sheep is hidden. You can show it again in Learn.");
    if (t.ring) t.ring.classList.remove("gfocus");
    var main = document.getElementById("main");
    if (main) try { main.focus({ preventScroll: true }); } catch (e) {}
    t.timer = setTimeout(function () { if (tour === t) stop(); }, 2600);
  }

  /* End the tour and remove the sheep. "happy" is a short goodbye when the tour was finished. */
  function stop(done) {
    var t = tour;
    if (!t) return;
    tour = null;
    clearTimeout(t.timer);
    document.removeEventListener("keydown", key);
    if (t.ring) t.ring.classList.remove("gfocus");
    var hadFocus = t.box.contains(document.activeElement);
    document.body.classList.remove("guiding");
    if (document.body.style.removeProperty) document.body.style.removeProperty("--gband");
    function gone() {
      t.sheep.destroy();
      if (t.box.parentNode) t.box.parentNode.removeChild(t.box);
    }
    if (done && !calm()) {
      t.sheep.walk(false);
      t.sheep.pose("happy");
      t.box.classList.add("bye");
      setTimeout(gone, 700);
    } else gone();
    if (hadFocus) {
      var main = document.getElementById("main");
      if (main) try { main.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  window.HILO_GUIDE = { stop: function () { stop(); }, steps: STEPS };
  /* hilo.js calls this after it draws a screen. */
  window.HILO_AFTER = function (v) {
    if (tour) stop();
    start(v);
  };
  if (window.HILO_NOW) start(window.HILO_NOW());
})();
