/* The sheep helper (hilo-34) above the tabs: "Ask the sheep". Fixed answers (sheep-faq.js), no AI, no internet.
   "Hide the sheep" hides her; Learn brings her back. Reduce motion: still. Framed only with ?sheep=1. */
(function () {
  "use strict";
  if (typeof document === "undefined" || !document.body || !window.HiloSheep || !window.HILO_GUIDE_STORE || !window.HILO_FAQ) return;
  var D = document;
  var ask = /[?&]sheep=1(&|$)/.test(location.search), framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed && !ask) return;
  var S = window.HILO_GUIDE_STORE, FAQ = window.HILO_FAQ, FALL = FAQ[FAQ.length - 1];
  var CHIPS = ["use-scan", "use-privacy", "label-percent", "fibre-types", "fibre-polyester-plastic"];
  var SCREEN = { home: "Home", scan: "Scan a label", type: "Type it in", compare: "Compare", fabrics: "Fabrics", shops: "Shops", learn: "Learn", pro: "Cotla Pro", saved: "Liked", history: "History", howshare: "How we work this out" };
  function es() { return D.documentElement.lang; }
  function T(s) { var u = { es: window.HILO_ES, fr: window.HILO_FR }[es()]; return u && u.ui[s] || s; }
  function L(o) { return o[es()] || o.en; }
  function calm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plain(s) {
    s = String(s).toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return " " + s.replace(/[^a-z0-9%]+/g, " ").trim() + " ";
  }
  var SMALL = " a an the is it i my me do does can to of in on and or what how why for with el la los las de del un una es mi me que como por para con y o se lo ";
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
    /* hilo-36: "what is <fibre>" unless a fixed answer fits; 37: match-only wins */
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
    btn = D.createElement("button");
    btn.type = "button"; btn.id = "sheep-help";
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "sheep-ask");
    btn.innerHTML = '<span class="shf" aria-hidden="true"></span>';
    btn.setAttribute("aria-label", T("Ask the sheep"));
    D.body.appendChild(btn);
    sheep = window.HiloSheep.mount(btn.firstChild, { label: "", autoplay: false });
    panel = D.createElement("section");
    panel.id = "sheep-ask"; panel.hidden = true;
    D.body.appendChild(panel);
    on(btn, "click", function () { toggle(!open); });
    on(panel, "click", click);
    on(panel, "submit", function (e) { e.preventDefault(); var i = panel.querySelector("input"); say(answer(i.value)); });
    on(D, "keydown", function (e) { if ((e.key === "Escape" || e.key === "Esc") && open) { toggle(false); btn.focus(); } });
  }
  /* A short move, then still. */
  function pose(n) {
    try { sheep.pose(n); } catch (e) { return; }
    var t0 = Date.now();
    cancelAnimationFrame(timer);
    if (calm()) return;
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
    else if (SCREEN[l]) go = '<button type="button" class="textlink" data-go="' + l + '">' + T("Go to: {0}").replace("{0}", l == "home" ? L({ en: "Home", es: "Inicio", fr: "Accueil" }) : T(SCREEN[l])) + "</button>";
    var box = panel.querySelector(".saa");
    box.innerHTML = '<p class="saq">' + esc(e === FALL ? "" : L(e.q)) + "</p><p>" + esc(L(e.a)) + "</p>" + (go ? "<p>" + go + "</p>" : "");
    if (!quiet) { panel.scrollTop = Math.max(0, box.offsetTop - 8); pose(e.pose); }
  }
  function click(ev) {
    var b = ev.target.closest("button");
    if (!b) return;
    var d = b.getAttribute("data-sheep");
    if (d === "close") { toggle(false); return btn.focus(); }
    if (d === "hide") {
      var o = S.read(); o.off = true; S.write(o);
      toggle(false);
      var main = D.getElementById("main");
      if (main) try { main.focus({ preventScroll: true }); } catch (x) {}
      return show();
    }
    if (d) return say(byId(d));
    if (b.hasAttribute("data-go") || b.hasAttribute("data-fabric")) toggle(false);
  }
  function toggle(on) {
    open = !!on;
    btn.setAttribute("aria-expanded", String(open));
    D.body.classList.toggle("asking", open);
    if (open) { draw(); panel.hidden = false; pose("wave"); var i = panel.querySelector("input"); if (i) try { i.focus({ preventScroll: true }); } catch (x) {} }
    else { panel.hidden = true; pose("idle"); }
  }
  /* hidden when off, in the guide and the opening */
  function show() {
    var off = S.read().off, busy = D.body.classList.contains("guiding") || !!D.getElementById("intro"), was = btn.hidden;
    btn.hidden = off || busy;
    if (was && !btn.hidden) { wait(); later(250); }
    D.body.classList.toggle("helping", !off);
    if ((off || busy) && open) toggle(false);
    if (busy && !off) setTimeout(show, 600);
  }
  /* Never over a button or words (hilo-77: each line counts); on a new screen hidden till a spot is free. */
  var tuckWait = 0, at = { x: 0, y: 0 }, view = "", EDGE = 12, HOT = "button,a,input,select,textarea,summary,label,[data-go],[data-fabric],[data-act],[tabindex]:not([tabindex='-1']),nav.tabs,.finder>b,.tag";
  var CT = window.clearTimeout ? clearTimeout : Date;
  function place(x, y) { at.x = x; at.y = y; btn.style.setProperty("--tx", x + "px"); btn.style.setProperty("--sy", y + "px"); btn.classList.toggle("tuck", x > 0); btn.classList.toggle("moved", y !== 0); }
  function wait() { btn.style.visibility = "hidden"; btn.classList.add("now"); }
  function reveal() { btn.classList.remove("away"); btn.style.visibility = ""; } // "now" stays: no slides
  /* Her home box */
  function home() {
    var cs = getComputedStyle(btn), de = D.documentElement, vw = de.clientWidth, vh = de.clientHeight, w = btn.offsetWidth, h = btn.offsetHeight;
    return { left: vw - parseFloat(cs.right) - w, top: vh - parseFloat(cs.bottom) - h, width: w, height: h, vw: vw, vh: vh };
  }
  /* buttons whole, words by line; a part still rising (motion.js) also where it ends */
  var le, lf;
  function fin(q, n) {
    var e = n.closest(".rise");
    if (e !== le) { le = e; lf = e ? new DOMMatrix(getComputedStyle(e).transform).f : 0; }
    return lf > 0 ? { left: q.left, right: q.right, top: q.top - lf, bottom: q.bottom } : q;
  }
  function boxes(r) {
    var x0 = r.left - 8, out = [], g = D.createRange(), t, rs, i;
    le = 0;
    var tw = D.createTreeWalker(D.querySelector(".app") || D.body, 5, { acceptNode: function (n) {
      if (n.nodeType === 3) return /\S/.test(n.nodeValue) ? 1 : 3;
      if (n.id === "sheep-help" || n.id === "sheep-ask") return 2;
      var q = n.getBoundingClientRect();
      if (!q.width && !q.height) return 3;
      if (q.right < x0 || q.bottom < 0 || q.top > r.vh) return 2;
      if (n.matches(HOT)) { out.push(fin(q, n)); return 2; }
      return 3;
    } });
    while ((t = tw.nextNode())) { g.selectNodeContents(t); rs = g.getClientRects(); for (i = 0; i < rs.length; i++) if (rs[i].width && rs[i].right > x0) out.push(fin(rs[i], t.parentElement)); }
    return out;
  }
  /* true: something under her (4px air); false: free; null: page still changing */
  function under(dx, dy, B) {
    var mn = D.getElementById("main");
    if (btn.hidden || open) return false;
    if (D.getElementById("intro") || mn && !mn.firstElementChild) return null;
    var r = home(), R = r.width / 2, cx = r.left + (dx || 0) + R, cy = r.top + (dy || 0) + r.height / 2, i, q, nx, ny;
    if (cy - R < 8) return true;
    B = B || boxes(r);
    for (i = 0; i < B.length; i++) { q = B[i]; nx = Math.max(q.left, Math.min(cx, q.right)) - cx; ny = Math.max(q.top, Math.min(cy, q.bottom)) - cy; if (nx * nx + ny * ny < (R + 4) * (R + 4)) return true; }
    return false;
  }
  /* [right, down] */
  function spots() {
    var r = home(), edge = r.vw - r.left - r.width, list = [], hd = D.querySelector("header"), up = Math.max(240, Math.round(r.top - (hd ? hd.getBoundingClientRect().bottom : 0) - 8));
    [0, Math.round(r.width + edge - 44), Math.round(r.width + edge - EDGE)].forEach(function (x) { for (var y = 0; y <= up; y += 16) list.push([x, -y]); });
    return list;
  }
  function later(ms) { CT(tuckWait); tuckWait = setTimeout(settle, ms); }
  function settle() {
    if (!D.createTreeWalker || btn.hidden || open) return at.s = 0;
    var y = window.scrollY;
    if (y !== at.sy) { at.sy = y; at.t = Date.now(); if (!at.s) wait(); at.s = 1; }
    if (Date.now() - at.t < 290) return later(300);
    at.s = 0;
    if (under(0, 0, []) == null) return later(150);
    var B = boxes(home()), s = spots(), i, pick = null, seen = btn.style.visibility !== "hidden", free = seen && under(at.x, at.y, B) === false;
    for (i = 0; i < s.length && !pick; i++) if (!under(s[i][0], s[i][1], B)) pick = s[i];
    if (free && (!pick || pick[0] === at.x && pick[1] === at.y)) return;
    wait(); // jump, no slide
    if (pick) { place(pick[0], pick[1]); reveal(); } else btn.classList.add("away");
  }
  function on(o, n, f, c) { if (o && o.addEventListener) o.addEventListener(n, f, c); }
  /* hilo-78: hidden while the page moves, placed after 300 ms still */
  on(window, "scroll", function () { at.sy = -1; settle(); }, { passive: true });
  on(window, "resize", function () { later(150); });
  build();
  pose("idle");
  var before = window.HILO_AFTER;
  window.HILO_AFTER = function (v) {
    if (before) before(v);
    if (open) draw();
    btn.setAttribute("aria-label", T("Ask the sheep"));
    if (view !== (view = v + es()) && !btn.hidden && !open) { wait(); place(0, 0); }
    show(); later(30);
  };
  later(600);
  /* again: every second, on a change, a slide, a photo or font */
  var again = function () { if (!at.s) later(60); }, MO = window.MutationObserver;
  if (window.setInterval) setInterval(function () { if (!at.s) settle(); }, 1000);
  if (MO) setTimeout(function () { var mn = D.getElementById("main"); if (mn) new MO(again).observe(mn, { childList: true, subtree: true, attributes: true, attributeFilter: ["open", "hidden", "class"] }); }, 0);
  on(D, "transitionend", function (e) { if (!btn.contains(e.target)) again(); }, true);
  on(D, "load", function (e) { if (e.target && e.target.tagName === "IMG") again(); }, true);
  on(D.fonts, "loadingdone", again);
  on(window, "load", again);
  window.HILO_HELPER = { answer: answer, show: show, open: function () { toggle(true); }, close: function () { toggle(false); } };
  show();
})();
