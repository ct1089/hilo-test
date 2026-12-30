/* The sheep helper (hilo-34): bottom right, above the tab bar. Tap her: "Ask the sheep".
   - Answers: the fixed list in sheep-faq.js. No AI, no internet; no match: the last entry.
   - "Hide the sheep" hides her; Learn brings her back. A real button; Escape closes.
   - "Reduce motion": she never moves. Not in a frame unless ?sheep=1. */
(function () {
  "use strict";
  if (typeof document === "undefined" || !document.body || !window.HiloSheep || !window.HILO_GUIDE_STORE || !window.HILO_FAQ) return;
  var ask = /[?&]sheep=1(&|$)/.test(location.search), framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed && !ask) return;
  var S = window.HILO_GUIDE_STORE, FAQ = window.HILO_FAQ, FALL = FAQ[FAQ.length - 1];
  var CHIPS = ["use-scan", "use-privacy", "label-percent", "fibre-types", "fibre-polyester-plastic"];
  var SCREEN = { home: "Home", scan: "Scan a label", type: "Type it in", compare: "Compare", fabrics: "Fabrics", shops: "Shops", learn: "Learn", pro: "Hilo Pro", saved: "Liked", history: "History", howshare: "How we work this out" };

  function es() { return document.documentElement.lang; }
  function T(s) { var u = { es: window.HILO_ES, fr: window.HILO_FR }[es()]; return u && u.ui[s] || s; }
  function L(o) { return o[es()] || o.en; }
  function calm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* No capitals or accents: "¿Qué?" matches "que". */
  function plain(s) {
    s = String(s).toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return " " + s.replace(/[^a-z0-9%]+/g, " ").trim() + " ";
  }
  var SMALL = " a an the is it i my me do does can to of in on and or what how why for with el la los las de del un una es mi me que como por para con y o se lo ";

  /* Best answer: whole keywords count most. */
  function answer(q) {
    var p = plain(q);
    if (!p.trim()) return null;
    var best = null, top = 0;
    FAQ.forEach(function (e) {
      if (e === FALL) return;
      var n = 0;
      e.k.en.concat(e.k.es, e.k.fr || []).forEach(function (k) { var w = plain(k); if (w.trim() && p.indexOf(w) > -1) n += 3 + w.length / 4; });
      plain(e.q.en + " " + e.q.es + " " + (e.q.fr || "")).split(" ").forEach(function (w) { if (w.length > 2 && SMALL.indexOf(" " + w + " ") < 0 && p.indexOf(" " + w + " ") > -1) n += w.length > 4 ? 2 : 1; });
      (e.matchOnly || []).forEach(function (k) { if (p.indexOf(plain(k).replace("y ", "")) > -1) n += 99; });
      if (n > top) { top = n; best = e; }
    });
    /* hilo-36: "what is <fibre>", unless a fixed answer fits better; hilo-37: match-only wins */
    var f = fibreIn(p);
    if (f && top < 99 && ((/^ (what (is|are|s)|whats|que (es|son)|qu est ce que|c est quoi) /.test(p) || p === f[1]) && !(best && best.link === "fibre:" + f[0].id && /^What is/.test(best.q.en)) || top < 2)) return fibreAnswer(f[0]);
    return top >= 2 ? best : FALL;
  }
  /* All fibre names, longest first */
  var NAMES;
  function fibreIn(p) {
    var C = window.VEZELWIJS_CONTENT, X = window.HILO_ES && window.HILO_ES.facts || {}, Y = window.HILO_FR && window.HILO_FR.facts || {};
    if (!C) return null;
    if (!NAMES) {
      NAMES = [];
      C.fabrics.forEach(function (b) { [b.names.en, b.names.es, (X[b.id] || {}).name, (Y[b.id] || {}).name].concat(b.labelNames).forEach(function (n) { n = n && plain(n.replace(/ \(.*/, "")); if (n && n.length > 4 && SMALL.indexOf(n) < 0) NAMES.push([b, n]); }); });
      NAMES.sort(function (a, b) { return b[1].length - a[1].length; });
    }
    for (var i = 0; i < NAMES.length; i++) if (p.indexOf(NAMES[i][1]) > -1) return NAMES[i];
    return null;
  }
  function fibreAnswer(b) {
    var x = window.HILO_ES.facts[b.id] || {}, y = (window.HILO_FR || { facts: {} }).facts[b.id] || {};
    return { id: "fibre-what-" + b.id, q: { en: b.names.en, es: x.name || b.names.es, fr: y.name }, a: { en: b.what.en, es: x.what || b.what.es, fr: y.what }, link: "fibre:" + b.id, pose: "point" };
  }

  var btn, sheep, panel, open = false, last = null, timer = 0;

  function build() {
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "sheep-help";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "sheep-ask");
    btn.innerHTML = '<span class="shf" aria-hidden="true"></span>';
    btn.setAttribute("aria-label", T("Ask the sheep"));
    document.body.appendChild(btn);
    sheep = window.HiloSheep.mount(btn.firstChild, { label: "", autoplay: false });
    panel = document.createElement("section");
    panel.id = "sheep-ask";
    panel.hidden = true;
    document.body.appendChild(panel);
    btn.addEventListener("click", function () { toggle(!open); });
    panel.addEventListener("click", click);
    panel.addEventListener("submit", function (e) { e.preventDefault(); var i = panel.querySelector("input"); say(answer(i.value)); });
    document.addEventListener("keydown", function (e) { if ((e.key === "Escape" || e.key === "Esc") && open) { toggle(false); btn.focus(); } });
  }

  /* A short move, then still. */
  function pose(n) {
    try { sheep.pose(n); } catch (e) { return; }
    var t0 = Date.now();
    cancelAnimationFrame(timer);
    if (calm()) return; /* pose() drew it */
    (function run() { sheep.render(performance.now() / 1000); if (Date.now() - t0 < 1400) timer = requestAnimationFrame(run); })();
  }

  function draw() {
    panel.setAttribute("aria-label", T("Ask the sheep"));
    panel.innerHTML = '<div class="sah"><h2>' + T("Ask the sheep") + '</h2><button type="button" class="sax" data-sheep="close">' + T("Close") + "</button></div>" +
      '<form class="saf" role="search"><label for="sheep-q" class="vh">' + T("Your question") + '</label><input id="sheep-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + esc(T("Type a question")) + '"><button type="submit" class="btn">' + T("Ask") + "</button></form>" +
      '<div class="sac">' + CHIPS.map(function (id) { var e = byId(id); return e ? '<button type="button" data-sheep="' + id + '">' + esc(L(e.q)) + "</button>" : ""; }).join("") + "</div>" +
      '<div class="saa" aria-live="polite"></div>' +
      '<p class="small san">' + T("Fixed answers, saved in the app. Nothing you type is sent.") + ' <button type="button" class="textlink" data-sheep="hide">' + T("Hide the sheep") + "</button></p>";
    if (last) say(last, true);
  }

  function byId(id) { return FAQ.filter(function (e) { return e.id === id; })[0]; }

  function say(e, quiet) {
    if (!e) return;
    last = e;
    var go = "", l = e.link || "";
    if (/^fibre:/.test(l)) go = '<button type="button" class="textlink" data-fabric="' + esc(l.slice(6)) + '">' + T("Read about this fibre") + "</button>";
    else if (SCREEN[l]) go = '<button type="button" class="textlink" data-go="' + l + '">' + T("Go to: {0}").replace("{0}", T(SCREEN[l])) + "</button>";
    panel.querySelector(".saa").innerHTML = '<p class="saq">' + esc(e === FALL ? "" : L(e.q)) + "</p><p>" + esc(L(e.a)) + "</p>" + (go ? "<p>" + go + "</p>" : "");
    // the answer starts at the top of the panel
    var box = panel.querySelector(".saa");
    if (!quiet && box) panel.scrollTop = Math.max(0, box.offsetTop - 8);
    if (!quiet) pose(e.pose);
  }

  function click(ev) {
    var b = ev.target.closest("button");
    if (!b) return;
    var d = b.getAttribute("data-sheep");
    if (d === "close") { toggle(false); return btn.focus(); }
    if (d === "hide") {
      var o = S.read(); o.off = true; S.write(o);
      toggle(false);
      var main = document.getElementById("main");
      if (main) try { main.focus({ preventScroll: true }); } catch (x) {}
      return show();
    }
    if (d) return say(byId(d));
    if (b.hasAttribute("data-go") || b.hasAttribute("data-fabric")) toggle(false);
  }

  function toggle(on) {
    open = !!on;
    btn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("asking", open);
    if (open) { draw(); panel.hidden = false; pose("wave"); var i = panel.querySelector("input"); if (i) try { i.focus({ preventScroll: true }); } catch (x) {} }
    else { panel.hidden = true; pose("idle"); }
  }

  /* Hidden when off, in the guide and the opening. */
  function show() {
    var off = S.read().off, busy = document.body.classList.contains("guiding") || !!document.getElementById("intro");
    var was = btn.hidden;
    btn.hidden = off || busy;
    if (was && !btn.hidden) { btn.style.visibility = "hidden"; btn.classList.add("now"); clearTimeout(tuckWait); tuckWait = setTimeout(settle, 250); }
    document.body.classList.toggle("helping", !off);
    if ((off || busy) && open) toggle(false);
    if (busy && !off) setTimeout(show, 600);
  }

  /* She never covers a button or words. hilo-46: busy corner: a free spot higher up, else peek (44px), else the edge. */
  var tuckWait = 0, at = { x: 0, y: 0 }, HOT = "button,a,input,select,textarea,summary,label,[data-go],[data-fabric],[data-act],[tabindex]:not([tabindex='-1']),nav.tabs,.finder>b,.tag";
  function place(x, y) { at.x = x; at.y = y; btn.style.setProperty("--tx", x + "px"); btn.style.setProperty("--sy", y + "px"); btn.classList.toggle("tuck", x > 0); btn.classList.toggle("moved", y !== 0); }
  function under(dx, dy) {
    if (btn.hidden || open) return false;
    if (document.getElementById("intro")) return null; // opening
    var r = home(), hit = false, vw = r.vw;
    var x0 = r.left + (dx || 0), y0 = r.top + (dy || 0), w = Math.min(r.width, vw - x0), h = r.height;
    if (w < 8 || y0 < 8) return true;
    var pts = [[.5, .5], [.15, .2], [.85, .2], [.15, .85], [.85, .85], [.5, 0], [.5, 1], [0, .5], [1, .5], [.02, .02], [.98, .02], [.02, .98], [.98, .98]]; // hilo-45: edges, corners
    var vis = btn.style.visibility;
    btn.style.visibility = "hidden";
    for (var i = 0; i < pts.length && !hit; i++) {
      var el = document.elementFromPoint(x0 + w * pts[i][0], y0 + h * pts[i][1]);
      /* mid page change: look again soon; empty page with a screen shown: free */
      if (el === document.documentElement) { var mn = document.getElementById("main"); if (!mn || !mn.firstElementChild) { btn.style.visibility = vis; return null; } continue; }
      var c = el && el.closest && !el.closest("#sheep-help") && el.closest(HOT + ",p,h1,h2,h3,h4,li,figcaption,dt,dd,th,td,blockquote,.small,span,b");
      /* hilo-46: words count only where the words are; buttons, links and fields everywhere */
      if (c && !c.closest(HOT) && document.createRange) hit = words(c, x0, y0, w, h);
      else hit = !!c;
    }
    btn.style.visibility = vis;
    return hit;
  }
  /* Her home box, from her CSS place, not mid-slide. */
  function home() {
    var cs = getComputedStyle(btn), de = document.documentElement, vw = de.clientWidth || innerWidth, vh = de.clientHeight || innerHeight;
    var w = btn.offsetWidth, h = btn.offsetHeight, rt = parseFloat(cs.right), bt = parseFloat(cs.bottom), q;
    if (isNaN(rt + bt)) { q = btn.getBoundingClientRect(); return { left: q.left - at.x, top: q.top - at.y, width: q.width, height: q.height, vw: vw }; }
    return { left: vw - rt - w, top: vh - bt - h, width: w, height: h, vw: vw };
  }
  function words(c, x, y, w, h) {
    var g = document.createRange(), rs, i, q;
    g.selectNodeContents(c); rs = g.getClientRects();
    for (i = 0; i < rs.length; i++) { q = rs[i]; if (q.width && q.left < x + w + 4 && q.right > x - 4 && q.top < y + h + 4 && q.bottom > y - 4) return true; }
    return false;
  }
  /* [shift right, shift down] */
  function spots() {
    var r = home(), edge = r.vw - r.left - r.width, peek = Math.max(0, Math.round(r.width + edge - 44)), list = [[0, 0]], y;
    /* up to under the top bar */
    var top = document.querySelector("header"), up = Math.max(240, Math.round(r.top - (top ? top.getBoundingClientRect().bottom : 0) - 8));
    for (y = 16; y <= up; y += 16) list.push([0, -y]);
    list.push([peek, 0]);
    for (y = 16; y <= up; y += 16) list.push([peek, -y]);
    return list;
  }
  function settle() {
    at.s = 0;
    if (!document.elementFromPoint || !btn.getBoundingClientRect) return;
    var s = spots(), u, i, pick = null;
    for (i = 0; i < s.length; i++) { u = under(s[i][0], s[i][1]); if (u === null) { clearTimeout(tuckWait); tuckWait = setTimeout(settle, 250); return; } if (!u) { pick = s[i]; break; } }
    if (pick) place(pick[0], pick[1]); else place(48, 0);
    if (btn.classList.contains("now")) { btn.style.visibility = ""; setTimeout(function () { btn.classList.remove("now"); }, 60); }
  }
  if (window.addEventListener) window.addEventListener("scroll", function () {
    if (btn.hidden || open) return;
    place(48, at.y); at.s = 1;
    clearTimeout(tuckWait); tuckWait = setTimeout(settle, 700);
  }, { passive: true });
  if (window.addEventListener) window.addEventListener("resize", function () { clearTimeout(tuckWait); tuckWait = setTimeout(settle, 300); });

  build();
  pose("idle");
  var before = window.HILO_AFTER;
  window.HILO_AFTER = function (v) {
    if (before) before(v);
    if (open) draw();
    btn.setAttribute("aria-label", T("Ask the sheep")); // new language
    show();
    clearTimeout(tuckWait); tuckWait = setTimeout(settle, 450);
  };
  tuckWait = setTimeout(settle, 600);
  /* hilo-46: the page can change under her: look again */
  if (window.setInterval) window.setInterval(function () { if (at.x !== 48 ? under(at.x, at.y) === true : !at.s && under(0, 0) === false) settle(); }, 1500);
  if (window.addEventListener) window.addEventListener("load", function () { clearTimeout(tuckWait); tuckWait = setTimeout(settle, 300); });
  window.HILO_HELPER = { answer: answer, show: show, open: function () { toggle(true); }, close: function () { toggle(false); } };
  show();
})();
