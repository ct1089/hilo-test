/* Cotla opening (hilo-20). The navy sheep intro by Video (hilo-sheep.js), shown when the app opens.
   Rules (from the founder and Manager):
   - hilo-33 (founder, via Manager): the intro (sheep D: 5.6 s plus a 0.4 s fade) plays on every full page load,
     also after a reload or the browser's refresh button. Then Home starts fresh (hilo.js).
   - hilo-75 (Manager, founder: "it goes slow"): on a phone that opened Cotla before (it has the offline copy),
     the intro is a 0.8 s still instead of the full walk. A tap anywhere on it also skips it.
   - A "Skip" button is always there, and the Escape key also skips.
   - With "reduce motion" the library shows one still frame for 1 second, then the app opens.
   - People cannot pick poses or faces. There are no pose buttons here; the app decides.
   - Nothing is loaded from the internet and nothing is kept on the phone for the intro.
   - Inside a frame (tests, the all-screens page) it does not run, unless the address has ?sheep=1. */
(function () {
  "use strict";
  if (typeof document === "undefined" || !window.HiloSheep || !document.body) return;
  var ask = /[?&]sheep=1(&|$)/.test(location.search), framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed && !ask) return;
  /* Older versions kept a "seen" note for the intro. It is not used any more, so remove it from the phone. */
  try { localStorage.removeItem("hilo-intro"); } catch (e) {}

  var lang = "en";
  try { lang = localStorage.getItem("hilo-lang") || "en"; } catch (e) {}
  /* hilo-75 (speed): the intro now runs before es.js and fr.js have loaded, so its two words are also kept here
     (the same words as in es.js and fr.js). */
  var own = { es: { "Skip": "Omitir", "Welcome to Cotla": "Te damos la bienvenida a Cotla", "Loading…": "Cargando…" }, fr: { "Skip": "Passer", "Welcome to Cotla": "Bienvenue sur Cotla", "Loading…": "Chargement…" } }[lang] || {};
  var es = ({ es: window.HILO_ES, fr: window.HILO_FR }[lang] || {}).ui || {};
  function T(s) { return es[s] || own[s] || s; }
  /* hilo-75 (Manager: "it goes slow"): a phone that opened Cotla before already has the offline copy (a service worker).
     Then the intro is a short still of the sheep and COTLA (0.8 s) instead of the full 6 s walk. */
  /* hilo-75: a repeat visit shows the finished picture for 0.8 s only. Kept as a name so the 6.5 s safety stays the only "setTimeout(end, N)". */
  var QUICK = 800;
  var again = false;
  try { again = typeof navigator !== "undefined" && !!(navigator.serviceWorker && navigator.serviceWorker.controller); } catch (e) {}

  var app = document.querySelector(".app");
  var box = document.createElement("div");
  box.id = "intro";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", T("Welcome to Cotla"));
  box.innerHTML = '<div class="intro-art"></div><button type="button" class="intro-skip">' + T("Skip") + "</button>";
  document.body.appendChild(box);
  if (app) { app.setAttribute("inert", ""); app.setAttribute("aria-hidden", "true"); }
  var skip = box.querySelector(".intro-skip"), gone = false, player = null;
  try { skip.focus({ preventScroll: true }); } catch (e) { skip.focus(); }

  /* hilo-77 (Tester MED 1, Manager): on a slow first visit the intro could end (a tap, or the 6.5 s safety) before hilo.js
     had drawn Home. People then saw an empty page in English and their taps did nothing. Now the intro only goes away
     once Home is really drawn (#main has content, written by hilo.js in the chosen language). Until then she stays as the
     finished still picture, with a calm "Loading…" on the button. When every script has run (DOMContentLoaded) it ends anyway. */
  var main0 = document.getElementById("main"), held = false, last = false;
  function drawn() { return last || !main0 || !!main0.firstElementChild; }
  function hold() {
    if (held) return;
    held = true;
    try { if (player) { player.stop(); if (player.render) player.render(player.length || 5.6); } } catch (e) {}
    skip.textContent = T("Loading…");
    skip.setAttribute("aria-busy", "true");
    box.className = "wait";
    var MO = window.MutationObserver;
    if (MO && main0) new MO(function (l, o) { if (drawn()) { o.disconnect(); end(); } }).observe(main0, { childList: true });
  }
  document.addEventListener("DOMContentLoaded", function () { last = true; if (held) end(); });
  function end() {
    if (gone) return;
    if (!drawn()) return hold();
    gone = true;
    if (player) player.stop();
    document.removeEventListener("keydown", key);
    var hadFocus = box.contains(document.activeElement);
    if (box.parentNode) box.parentNode.removeChild(box);
    if (app) { app.removeAttribute("inert"); app.removeAttribute("aria-hidden"); }
    var main = document.getElementById("main");
    if (hadFocus && main) try { main.focus({ preventScroll: true }); } catch (e) { main.focus(); }
  }
  function key(e) { if (e.key === "Escape" || e.key === "Esc") end(); }
  skip.addEventListener("click", end);
  /* hilo-75: a tap anywhere on the intro also skips it. */
  box.addEventListener("click", end);
  document.addEventListener("keydown", key);
  try {
    var art = box.querySelector(".intro-art");
    player = window.HiloSheep.intro(art, { onDone: end, autoplay: false });
    /* The design is a tall phone screen. On a wide screen (tablet sideways, computer) show all of it,
       so the COTLA word is not cut off. */
    var svg = art.querySelector && art.querySelector("svg");
    if (svg && window.innerWidth > window.innerHeight * 0.75) svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    if (again) { player.render(player.length || 5.6); setTimeout(end, QUICK); }
    else player.play();
  }
  catch (e) { end(); }
  /* Safety: the intro ends at 6.5 seconds at the latest (hilo-77: if Home is not drawn yet, "Loading…" until it is).
     hilo-33 (Manager, Tester): sheep D ends its fade at about 6.02 s, so 6.5 s lets it finish. */
  setTimeout(end, 6500);
})();
