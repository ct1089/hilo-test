/* Cotla motion (hilo-13b). Small effects that make the app feel like cloth in your hand.
   Rules for every effect here:
   - It stops at once when the phone or computer asks for less motion ("reduce motion").
   - It never covers text and never moves text while you read it. Without this file every screen looks the same, only still.
   - It is cheap: only transform and opacity change, at most once per screen frame. No library, nothing loaded from the internet. */
(function () {
  "use strict";
  if (typeof document === "undefined" || !document.addEventListener || !window.requestAnimationFrame) return;
  var ask = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function calm() { return ask.matches; }
  var main = document.getElementById("main");
  if (!main) return;

  /* 1. Cards that tilt toward your finger or mouse, with a soft light on the cloth.
     At most 6 degrees, so the words on the card stay easy to read. */
  var card = null, wait = 0, px = 0, py = 0;
  function lean() {
    wait = 0; if (!card) return;
    var r = card.getBoundingClientRect(), x = (px - r.left) / r.width - 0.5, y = (py - r.top) / r.height - 0.5;
    x = Math.max(-0.5, Math.min(0.5, x)); y = Math.max(-0.5, Math.min(0.5, y));
    card.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
    card.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
    card.style.setProperty("--lx", Math.round((x + 0.5) * 100) + "%");
    card.style.setProperty("--ly", Math.round((y + 0.5) * 100) + "%");
  }
  function rest(c) { if (!c) return; c.classList.remove("on"); c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); }
  document.addEventListener("pointermove", function (e) {
    if (calm()) return;
    var c = e.target.closest ? e.target.closest(".lift") : null;
    if (c !== card) { rest(card); card = c; if (c) c.classList.add("on"); }
    if (!card) return;
    px = e.clientX; py = e.clientY;
    if (!wait) wait = requestAnimationFrame(lean);
  }, { passive: true });
  /* A finger that lets go, or starts to scroll: the card lies flat again. */
  ["pointerup", "pointercancel"].forEach(function (n) { document.addEventListener(n, function (e) { if (e.pointerType !== "mouse") { rest(card); card = null; } }, { passive: true }); });
  document.addEventListener("pointerleave", function () { rest(card); card = null; });

  /* 2. Depth: a photo inside its frame moves a little slower than the page, like cloth behind glass.
     At most 14 pixels, and the photo is a bit bigger than its frame, so no edge ever shows. */
  var deep = [], busy = 0;
  function depth() {
    busy = 0; var h = window.innerHeight;
    deep.forEach(function (d) {
      var r = d.getBoundingClientRect(); if (r.bottom < -50 || r.top > h + 50) return;
      var y = ((r.top + r.height / 2) - h / 2) / h; y = Math.max(-1, Math.min(1, y));
      d.firstElementChild.style.transform = "translate3d(0," + (y * -14).toFixed(1) + "px,0) scale(1.1)";
    });
  }
  window.addEventListener("scroll", function () { if (!calm() && deep.length && !busy) busy = requestAnimationFrame(depth); }, { passive: true });

  /* 3. Sections below the screen rise softly into place when you scroll to them.
     Only what you cannot see yet; what is on the screen is never hidden. */
  var seen = window.IntersectionObserver ? new IntersectionObserver(function (l) {
    l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); count(); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;

  /* After each new screen: find the photos with depth and the sections to rise. */
  /* hilo-46 4. Photos that are still loading: an ecru shimmer, then the photo fades in. With "reduce motion" the photo just appears. */
  function shimmer() {
    main.querySelectorAll("img").forEach(function (i) {
      if (i.complete && i.naturalWidth) return;
      var p = i.parentNode; if (!p || !p.classList || p.classList.contains("shim")) return;
      if (p.classList.contains("pc")) p = p.parentNode;
      p.classList.add("shim"); i.classList.add("wait");
      function done() { p.classList.remove("shim"); i.classList.remove("wait"); if (!calm()) i.classList.add("shown"); }
      i.addEventListener("load", done, { once: true }); i.addEventListener("error", done, { once: true });
    });
  }

  /* hilo-46 5. The result: each percentage counts up from 0 in about 0.35 s. Screen readers get the real number at once. */
  function count() {
    if (calm()) return;
    main.querySelectorAll(".woven .mix .p, .woven .kinds > span:not(.chip):nth-child(3n)").forEach(function (el) {
      var m = /^(\d{1,3})%$/.exec(el.textContent.trim()); if (!m || el.dataset.counted || el.closest(".rise:not(.in)")) return;
      var end = +m[1], t0 = 0; el.dataset.counted = "1"; if (!end) return;
      el.setAttribute("aria-label", end + "%");
      function step(t) { if (el.dataset.counted === "done") return; if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 350); k = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * k) + "%"; if (k < 1 && !calm()) requestAnimationFrame(step); else { el.textContent = end + "%"; el.removeAttribute("aria-label"); } }
      el.textContent = "0%"; requestAnimationFrame(step);
      /* If the browser pauses frames (a hidden tab), the real number is there anyway. */
      setTimeout(function () { el.dataset.counted = "done"; el.textContent = end + "%"; el.removeAttribute("aria-label"); }, 420);
    });
  }

  /* hilo-46 6. Accordions open and close by height. Browsers that can do this in CSS (hilo.css) do it there;
     the others (such as Safari) get this small fallback. */
  var cssSize = !!(window.CSS && CSS.supports && CSS.supports("interpolate-size", "allow-keywords"));
  document.addEventListener("click", function (e) {
    if (cssSize || calm() || e.defaultPrevented) return;
    var s = e.target.closest ? e.target.closest("summary") : null, d = s && s.parentNode;
    if (!d || d.tagName !== "DETAILS" || !d.animate || d.dataset.moving) return;
    e.preventDefault();
    var from = d.offsetHeight, closing = d.open, to;
    if (closing) { var cs = getComputedStyle(d); to = s.offsetHeight + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0); }
    else { d.open = true; to = d.offsetHeight; }
    d.dataset.moving = "1"; d.style.overflow = "hidden";
    var a = d.animate({ height: [from + "px", to + "px"] }, { duration: 300, easing: "cubic-bezier(.2,.7,.2,1)" });
    a.onfinish = a.oncancel = function () { if (closing) d.open = false; d.style.overflow = ""; delete d.dataset.moving; };
  });

  function setup() {
    shimmer();
    deep = Array.prototype.slice.call(main.querySelectorAll("[data-depth]"));
    if (calm()) { deep.forEach(function (d) { d.firstElementChild.style.transform = ""; }); return; }
    depth();
    if (!seen) return;
    var h = window.innerHeight;
    main.querySelectorAll(".section,.cards,.pic,.woven,.meaning").forEach(function (s) {
      if (s.getBoundingClientRect().top > h) { s.classList.add("rise"); seen.observe(s); }
    });
    count();
  }
  if (window.MutationObserver) new MutationObserver(function () { requestAnimationFrame(setup); }).observe(main, { childList: true });
  setup();
  /* The person turns "reduce motion" on while Cotla is open: everything stands still and shows at once. */
  function change() { if (calm()) main.querySelectorAll(".rise").forEach(function (s) { s.classList.add("in"); }); setup(); }
  if (ask.addEventListener) ask.addEventListener("change", change); else if (ask.addListener) ask.addListener(change);
})();
