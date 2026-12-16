/* Hilo opening (hilo-20). The navy sheep intro by Video (hilo-sheep.js), shown when the app opens.
   Rules (from the founder and Manager):
   - hilo-33 (founder, via Manager): the intro (sheep D: 5.6 s plus a 0.4 s fade) plays on every full page load,
     also after a reload or the browser's refresh button. Then Home starts fresh (hilo.js).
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
  var es = ({ es: window.HILO_ES, fr: window.HILO_FR }[lang] || {}).ui || {};
  function T(s) { return es[s] || s; }

  var app = document.querySelector(".app");
  var box = document.createElement("div");
  box.id = "intro";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", T("Welcome to Hilo"));
  box.innerHTML = '<div class="intro-art"></div><button type="button" class="intro-skip">' + T("Skip") + "</button>";
  document.body.appendChild(box);
  if (app) { app.setAttribute("inert", ""); app.setAttribute("aria-hidden", "true"); }
  var skip = box.querySelector(".intro-skip"), gone = false, player = null;
  try { skip.focus({ preventScroll: true }); } catch (e) { skip.focus(); }

  function end() {
    if (gone) return;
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
  document.addEventListener("keydown", key);
  try {
    var art = box.querySelector(".intro-art");
    player = window.HiloSheep.intro(art, { onDone: end, autoplay: false });
    /* The design is a tall phone screen. On a wide screen (tablet sideways, computer) show all of it,
       so the HILO word is not cut off. */
    var svg = art.querySelector && art.querySelector("svg");
    if (svg && window.innerWidth > window.innerHeight * 0.75) svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    player.play();
  }
  catch (e) { end(); }
  /* Safety: never keep the app hidden longer than 6.5 seconds, whatever happens.
     hilo-33 (Manager, Tester): sheep D ends its fade at about 6.02 s, so 6.5 s lets it finish. */
  setTimeout(end, 6500);
})();
