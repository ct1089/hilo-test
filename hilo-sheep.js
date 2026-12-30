/* Hilo sheep animations: opening animation + walking guide.
   Plain JavaScript, no libraries, works offline. Draft: the mascot is not final until the founder approves.
   HiloSheep.intro(el, {onDone})            full-screen opening animation (5.6 s), style D (approved)
   HiloSheep.mount(el, {color, face})       guide sheep; returns {pose(name), walk(on), render(t), destroy()}
   Poses: idle, point, happy, think, unsure, wave, surprised */
(function (g) {
  'use strict';
  /* hilo-46 (founder: "more simple but fatter, like round", no yellow): one round body of cream wool, a small dark head,
     a small ear, a tiny eye and 4 short legs. No gold, no horn, no fleece lines, no leg tufts.
     Three shapes for the founder to choose from: A "Cloud", B "Pebble", C "Bean". The app uses A until one is picked.
     body: [centre x, centre y, half width, half height, bumps, bump size, top dent]; head and ear: [x, y, rx, ry, turn]. */
  /* hilo-76 (founder: "put a baby sheep instead"): A is now a lamb. A smaller cloud body, a bigger round head, a small cream
     tuft of wool on the head, short thicker legs, small ears and big soft eyes (a cream eye with a navy pupil and a tiny light),
     and a little bounce when she walks. Same colours (navy, cream), no gold, same poses and behaviour.
     Extra keys: eyeR [eye half width, half height], legW (half leg width), tuft (a small cloud, like the body), bounce (walk hop). */
  /* hilo-46 (founder picked A, "the fur like a cloud", then "less fat"): A is now a cumulus cloud of a few big round lobes,
     some bigger than others, flatter underneath, with a very soft lighter top so the wool feels full. Body clearly wider than tall.
     cloud: [centre x, centre y, half width, half height, lobes [share of the outline, flatness]] */
  var SHAPES = {
    A: { cloud: [438, 492, 162, 112, [[1, .56], [1.4, .54], [1.6, .53], [1.3, .55], [1, .58], [.9, .72], [1.4, .9], [.9, .72], [.9, .6]]], head: [648, 398, 80, 84, -18], ear: [562, 366, 30, 12, -32], eye: [688, 384], eyeR: [14, 12.5], legs: [344, 394, 486, 536], legW: 25, scale: 1.4, tuft: [634, 324, 48, 28, [[1, .6], [1.2, .58], [1.3, .58], [1.2, .6], [1, .9], [1.4, 1.2], [1, .9]]], bounce: 10 },
    B: { body: [450, 452, 258, 172, 9, .8, 0], head: [716, 368, 60, 70, -26], ear: [655, 330, 30, 12, -26], eye: [738, 352], legs: [300, 364, 540, 604] },
    C: { body: [448, 414, 196, 214, 0, 0, 30], head: [668, 330, 54, 66, -24], ear: [616, 296, 20, 9, -30], eye: [689, 316], legs: [354, 404, 494, 544] }
  };
  function n1(v) { return v.toFixed(1); }
  function bodyPath(b) {
    var cx = b[0], cy = b[1], rx = b[2], ry = b[3], n = b[4], k = b[5], dent = b[6], i, a, p = [], d;
    if (n > 0) {
      for (i = 0; i <= n; i++) { a = -PI / 2 + i * 2 * PI / n; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
      d = 'M' + n1(p[0][0]) + ' ' + n1(p[0][1]);
      for (i = 1; i <= n; i++) { var dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], r = Math.sqrt(dx * dx + dy * dy) * k; d += 'A' + n1(r) + ' ' + n1(r) + ' 0 0 1 ' + n1(p[i][0]) + ' ' + n1(p[i][1]); }
      return d + 'Z';
    }
    for (i = 0; i < 96; i++) { a = -PI / 2 + i * 2 * PI / 96; var t = (((a + PI / 2) + PI) % (2 * PI)) - PI; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a) + dent * Math.exp(-t * t / .2)]); }
    return 'M' + p.map(function (q) { return n1(q[0]) + ' ' + n1(q[1]); }).join('L') + 'Z';
  }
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
  function ell(e, cls, fill) { return "<ellipse" + (cls ? " class='" + cls + "'" : '') + " cx='" + e[0] + "' cy='" + e[1] + "' rx='" + e[2] + "' ry='" + e[3] + "' transform='rotate(" + e[4] + ' ' + e[0] + ' ' + e[1] + ")' fill='" + fill + "'/>"; }
  function leg(x, cls, fill, w) { w = w || 18; return "<g class='" + cls + "' fill='" + fill + "'><path d='M" + (x - w) + ' 540L' + (x - w) + ' ' + (690 - w) + 'Q' + (x - w) + ' 690 ' + x + ' 690Q' + (x + w) + ' 690 ' + (x + w) + ' ' + (690 - w) + 'L' + (x + w) + " 540Z'/></g>"; }
  function geo(s) {
    var h = s.head, a = h[4] * PI / 180, nx = h[0] - h[3] * .78 * Math.sin(a), ny = h[1] + h[3] * .78 * Math.cos(a), e = s.eye;
    return { nose: [nx, ny], pivot: [h[0] - 46, h[1] + 34], piv: s.legs.map(function (x) { return [x, 560]; }), eye: e };
  }
  function RIGOF(s) {
    var G = geo(s), h = s.head, e = s.eye, m = G.nose, er = s.eyeR || [7, 5.5], W = s.legW, mx = n1(m[0] - 4), my = n1(m[1] - 12), b = s.body || s.cloud, half = s.cloud ? b[2] * 1.18 : b[2];
    /* the cloud: a slightly deeper cream all over, a lighter cloud on top of it, and a soft light on the top lobes */
    var wool = s.cloud ? "<path class='hs-body' d='" + cloudPath(b) + "' fill='{W}' stroke='{S}' stroke-width='6' stroke-linejoin='round'/>" +
      "<path d='" + cloudPath(b, .88, -6, -12) + "' fill='{C}'/>"
      : "<path class='hs-body' d='" + bodyPath(b) + "' fill='{C}' stroke='{S}' stroke-width='6' stroke-linejoin='round'/>";
    return "<g transform='translate(490 690) scale(" + (s.scale || 1.2) + ") translate(-490 -690)'><ellipse class='hs-shadow' cx='446' cy='694' rx='" + Math.round(half * .92) + "' ry='11' fill='{H}'/><g class='hs-root'>" +
      leg(s.legs[1], 'hs-l1', '{D}', W) + leg(s.legs[2], 'hs-l2', '{D}', W) + leg(s.legs[0], 'hs-l0', '{K}', W) + leg(s.legs[3], 'hs-l3', '{K}', W) + wool +
      "<g class='hs-head'>" + ell(s.ear, 'hs-ear', '{K}') + ell(h, '', '{K}') +
      (s.tuft ? "<path class='hs-tuft' d='" + cloudPath(s.tuft) + "' fill='{C}' stroke='{S}' stroke-width='5' stroke-linejoin='round'/>" : '') +
      "<g fill='{C}' stroke='{C}' stroke-linecap='round' stroke-linejoin='round'>" +
      "<ellipse class='hs-eye' cx='" + e[0] + "' cy='" + e[1] + "' rx='" + er[0] + "' ry='" + er[1] + "' stroke='none'/>" +
      "<path class='hs-heye' d='M" + (e[0] - 8) + ' ' + (e[1] + 3) + 'Q' + e[0] + ' ' + (e[1] - 6) + ' ' + (e[0] + 8) + ' ' + (e[1] + 3) + "' fill='none' stroke-width='3.5'/>" +
      "<circle class='hs-glint' cx='" + e[0] + "' cy='" + e[1] + "' r='0' stroke='none'/>" +
      "<circle class='hs-pupil' cx='" + e[0] + "' cy='" + e[1] + "' r='3' fill='" + (s.eyeR ? '{P}' : '{K}') + "' stroke='none'/>" +
      "<path class='hs-m-smile' d='M" + n1(+mx - 8) + ' ' + my + 'Q' + mx + ' ' + n1(+my + 6) + ' ' + n1(+mx + 8) + ' ' + my + "' fill='none' stroke-width='3' opacity='.8'/>" +
      "<ellipse class='hs-m-o' cx='" + mx + "' cy='" + n1(+my + 2) + "' rx='4' ry='5.5' stroke='none'/>" +
      "<path class='hs-m-worry' d='M" + n1(+mx - 10) + ' ' + n1(+my + 3) + 'Q' + n1(+mx - 5) + ' ' + n1(+my - 4) + ' ' + mx + ' ' + n1(+my + 3) + 'Q' + n1(+mx + 5) + ' ' + n1(+my + 9) + ' ' + n1(+mx + 10) + ' ' + n1(+my + 2) + "' fill='none' stroke-width='3'/>" +
      "<path class='hs-m-flat' d='M" + n1(+mx - 8) + ' ' + n1(+my + 2) + 'L' + n1(+mx + 8) + ' ' + n1(+my + 1) + "' fill='none' stroke-width='3'/>" +
      "</g></g></g>" +
      "<g class='hs-think' fill='{T}'><circle cx='" + (h[0] + 70) + "' cy='" + (h[1] - 96) + "' r='9'/><circle cx='" + (h[0] + 100) + "' cy='" + (h[1] - 136) + "' r='13'/><circle cx='" + (h[0] + 140) + "' cy='" + (h[1] - 184) + "' r='18'/></g>" +
      "<g class='hs-q' fill='none' stroke='{T}' stroke-width='12' stroke-linecap='round'><path d='M" + (h[0] + 80) + ' ' + (h[1] - 200) + 'C' + (h[0] + 80) + ' ' + (h[1] - 226) + ' ' + (h[0] + 120) + ' ' + (h[1] - 230) + ' ' + (h[0] + 124) + ' ' + (h[1] - 204) + 'C' + (h[0] + 127) + ' ' + (h[1] - 184) + ' ' + (h[0] + 102) + ' ' + (h[1] - 180) + ' ' + (h[0] + 102) + ' ' + (h[1] - 156) + "'/><circle cx='" + (h[0] + 102) + "' cy='" + (h[1] - 128) + "' r='3' fill='{T}'/></g></g>";
  }
  var WORD = `<path fill='#FAF9F6' transform='translate(494.10 1000.00) scale(0.2)' d='M609 -674L609 -16L691 -8L691 -0L445 -0L445 -8L532 -16L532 -355L199 -355L199 -16L286 -8L286 -0L40 -0L40 -8L122 -16L122 -674L40 -682L40 -690L286 -690L286 -682L199 -674L199 -371L532 -371L532 -674L445 -682L445 -690L691 -690L691 -682Z'/>
<path fill='#FAF9F6' transform='translate(686.30 1000.00) scale(0.2)' d='M40 -690L281 -690L281 -682L199 -674L199 -16L281 -8L281 -0L40 -0L40 -8L122 -16L122 -674L40 -682Z'/>
<path fill='#FAF9F6' transform='translate(796.50 1000.00) scale(0.2)' d='M122 -16L40 -8L40 -0L530 -0L555 -218L543 -220L475 -49C469 -34.3333 462.333 -24.5 455 -19.5C447.667 -14.5 436 -12 420 -12L199 -12L199 -674L286 -682L286 -690L40 -690L40 -682L122 -674Z'/>
<path fill='#FAF9F6' transform='translate(959.10 1000.00) scale(0.2)' d='M367 -706C425 -706 478.166 -690 526.5 -658C574.834 -626 612.833 -582.5 640.5 -527.5C668.167 -472.5 682 -411.667 682 -345C682 -278.333 668.167 -217.5 640.5 -162.5C612.833 -107.5 574.834 -64.0002 526.5 -32C478.166 0.00016 425 16 367 16C309 16 255.834 0.00016 207.5 -32C159.166 -64.0002 121.167 -107.5 93.5 -162.5C65.8332 -217.5 52 -278.333 52 -345C52 -411.667 65.8332 -472.5 93.5 -527.5C121.167 -582.5 159.166 -626 207.5 -658C255.834 -690 309 -706 367 -706ZM148 -345C148 -233.666 167 -147.834 205 -87.5C243 -27.1664 297 3 367 3C437 3 491 -27.1664 529 -87.5C567 -147.834 586 -233.666 586 -345C586 -456.334 567 -542.333 529 -603C491 -663.667 437 -694 367 -694C297 -694 243 -663.667 205 -603C167 -542.333 148 -456.334 148 -345Z'/>`;
  var NAVY = '#14203A', PAPER = '#FAF9F6', GOLD = '#DCC594';
  var HEAD = '#4B556E', THINK = '#8A93A8'; // hilo-46: the dark head and legs; the think dots in a quiet grey-blue (no gold on the sheep)
  function shapeOf(o) { var k = (o && o.shape) || g.HILO_SHEEP_SHAPE || 'A'; return SHAPES[k] ? k : 'A'; }
  var PI = Math.PI;
  function cl(v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return Math.max(a, Math.min(b, v)); }
  function ez(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function out(v) { v = cl(v); return 1 - Math.pow(1 - v, 3); }
  function P(t, a, b) { return cl((t - a) / (b - a)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function mix(a, b, k) { var x = rgb(a), y = rgb(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(lerp(v, y[i], k)).toString(16)).slice(-2); }).join(''); }
  function dark(h) { var c = rgb(h); return c[0] * .3 + c[1] * .59 + c[2] * .11 < 128; }
  function reduced() { return !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function now() { return (g.performance ? g.performance.now() : Date.now()) / 1000; }
  var uid = 0;

  function build(o) {
    var c = o.color || PAPER, f = o.face || NAVY, k = o.head || HEAD;
    return RIGOF(SHAPES[shapeOf(o)]).replace(/\{C\}/g, c).replace(/\{K\}/g, k).replace(/\{D\}/g, mix(k, f, .3)).replace(/\{P\}/g, mix(k, f, .75))
      .replace(/\{S\}/g, mix(c, '#8A7F68', .3)).replace(/\{W\}/g, mix(c, '#8A7F68', .1)).replace(/\{T\}/g, THINK)
      .replace(/\{H\}/g, dark(f) ? '#000000' : f)
      .replace("class='hs-shadow'", "class='hs-shadow' opacity='" + (dark(f) ? .24 : .10) + "'");
  }

  // ---- the rig: writes transforms and face parts from a parameter object ----
  function rig(root, shape) {
    var SH = SHAPES[shape], GE = geo(SH), PIV = GE.piv, EX = GE.eye[0], EY = GE.eye[1], HP = GE.pivot, ER = SH.eyeR || [7, 5.5], LAMB = !!SH.eyeR;
    function q(s) { return root.querySelector(s); }
    var E = { root: q('.hs-root'), head: q('.hs-head'), shadow: q('.hs-shadow'), eye: q('.hs-eye'), heye: q('.hs-heye'), pupil: q('.hs-pupil'), glint: q('.hs-glint'),
      legs: [0, 1, 2, 3].map(function (i) { return q('.hs-l' + i); }), think: q('.hs-think'), qm: q('.hs-q'),
      dots: Array.prototype.slice.call(root.querySelectorAll('.hs-think circle')),
      m: { smile: q('.hs-m-smile'), o: q('.hs-m-o'), worry: q('.hs-m-worry'), flat: q('.hs-m-flat') } };
    function d(a) { return (a * 57.29578).toFixed(2); }
    function show(el, on) { el.style.display = on ? '' : 'none'; }
    return function (p) {
      var sq = p.sq || 0, x = p.x || 0, hop = p.hop || 0;
      E.root.setAttribute('transform', 'translate(' + (500 + x).toFixed(1) + ' ' + (690 - hop).toFixed(1) + ') rotate(' + d(p.tilt || 0) + ') scale(' + (1 + sq).toFixed(4) + ' ' + (1 - sq).toFixed(4) + ') translate(-500 -690)');
      E.shadow.setAttribute('transform', 'translate(' + (x + 430).toFixed(1) + ' 694) scale(' + (1 - cl(hop / 160, 0, .5)).toFixed(3) + ' 1) translate(-430 -694)');
      E.head.setAttribute('transform', 'rotate(' + d(p.head || 0) + ' ' + HP[0] + ' ' + HP[1] + ')');
      for (var i = 0; i < 4; i++) E.legs[i].setAttribute('transform', 'rotate(' + d(p.legs[i]) + ' ' + PIV[i][0] + ' ' + PIV[i][1] + ')');
      var e = p.eye || 1, b = cl(p.blink || 0), wide = e > 1.12, hap = !!p.happyEye;
      show(E.heye, hap); show(E.eye, !hap);
      E.eye.setAttribute('rx', (ER[0] * e).toFixed(2));
      E.eye.setAttribute('ry', Math.max(1, (wide ? ER[0] * e : ER[1] * (p.lid || 1)) * (1 - b)).toFixed(2));
      E.eye.setAttribute('transform', 'rotate(' + (-7 + (p.eyeRot || 0)) + ' ' + EX + ' ' + EY + ')');
      /* hilo-76: the lamb always has a soft navy pupil with a tiny light in it (big soft eyes), except when blinking or happy. */
      var pu = !hap && b < .5 && (LAMB || (!!p.pupil && wide)); show(E.pupil, pu); show(E.glint, pu && LAMB);
      if (pu) { var pr = LAMB ? Math.min(ER[1] * (p.lid || 1), ER[0]) * .86 * Math.min(e, 1.2) : 2.6 * e, pcx = EX + (LAMB ? 2.5 : 1) + (p.px || 0) * .4, pcy = EY + (LAMB ? 1 : 0) + (p.py || 0) * .4;
        E.pupil.setAttribute('cx', pcx.toFixed(1)); E.pupil.setAttribute('cy', pcy.toFixed(1)); E.pupil.setAttribute('r', pr.toFixed(2));
        if (LAMB) { E.glint.setAttribute('cx', (pcx + pr * .35).toFixed(1)); E.glint.setAttribute('cy', (pcy - pr * .4).toFixed(1)); E.glint.setAttribute('r', (pr * .36).toFixed(2)); } }
      for (var k in E.m) show(E.m[k], p.mouth === k);
      var th = p.think || 0, t = p.t || 0; show(E.think, th > .01);
      E.dots.forEach(function (c, j) { c.setAttribute('opacity', cl(th * 3 - j).toFixed(2)); c.setAttribute('transform', 'translate(0 ' + (5 * Math.sin(t * 2.2 + j)).toFixed(1) + ')'); });
      var qq = p.q || 0; show(E.qm, qq > .01); E.qm.setAttribute('opacity', qq.toFixed(2));
      E.qm.setAttribute('transform', 'rotate(' + (8 * Math.sin(t * 2.2)).toFixed(1) + ' ' + (HP[0] + 148) + ' ' + (HP[1] - 210) + ')');
    };
  }

  // ---- motion helpers ----
  function base() { return { x: 0, hop: 0, sq: 0, tilt: 0, head: 0, legs: [0, 0, 0, 0], eye: 1, blink: 0, lid: 1, eyeRot: 0, happyEye: false, pupil: false, px: 0, py: 0, mouth: 'none', think: 0, q: 0 }; }
  function blink(u, per, off) { var f = ((u + off) % per + per) % per; return f < .16 ? Math.sin(PI * f / .16) : 0; }
  // anticipation squash, jump with stretch, landing squash
  function J(u, at, h) {
    var a = u - at, r = { hop: 0, sq: 0 };
    if (a > -.16 && a < 0) r.sq = .07 * Math.sin(PI * (a + .16) / .16);
    else if (a >= 0 && a < .42) { r.hop = h * Math.sin(PI * a / .42); r.sq = -.05 * Math.sin(PI * a / .42); }
    else if (a >= .42 && a < .62) r.sq = .06 * Math.sin(PI * (a - .42) / .2);
    return r;
  }
  function antic(u) { return .045 * Math.sin(PI * P(u, 0, .14)); }
  function walkLegs(ph, amp) { var s = Math.sin(ph) * .26 * amp; return [s, -s, -s, s]; }

  var POSES = {
    idle: function (u) { return { sq: .006 * Math.sin(u * 2.4), head: .02 * Math.sin(u * 1.2), blink: blink(u, 3.4, 2) }; },
    point: function (u) {
      var k = out(P(u, .12, .45)), l = base().legs;
      l[3] = .12 * Math.sin(PI * P(u, 0, .12)) - 1.2 * k + .05 * Math.sin(u * 5) * k;
      return { legs: l, sq: antic(u), tilt: .025 * k, head: .09 * ez(P(u, .1, .4)), eye: 1.2, pupil: true, px: 5, py: 4, mouth: 'smile', blink: u > 1 ? blink(u, 3.6, 1.5) : 0 };
    },
    happy: function (u) {
      var j = J(u % .8, .18, 30);
      return { hop: j.hop, sq: j.sq, tilt: .04 * Math.sin(u * 7), head: -.05 + .03 * Math.sin(u * 7), happyEye: true, mouth: 'smile' };
    },
    think: function (u) {
      return { sq: antic(u), head: -.13 * ez(P(u, 0, .35)) + .02 * Math.sin(u * 1.5), eye: 1.15, pupil: true, px: 3, py: -5, mouth: 'flat', think: P(u, .2, 1.1), blink: u > 1 ? blink(u, 4, 2.5) : 0 };
    },
    unsure: function (u) {
      return { sq: antic(u), head: -.16 * ez(P(u, 0, .3)) + .06 * Math.sin(u * 2.2) * P(u, .3, .6), tilt: -.02, lid: .62, eyeRot: -12, mouth: 'worry', q: ez(P(u, .25, .6)), blink: blink(u, 3, 1) };
    },
    wave: function (u) {
      var k = out(P(u, .05, .35)), l = base().legs;
      l[3] = -1.55 * k + .27 * Math.sin((u - .35) * 11) * P(u, .3, .5);
      return { legs: l, sq: antic(u), tilt: -.03 * k, head: -.05 * k, eye: 1.2, pupil: true, px: 2, mouth: 'smile', blink: u > 1.2 ? blink(u, 3.2, 2) : 0 };
    },
    surprised: function (u) {
      var j = J(u, .18, 46);
      return { hop: j.hop, sq: j.sq, x: 6 * Math.sin(u * 55) * P(u, .6, .7) * (1 - P(u, .9, 1.05)), head: -.08 * ez(P(u, .1, .3)),
        eye: u < .1 ? 1 : lerp(1.6, 1.35, P(u, 1.2, 1.6)), pupil: true, mouth: u < .1 ? 'none' : 'o', blink: u > 1.6 ? blink(u, 3.5, 2.6) : 0 };
    }
  };
  var LEG_POSES = { point: 1, wave: 1 };

  function fill(p) { var b = base(); for (var k in p) b[k] = p[k]; return b; }
  function blend(a, b, k) {
    var r = {};
    for (var n in b) {
      if (n === 'legs') r.legs = b.legs.map(function (v, i) { return lerp(a.legs[i], v, k); });
      else if (typeof b[n] === 'number') r[n] = lerp(a[n] || 0, b[n], k);
      else r[n] = k < .35 ? a[n] : b[n];
    }
    return r;
  }

  // ---- guide sheep ----
  function mount(el, o) {
    o = o || {};
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="96 40 820 740" width="100%" height="100%" role="img" aria-label="' + (o.label || 'Oveja de Hilo') + '" style="display:block;overflow:visible">' + build(o) + '</svg>';
    var apply = rig(el, shapeOf(o)), RM = reduced(), BOUNCE = SHAPES[shapeOf(o)].bounce || 4;
    var st = { pose: 'idle', ps: 0, walk: false, ws: 0, from: null, bs: -9, last: null }, raf = 0;
    function params(t) {
      var u = t - st.ps, p = fill(POSES[st.pose](u)); p.t = t;
      if (st.walk) {
        var ph = 2 * PI * (t - st.ws) / 1.1, w = walkLegs(ph, 1);
        for (var i = 0; i < 4; i++) if (!(i === 3 && LEG_POSES[st.pose])) p.legs[i] = w[i];
        p.hop += BOUNCE * Math.pow(Math.cos(ph), 2); p.head += .012 * Math.sin(2 * ph);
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
    var letters = WORD.split('\n'), clip = letters.join('').replace(/ fill='[^']*'/g, '');
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="Hilo" style="display:block;background:' + NAVY + '">' +
      '<defs><radialGradient id="hiG" cx="540" cy="1120" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2C3D63"/><stop offset="1" stop-color="' + NAVY + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="hiS"><stop offset="0" stop-color="' + GOLD + '" stop-opacity="0"/><stop offset=".5" stop-color="' + GOLD + '" stop-opacity=".85"/><stop offset="1" stop-color="' + GOLD + '" stop-opacity="0"/></linearGradient>' +
            '<clipPath id="hiW">' + clip + '</clipPath></defs>' +
      '<rect x="-2000" y="-2000" width="5080" height="5920" fill="' + NAVY + '"/>' +
      '<rect class="hi-glow" x="-2000" y="-2000" width="5080" height="5920" fill="url(#hiG)" opacity="0"/>' +
      '<line class="hi-thread" x1="170" x2="910" y1="1130" y2="1130" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" opacity=".6"/>' +
      '<g transform="translate(540 1130) scale(.6) translate(-500 -690)"><g class="hi-sheep">' + build({ color: PAPER, face: NAVY, shape: o.shape }) + '</g></g>' +
      '<g transform="translate(540 1345) scale(.8) translate(-800 -1000)">' + letters.map(function (l) { return '<g class="hi-l" opacity="0">' + l + '</g>'; }).join('') +
      '<g clip-path="url(#hiW)"><rect class="hi-sheen" x="0" y="840" width="230" height="180" fill="url(#hiS)"/></g></g>' +
      '</svg>';
    var apply = rig(el.querySelector('.hi-sheep'), shapeOf(o)), q = function (s) { return el.querySelector(s); };
    var glow = q('.hi-glow'), thread = q('.hi-thread'), sheen = q('.hi-sheen'), L = el.querySelectorAll('.hi-l');
    function render(t) {
      glow.setAttribute('opacity', (.9 * ez(P(t, 0, .8))).toFixed(3));
      // a thin gold line draws in
      thread.setAttribute('stroke-dashoffset', (1 - sio(P(t, .1, 1.5))).toFixed(4));
      // slow, dignified walk in; settles at 3 s
      var e = io(P(t, 0, 3)), amp = 1 - sio(P(t, 2.3, 3)), ph = t * 2 * PI / 1.25;
      var p = base(); p.t = t; p.x = -1600 * (1 - e); p.legs = walkLegs(ph, amp / .26 * .2);
      p.hop = (SHAPES[shapeOf(o)].bounce || 4) * Math.pow(Math.cos(ph), 2) * amp; // hilo-76: the lamb bounces a little more
      // one gentle head lift, one slow blink, a fine calm smile
      p.head = -.075 * sio(P(t, 3.1, 3.9)) + .035 * sio(P(t, 4.8, 5.5)) + .006 * Math.sin(t * 1.6);
      p.blink = Math.sin(PI * P(t, 4.05, 4.5));
      p.mouth = 'smile';
      apply(p);
      // HILO letter by letter, then one soft gold shine
      for (var i = 0; i < L.length; i++) { var a = sio(P(t, 3.3 + i * .16, 4.2 + i * .16)); L[i].setAttribute('opacity', a.toFixed(3)); L[i].setAttribute('transform', 'translate(0 ' + (22 * (1 - a)).toFixed(1) + ')'); }
      sheen.setAttribute('x', (260 + 1000 * sio(P(t, 4.4, 5.3))).toFixed(1));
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

  g.HiloSheep = { mount: mount, intro: intro, poses: Object.keys(POSES), shapes: Object.keys(SHAPES), colors: { navy: NAVY, paper: PAPER, head: HEAD } };
})(window);
