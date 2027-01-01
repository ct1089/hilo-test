/* Cotla sheep animations: opening animation + walking guide.
   Plain JavaScript, no libraries, works offline. Draft: the mascot is not final until the founder approves.
   HiloSheep.intro(el, {onDone})            full-screen opening animation (5.6 s), style D (approved)
   HiloSheep.mount(el, {color})             guide sheep; returns {pose(name), walk(on), render(t), destroy()}
   Poses: idle, point, happy, think, unsure, wave, surprised. They are body language only: head, one leg, a fleece puff. */
(function (g) {
  'use strict';
  /* hilo-79 (founder: "more simple, no face and elegant, classic"): replaces the hilo-76 lamb. A clean side view, like an emblem:
     a round, soft cloud of cream fleece (a little fat), a plain smooth dark head with no face at all (no eyes, mouth, nose
     or cheeks), one slim ear and four slim legs. No tuft, no thought dots, no question mark, no gold, no thread in the wool.
     cloud: [centre x, centre y, half width, half height, lobes [share of the outline, flatness]]
     head and ear: SVG paths (side view, facing right); neck: the point the head turns around; legW: half leg width;
     bounce: a very small rise while walking (hilo-79: no cartoon hop). */
  var SHEEP = {
    cloud: [436, 472, 192, 126, [[1, .58], [1.2, .55], [1.3, .55], [1.2, .55], [1, .58], [1, .72], [1.5, 1.05], [1, .72]]],
    head: 'M600 404C602 360 632 336 666 338C698 340 722 364 738 394C750 416 758 434 748 446C736 458 714 454 696 444C668 430 636 428 600 404Z',
    ear: 'M644 352Q618 326 580 330Q606 356 640 366Z',
    neck: [616, 410], legs: [356, 404, 496, 546], legW: 16, scale: 1.3, bounce: 2
  };
  var PI = Math.PI;
  function n1(v) { return v.toFixed(1); }
  /* A cloud: arcs between points on an ellipse, starting at the left; each lobe takes its share of the way round. */
  function cloudPath(b, sc, ox, oy) {
    sc = sc || 1; ox = ox || 0; oy = oy || 0;
    var cx = b[0] + ox, cy = b[1] + oy, rx = b[2] * sc, ry = b[3] * sc, L = b[4], tot = 0, i, a = -PI, p, q, d, dx, dy, r;
    for (i = 0; i < L.length; i++) tot += L[i][0];
    p = [cx - rx, cy]; d = 'M' + n1(p[0]) + ' ' + n1(p[1]);
    for (i = 0; i < L.length; i++) {
      a += 2 * PI * L[i][0] / tot; q = [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
      dx = q[0] - p[0]; dy = q[1] - p[1]; r = Math.sqrt(dx * dx + dy * dy) * L[i][1];
      d += 'A' + n1(r) + ' ' + n1(r) + ' 0 0 1 ' + n1(q[0]) + ' ' + n1(q[1]); p = q;
    }
    return d + 'Z';
  }
  function leg(x, cls, fill, w) { return "<g class='" + cls + "' fill='" + fill + "'><path d='M" + (x - w) + ' 540L' + (x - w) + ' ' + (690 - w) + 'Q' + (x - w) + ' 690 ' + x + ' 690Q' + (x + w) + ' 690 ' + (x + w) + ' ' + (690 - w) + 'L' + (x + w) + " 540Z'/></g>"; }
  /* The head sits behind the fleece, so the wool wraps her neck; the ear is drawn in front and turns with the head. */
  function drawing(s) {
    var b = s.cloud, W = s.legW;
    /* the fleece: a slightly deeper cream all over and a lighter cloud on top of it, so the wool feels full and soft */
    var wool = "<g class='hs-wool'><path class='hs-body' d='" + cloudPath(b) + "' fill='{W}' stroke='{S}' stroke-width='5' stroke-linejoin='round'/>" +
      "<path d='" + cloudPath(b, .88, -6, -12) + "' fill='{C}'/></g>";
    return "<g transform='translate(490 690) scale(" + s.scale + ") translate(-490 -690)'><ellipse class='hs-shadow' cx='446' cy='694' rx='" + Math.round(b[2] * 1.18 * .92) + "' ry='11' fill='{H}'/><g class='hs-root'>" +
      leg(s.legs[1], 'hs-l1', '{D}', W) + leg(s.legs[2], 'hs-l2', '{D}', W) + leg(s.legs[0], 'hs-l0', '{K}', W) + leg(s.legs[3], 'hs-l3', '{K}', W) +
      "<path class='hs-head' d='" + s.head + "' fill='{K}'/>" + wool + "<path class='hs-ear' d='" + s.ear + "' fill='{K}'/></g></g>";
  }
  /* hilo-79 (founder: rename to Cotla): the word under the sheep is plain text in the app's own Caslon font, one letter at a time. */
  var WORD = 'COTLA';
  var NAVY = '#14203A', PAPER = '#FAF9F6', GOLD = '#DCC594';
  /* hilo-80 (Tester MED 1): the head and legs are a soft slate grey, lighter than hilo-79's #4B556E (2.2:1 on navy, legs 1.7:1),
     so she is clear on navy and on the cream pages and reads as one sheep: #7D8597 is 4.4:1 on navy #14203A, 3.2:1 on the
     cream page #F4F0E6; the back legs 3.7:1 on navy. Still faceless and plain.
     hilo-81 (Tester LOW 2): the back legs are only a shade darker than the head now (1% navy instead of 12%), so they are
     3.2:1 on the intro glow (#263559), 3.1:1 on its brightest spot behind them (#2C385A, measured on screen) and 4.3:1
     on navy; the front legs, the head and the drawing are unchanged. */
  var HEAD = '#7D8597'; // the plain head and legs (no gold on the sheep)
  function cl(v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return Math.max(a, Math.min(b, v)); }
  function ez(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function out(v) { v = cl(v); return 1 - Math.pow(1 - v, 3); }
  function P(t, a, b) { return cl((t - a) / (b - a)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function mix(a, b, k) { var x = rgb(a), y = rgb(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(lerp(v, y[i], k)).toString(16)).slice(-2); }).join(''); }
  function reduced() { return !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function now() { return (g.performance ? g.performance.now() : Date.now()) / 1000; }

  /* o.color: the fleece; o.ground: the colour behind her (the shadow is darker on a navy ground) */
  function build(o) {
    var c = o.color || PAPER, k = HEAD, navy = o.ground === NAVY;
    return drawing(SHEEP).replace(/\{C\}/g, c).replace(/\{K\}/g, k).replace(/\{D\}/g, mix(k, NAVY, .01))
      .replace(/\{S\}/g, mix(c, '#8A7F68', .3)).replace(/\{W\}/g, mix(c, '#8A7F68', .1)).replace(/\{H\}/g, '#000000')
      .replace("class='hs-shadow'", "class='hs-shadow' opacity='" + (navy ? .24 : .10) + "'");
  }

  // ---- the rig: writes the transforms from a parameter object (no face parts: she has none) ----
  function rig(root) {
    var S = SHEEP, PIV = S.legs.map(function (x) { return [x, 560]; }), N = S.neck, B = S.cloud, PX = B[0], PY = B[1] + B[3] * .7;
    function q(s) { return root.querySelector(s); }
    var E = { root: q('.hs-root'), head: q('.hs-head'), ear: q('.hs-ear'), wool: q('.hs-wool'), shadow: q('.hs-shadow'), legs: [0, 1, 2, 3].map(function (i) { return q('.hs-l' + i); }) };
    function d(a) { return (a * 57.29578).toFixed(2); }
    return function (p) {
      var x = p.x || 0, hop = p.hop || 0, f = 1 + (p.puff || 0);
      E.root.setAttribute('transform', 'translate(' + (500 + x).toFixed(1) + ' ' + (690 - hop).toFixed(1) + ') rotate(' + d(p.tilt || 0) + ') translate(-500 -690)');
      E.shadow.setAttribute('transform', 'translate(' + (x + 430).toFixed(1) + ' 694) translate(-430 -694)');
      E.wool.setAttribute('transform', 'translate(' + PX + ' ' + PY + ') scale(' + f.toFixed(4) + ') translate(' + -PX + ' ' + -PY + ')');
      var hr = 'rotate(' + d(p.head || 0) + ' ' + N[0] + ' ' + N[1] + ')';
      E.head.setAttribute('transform', hr); E.ear.setAttribute('transform', hr);
      for (var i = 0; i < 4; i++) E.legs[i].setAttribute('transform', 'rotate(' + d(p.legs[i]) + ' ' + PIV[i][0] + ' ' + PIV[i][1] + ')');
    };
  }

  // ---- motion helpers ----
  function base() { return { x: 0, hop: 0, tilt: 0, head: 0, puff: 0, legs: [0, 0, 0, 0] }; }
  /* one soft breath of the fleece between a and b seconds */
  function puff(u, a, b, k) { return k * Math.sin(PI * P(u, a, b)); }
  function walkLegs(ph, amp) { var s = Math.sin(ph) * .26 * amp; return [s, -s, -s, s]; }

  /* hilo-79: calm body language only. No hops, no squash, nothing drawn around her. */
  var POSES = {
    idle: function (u) { return { puff: .006 * Math.sin(u * 2.4), head: .015 * Math.sin(u * 1.2) }; },
    point: function (u) {
      var k = out(P(u, .12, .5)), l = base().legs;
      l[3] = -.55 * k;
      return { legs: l, tilt: .012 * k, head: .08 * ez(P(u, .1, .45)) };
    },
    happy: function (u) { return { puff: puff(u % 1.2, 0, .6, .03), head: -.04 * ez(P(u, 0, .4)) + .012 * Math.sin(u * 2) }; },
    think: function (u) { return { head: -.1 * ez(P(u, 0, .5)) + .012 * Math.sin(u * 1.5) }; },
    unsure: function (u) { return { head: -.07 * ez(P(u, 0, .4)) + .045 * Math.sin(u * 2.2) * P(u, .3, .7), tilt: -.012 * ez(P(u, 0, .4)) }; },
    /* a tap on her: one gentle fleece puff and a small lift of the head */
    wave: function (u) { return { puff: puff(u, 0, .5, .04), head: -.06 * ez(P(u, .05, .35)), tilt: -.015 * ez(P(u, 0, .35)) }; },
    surprised: function (u) { return { puff: puff(u, 0, .4, .05), head: -.1 * ez(P(u, .05, .25)) }; }
  };
  var LEG_POSES = { point: 1 };

  function fill(p) { var b = base(); for (var k in p) b[k] = p[k]; return b; }
  function blend(a, b, k) {
    var r = {};
    for (var n in b) r[n] = n === 'legs' ? b.legs.map(function (v, i) { return lerp(a.legs[i], v, k); }) : lerp(a[n] || 0, b[n], k);
    return r;
  }

  // ---- guide sheep ----
  function mount(el, o) {
    o = o || {};
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="96 40 820 740" width="100%" height="100%" role="img" aria-label="' + (o.label || 'Oveja de Cotla') + '" style="display:block;overflow:visible">' + build(o) + '</svg>';
    var apply = rig(el), RM = reduced(), BOUNCE = SHEEP.bounce;
    var st = { pose: 'idle', ps: 0, walk: false, ws: 0, from: null, bs: -9, last: null }, raf = 0;
    function params(t) {
      var u = t - st.ps, p = fill(POSES[st.pose](u));
      if (st.walk) {
        var ph = 2 * PI * (t - st.ws) / 1.1, w = walkLegs(ph, 1);
        for (var i = 0; i < 4; i++) if (!(i === 3 && LEG_POSES[st.pose])) p.legs[i] = w[i];
        p.hop += BOUNCE * Math.pow(Math.cos(ph), 2); p.head += .01 * Math.sin(2 * ph);
      }
      if (st.from && t - st.bs < .25) p = blend(st.from, p, ez((t - st.bs) / .25));
      return p;
    }
    function render(t) { var p = params(t); apply(p); st.last = p; return p; }
    function loop() { render(now()); raf = g.requestAnimationFrame(loop); }
    if (!RM && o.autoplay !== false) loop(); else render(st.ps + 1.2);
    return {
      el: el,
      pose: function (n, t) { if (!POSES[n]) throw new Error('unknown pose ' + n); t = t == null ? now() : t; st.from = st.last; st.bs = t; st.pose = n; st.ps = t; if (RM) { st.from = null; render(t + 1.2); } },
      walk: function (on, t) { st.walk = on !== false && !RM; st.ws = t == null ? now() : t; },
      render: render,
      destroy: function () { g.cancelAnimationFrame(raf); el.innerHTML = ''; }
    };
  }

  // ---- opening animation ----
  var INTRO_LEN = 5.6;
  function sio(v) { v = cl(v); return .5 - .5 * Math.cos(PI * v); }
  function io(v) { v = cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
  function intro(el, o) {
    o = o || {};
    var font = "font-family='Caslon,Georgia,serif' font-size='174' text-anchor='middle' letter-spacing='50'";
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="Cotla" style="display:block;background:' + NAVY + '">' +
      '<defs><radialGradient id="hiG" cx="540" cy="1120" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2C3D63"/><stop offset="1" stop-color="' + NAVY + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="hiS"><stop offset="0" stop-color="' + GOLD + '" stop-opacity="0"/><stop offset=".5" stop-color="' + GOLD + '" stop-opacity=".85"/><stop offset="1" stop-color="' + GOLD + '" stop-opacity="0"/></linearGradient>' +
      "<clipPath id='hiW'><text x='825' y='1000' " + font + '>' + WORD + '</text></clipPath></defs>' +
      '<rect x="-2000" y="-2000" width="5080" height="5920" fill="' + NAVY + '"/>' +
      '<rect class="hi-glow" x="-2000" y="-2000" width="5080" height="5920" fill="url(#hiG)" opacity="0"/>' +
      '<line class="hi-thread" x1="170" x2="910" y1="1130" y2="1130" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" opacity=".6"/>' +
      '<g transform="translate(540 1130) scale(.6) translate(-500 -690)"><g class="hi-sheep">' + build({ color: PAPER, ground: NAVY }) + '</g></g>' +
      '<g transform="translate(540 1345) scale(.8) translate(-800 -1000)">' +
      "<text class='hi-word' x='825' y='1000' fill='" + PAPER + "' " + font + '>' + WORD.split('').map(function (l) { return "<tspan class='hi-l' fill-opacity='0'>" + l + '</tspan>'; }).join('') + '</text>' +
      '<g clip-path="url(#hiW)"><rect class="hi-sheen" x="0" y="800" width="230" height="240" fill="url(#hiS)"/></g></g>' +
      '</svg>';
    var apply = rig(el.querySelector('.hi-sheep')), q = function (s) { return el.querySelector(s); };
    var glow = q('.hi-glow'), thread = q('.hi-thread'), sheen = q('.hi-sheen'), L = el.querySelectorAll('.hi-l');
    function render(t) {
      glow.setAttribute('opacity', (.9 * ez(P(t, 0, .8))).toFixed(3));
      // a thin gold line draws in
      thread.setAttribute('stroke-dashoffset', (1 - sio(P(t, .1, 1.5))).toFixed(4));
      // slow, dignified walk in; settles at 3 s
      var e = io(P(t, 0, 3)), amp = 1 - sio(P(t, 2.3, 3)), ph = t * 2 * PI / 1.25;
      var p = base(); p.x = -1600 * (1 - e); p.legs = walkLegs(ph, amp / .26 * .2);
      p.hop = SHEEP.bounce * Math.pow(Math.cos(ph), 2) * amp;
      // one gentle head lift and one soft breath of the fleece
      p.head = -.075 * sio(P(t, 3.1, 3.9)) + .035 * sio(P(t, 4.8, 5.5)) + .006 * Math.sin(t * 1.6);
      p.puff = .02 * Math.sin(PI * P(t, 4.05, 4.8));
      apply(p);
      // the name letter by letter, then one soft gold shine
      // each letter rises 22 units into place; dy is relative to the letter before, so the word stays centred
      for (var i = 0, was = 0; i < L.length; i++) { var a = sio(P(t, 3.3 + i * .16, 4.2 + i * .16)), r = 22 * (1 - a); L[i].setAttribute('fill-opacity', a.toFixed(3)); L[i].setAttribute('dy', (r - was).toFixed(1)); was = r; }
      sheen.setAttribute('x', (260 + 1100 * sio(P(t, 4.4, 5.3))).toFixed(1));
    }
    var raf = 0, t0 = 0, done = false;
    function finish() { if (done) return; done = true; if (o.onDone) o.onDone(); }
    function loop() {
      var t = now() - t0; render(Math.min(t, INTRO_LEN));
      if (t < INTRO_LEN) raf = g.requestAnimationFrame(loop);
      else if (o.fade !== false) { el.style.transition = 'opacity .4s ease'; el.style.opacity = '0'; setTimeout(finish, 420); }
      else finish();
    }
    function play() { if (reduced()) { render(INTRO_LEN); setTimeout(finish, o.holdMs || 1000); return; } t0 = now(); loop(); }
    if (o.autoplay !== false) play();
    return { render: render, play: play, stop: function () { g.cancelAnimationFrame(raf); }, length: INTRO_LEN };
  }

  g.HiloSheep = { mount: mount, intro: intro, poses: Object.keys(POSES), colors: { navy: NAVY, paper: PAPER, head: HEAD } };
})(window);
