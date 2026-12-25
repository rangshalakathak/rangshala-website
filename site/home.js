// Homepage: banner video, menu, exam steps and the young dancer who dances as you scroll
{
class DCLogic{setState(o){Object.assign(this.state,o);sync()}}
class Component extends DCLogic {
state = { paused: false, menu: false };
still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
heroRef = (el) => { this.hero = el; if (!el) return; el.muted = true; if (this.still()) { el.removeAttribute('autoplay'); el.pause(); if (!this.state.paused) this.setState({ paused: true }); } else { const p = el.play(); if (p) p.catch(() => {}); } };
toggleHero = () => { const v = this.hero; if (!v) return; if (v.paused) { v.play(); this.setState({ paused: false }); } else { v.pause(); this.setState({ paused: true }); } };
openMenu = () => this.setState({ menu: true });
closeMenu = () => this.setState({ menu: false });
stairsRef = (el) => { this.stairs = el; };

poses = (() => {

  const up = [[.56, .82, .1], [-.3, .94, .14], [-.86, .46, .16]], side = [[.95, -.2, .24], [.9, .34, .28], [.62, .76, .16]];
  const chest = [[.8, -.5, .3], [-.86, .22, .46], [-.95, .2, .2]], over = [[.52, .85, .08], [-.46, .88, .12], [-.9, .4, .1]];
  const pray = [[.3, -.88, .36], [-.88, .34, .34], [-.12, .97, .2]], low = [[.8, -.58, .16], [.72, -.42, .5], [.9, .28, .3]], front = [[.62, -.35, .7], [.1, .28, .95], [.3, .7, .5]];
  const P = (r, l, o) => Object.assign({ r, l, lean: 0, tilt: 0, turn: 0, hip: 0, fr: 0, fl: 0, cross: 0, dip: 0 }, o);
  return {
    thaat: P(up, side, { lean: -.05, tilt: -.15, turn: -.2, hip: .018, cross: 1, dip: .006 }),
    chest: P(chest, chest, {}),
    openR: P(side, chest, { lean: .05, tilt: .12, turn: .3, hip: -.014 }),
    spin: P(chest, side, { tilt: .04 }),
    rise: P(over, side, { tilt: -.06 }),
    crown: P(over, over, { tilt: .1, turn: .18, hip: -.014, cross: 1, lean: .03 }),
    offer: P(front, low, { tilt: -.12, turn: .12, hip: .014, cross: 1, lean: -.03 }),
    walkA: P(front, [[.42, -.9, .06], [.34, -.9, .26], [.86, -.36, .3]], { tilt: .05, turn: -.3, lean: .035 }),
    walkB: P([[.6, -.44, .66], [.16, .16, .97], [.3, .6, .6]], [[.46, -.88, .02], [.4, -.88, .2], [.9, -.24, .3]], { tilt: -.03, turn: -.36, lean: .035 }),
    pray: P(pray, pray, { tilt: .05, dip: .012 })
  };
})();
flip = (p) => Object.assign({}, p, { r: p.l, l: p.r, lean: -p.lean, tilt: -p.tilt, turn: -p.turn, hip: -p.hip, fr: p.fl, fl: p.fr, cross: -p.cross });
blend = (a, b, t) => {
  const m = (x, y) => x + (y - x) * t, v = (x, y) => { const q = [m(x[0], y[0]), m(x[1], y[1]), m(x[2], y[2])], l = Math.hypot(q[0], q[1], q[2]) || 1; return [q[0] / l, q[1] / l, q[2] / l]; };
  const o = { r: a.r.map((x, i) => v(x, b.r[i])), l: a.l.map((x, i) => v(x, b.l[i])) };
  ['lean', 'tilt', 'turn', 'hip', 'fr', 'fl', 'cross', 'dip'].forEach((k) => { o[k] = m(a[k], b[k]); }); return o;
};
rests = ['thaat', 'crown', 'thaat', 'offer'];
restAt = (n) => { const k = ((n % 4) + 4) % 4, p = this.poses[this.rests[k]]; return k === 2 || k === 3 ? this.flip(p) : p; };

phrase = (b) => {
  const n = Math.floor(b), u = b - n, s = n % 2 ? -1 : 1, P = this.poses, f = (p) => s < 0 ? this.flip(p) : p, e = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const K = [[0, this.restAt(n)], [.14, f(P.chest)], [.27, f(P.openR)], [.38, f(P.chest)], [.47, f(P.spin)], [.72, f(P.rise)], [.9, this.restAt(n + 1)], [1.001, this.restAt(n + 1)]];
  let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++;
  const p = this.blend(K[i][1], K[i + 1][1], e((u - K[i][0]) / (K[i + 1][0] - K[i][0])));
  const beat = u > .08 && u < .46 ? Math.sin((u - .08) / .38 * Math.PI * 6) : 0; p.fr = Math.max(0, beat); p.fl = Math.max(0, -beat);
  const t = e((u - .42) / .43); p.yaw = s * t * Math.PI * 2; if (t > 0 && t < 1) { p.cross *= 1 - Math.min(1, 4 * t * (1 - t)); p.step = Math.sin(t * Math.PI * 6); } else p.step = 0;
  p.whirl = s * Math.max(0, Math.sin(Math.max(0, Math.min(1, (u - .42) / .46)) * Math.PI));
  return p;
};

figure = (g, cx, fy, S, p) => {
  const T = Math.PI * 2, open = Math.abs(p.whirl || 0), spin = p.whirl || 0, yaw = p.yaw || 0, pit = .13, cp = Math.cos(pit), sp = Math.sin(pit);
  const mix = (a, b, t) => a + (b - a) * t, cl = (v) => Math.max(0, Math.min(1, v));
  const col = (a, b, t) => `rgb(${mix(a[0], b[0], cl(t)) | 0},${mix(a[1], b[1], cl(t)) | 0},${mix(a[2], b[2], cl(t)) | 0})`;
  const rot = (q, a) => { const c = Math.cos(a), s = Math.sin(a); return [q[0] * c + q[2] * s, q[1], -q[0] * s + q[2] * c]; };
  const lift = -(p.dip || 0) + (open * .012);
  const lean = (q) => { const h = q[1] - .5; return h > 0 ? [q[0] + p.lean * h * 1.6 + p.hip * (1 - Math.min(1, h * 3)), q[1], q[2]] : [q[0] + p.hip * Math.max(0, 1 + h * 2.4), q[1], q[2]]; };
  const pr = (q) => [cx + q[0] * S, fy - ((q[1] + lift) * cp - q[2] * sp) * S - sp * 0, q[2]];
  const W = (q, a = yaw) => pr(rot(lean(q), a));
  const cap = (a, b, ra, rb, fill) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / d, y = (b[0] - a[0]) / d; ra *= S; rb *= S; g.fillStyle = fill; g.beginPath(); g.arc(a[0], a[1], ra, 0, T); g.fill(); g.beginPath(); g.arc(b[0], b[1], rb, 0, T); g.fill(); g.beginPath(); g.moveTo(a[0] + x * ra, a[1] + y * ra); g.lineTo(b[0] + x * rb, b[1] + y * rb); g.lineTo(b[0] - x * rb, b[1] - y * rb); g.lineTo(a[0] - x * ra, a[1] - y * ra); g.closePath(); g.fill(); };
  const skin = '#c08457', skinD = '#a56a43', hair = '#2c1614', rim = 'rgba(196,122,84,.75)', gold = '#e0b055', ivory = [250, 240, 221], shade = [176, 142, 108], red = '#b3172f';
  g.lineCap = 'round'; g.lineJoin = 'round';

  const F = g.createRadialGradient(cx, fy, 0, cx, fy, S * (.3 + .16 * open)); F.addColorStop(0, `rgba(255,214,150,${.3 * (1 - (p.planted || 0))})`); F.addColorStop(1, 'rgba(255,214,150,0)');
  g.save(); g.translate(cx, fy); g.scale(1, .2); g.translate(-cx, -fy); g.fillStyle = F; g.beginPath(); g.arc(cx, fy, S * .5, 0, T); g.fill(); g.restore();

  const yw = .665, rw = .062, R = mix(.185, .4, open), yh = mix(.15, .29, open), n = 26, kal = 13;
  const st = p.steps, lead = st ? (st[1].x > st['-1'].x ? st[1] : st['-1']) : null, rear = st ? (lead === st[1] ? st['-1'] : st[1]) : null, knee = p.knee || 0;
  const cloth = (th, s) => {
    const fold = Math.pow(s, 1.3) * mix(.12, .055, open), a = th + yaw - spin * .75 * s * s;
    const r = (rw + (R - rw) * mix(Math.pow(s, 1.12), Math.pow(s, .86), open)) * (1 + fold * Math.cos(kal * th));
    const y = yw - (yw - yh) * mix(Math.pow(s, .96), Math.pow(s, 1.42), open) + s * s * .012 * Math.cos(kal * th + 1) + open * s * s * .02 * Math.sin(3 * th + yaw * 2);
    const q = lean([0, y, 0]); let px = r * Math.sin(a) + q[0], py = y;
    if (p.steps) { // cloth follows the leading and the trailing foot
      const sa = Math.sin(a), f = Math.max(0, sa), b = Math.max(0, -sa), e = Math.pow(s, 1.25), sm = f * f * (3 - 2 * f);
      px += p.planted * (sm * (e * Math.max(0, lead.x - .1) + Math.sin(Math.min(1, s) * Math.PI) * .045 * knee) - b * e * (.02 + Math.max(0, -rear.x - .13) * .8));
      py += p.planted * sm * s * s * Math.max(0, Math.min(.26, lead.y - .02)) * .92;
    }
    return [px, py, r * Math.cos(a) * .92];
  };
  const M = kal * 8, L = [0, .12, .26, .42, .58, .72, .84, .885, .955, 1], strips = [];
  for (let i = 0; i < M; i++) {
    const t0 = i / M * T, t1 = (i + 1) / M * T, tm = (t0 + t1) / 2, a = tm + yaw - spin * .4;
    const m0 = cloth(tm - .06, .8), m1 = cloth(tm + .06, .8), nx = m1[2] - m0[2], nz = -(m1[0] - m0[0]), nl = Math.hypot(nx, nz) || 1;
    strips.push({ t0, t1, z: Math.cos(tm + yaw - spin * .75), lit: (-nx / nl * -.45 - nz / nl * .8), i });
  }
  const strip = (q, inner) => {
    const A = L.map((s) => pr(cloth(q.t0, s))), B = L.map((s) => pr(cloth(q.t1, s)));
    const seg = (a, b, c) => { g.beginPath(); g.moveTo(A[a][0], A[a][1]); for (let k = a + 1; k <= b; k++) g.lineTo(A[k][0], A[k][1]); for (let k = b; k >= a; k--) g.lineTo(B[k][0], B[k][1]); g.closePath(); g.fillStyle = c; g.strokeStyle = c; g.lineWidth = .6; g.fill(); g.stroke(); };
    if (inner) { const c = col([92, 52, 44], [150, 104, 78], .5 + .5 * Math.cos(q.i * .8)); seg(0, 9, c); return; }
    const l = cl(.5 + .62 * q.lit), c = col(shade, ivory, Math.pow(l, .8));
    seg(0, 6, c); if (q.i % 8 === 3 && !inner) [.36, .52, .66].forEach((s, k) => { const o = pr(cloth(q.t0 + (k % 2 ? .24 : 0), s)); g.fillStyle = 'rgba(200,146,62,.85)'; g.beginPath(); g.arc(o[0], o[1], S * .0042, 0, T); g.fill(); });
    seg(6, 7, col([120, 14, 32], [196, 30, 56], l)); seg(7, 8, col([150, 102, 38], [246, 208, 122], l)); seg(8, 9, col([112, 12, 30], [186, 24, 50], l));
  };
  strips.filter((q) => q.z < 0).sort((a, b) => a.z - b.z).forEach((q) => strip(q, true));

  const legs = [1, -1].map((s) => {
    const up = (s > 0 ? p.fr : p.fl) * .055, cr = p.cross * s > 0 ? Math.abs(p.cross) : 0, st = (p.step || 0) * s * .03;
    const x = s * mix(.04, -.022, cr), z = mix(.01, -.06, cr) + st, y = .03 + up + cr * .012 + Math.max(0, st);
    return { s, hip: [s * .04, .5, 0], knee: [s * .05 + (x - s * .04) * .5, .28 + up * .5, .03 + up * .6 + z * .4], ank: [x, y + .02, z], toe: [x + s * mix(.03, -.012, cr), y - .018 - cr * .012, z + mix(.055, .02, cr)], cr, z: z };
  }).sort((a, b) => W(a.ank)[2] - W(b.ank)[2]);
  legs.forEach((q) => {
    const a = W(q.hip); let k = W(q.knee), n1 = W(q.ank), t = W(q.toe);
    if (p.steps) { // planted foot: ankle from the staircase, knee bent between hip and ankle
      const f = p.steps[q.s], w = p.planted, sx = q.s * .02, A = [cx + (f.x + sx - .012) * S, fy - (f.y + .032 + (q.s > 0 ? .008 : 0) + f.pitch * .012) * S], to = [A[0] + (.05 - f.pitch * .012) * S, A[1] + (.018 + f.pitch * .026) * S];
      const lp = (u, v) => [mix(u[0], v[0], w), mix(u[1], v[1], w), u[2]]; n1 = lp(n1, A); t = lp(t, to);
      const dx = n1[0] - a[0], dy = n1[1] - a[1], d = Math.hypot(dx, dy) || 1, half = .245 * S, bend = Math.sqrt(Math.max(0, half * half - d * d / 4)); const ky = a[1] + dy / 2 - dx / d * bend, u = cl((yw - (fy - ky) / S) / (yw - yh)), edge = rw + (R - rw) * Math.pow(u, 1.12) + Math.pow(u, 1.25) * Math.max(0, lead.x - .1) + Math.sin(u * Math.PI) * .045 * knee - .045;
      k = lp(k, [Math.min(a[0] + dx / 2 + dy / d * Math.min(bend, .09 * S), cx + edge * S), ky]);
    }
    cap(a, k, .04, .032, '#8d1226'); cap(k, n1, .031, .02, red);
    cap(n1, t, .0165, .012, skin); g.fillStyle = '#b3172f'; g.beginPath(); g.ellipse(t[0], t[1] + S * .004, S * .011, S * .007, 0, 0, T); g.fill();
    const dx = k[0] - n1[0], dy = k[1] - n1[1], dl = Math.hypot(dx, dy) || 1;
    for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) { const o = .008 + r * .0125, wx = c * .0105 * (1 + r * .08); g.fillStyle = (r + c) % 2 ? '#f0c56d' : '#c18d38'; g.beginPath(); g.arc(n1[0] + dx / dl * o * S - dy / dl * wx * S, n1[1] + dy / dl * o * S + dx / dl * wx * S + Math.abs(c) * -.0006 * S, S * .0068, 0, T); g.fill(); }
  });

  const headY = p.tilt, arm = (s) => {
    const d = s > 0 ? p.r : p.l, sh = [s * .083, .806, 0], ad = (q, v, l) => [q[0] + v[0] * s * l, q[1] + v[1] * l, q[2] + v[2] * l];
    const el = ad(sh, d[0], .138), wr = ad(el, d[1], .126), ha = ad(wr, d[2], .05), th = ad(wr, [d[2][0] * .3 - .5, d[2][1] * .5 + .35, d[2][2] + .5], .028);
    return { s, sh: W(sh), el: W(el), wr: W(wr), ha: W(ha), th: W(th), z: (rot(el, yaw)[2] + rot(wr, yaw)[2]) / 2 };
  };
  const drawArm = (a) => {
    const cq = [2 * a.el[0] - (a.sh[0] + a.wr[0]) / 2, 2 * a.el[1] - (a.sh[1] + a.wr[1]) / 2], k = .72, qx = mix(a.el[0], cq[0], k), qy = mix(a.el[1], cq[1], k);
    const bz = (t) => [(1 - t) * (1 - t) * a.sh[0] + 2 * t * (1 - t) * qx + t * t * a.wr[0], (1 - t) * (1 - t) * a.sh[1] + 2 * t * (1 - t) * qy + t * t * a.wr[1]];
    const tube = (t0, t1, w0, w1, c) => { const n = 14; let L1 = [], R1 = []; for (let i = 0; i <= n; i++) { const t = mix(t0, t1, i / n), q = bz(t), o = bz(Math.min(1, t + .02)), z = bz(Math.max(0, t - .02)), l = Math.hypot(o[0] - z[0], o[1] - z[1]) || 1, w = mix(w0, w1, i / n) * S, nx = -(o[1] - z[1]) / l * w, ny = (o[0] - z[0]) / l * w; L1.push([q[0] + nx, q[1] + ny]); R1.push([q[0] - nx, q[1] - ny]); } g.beginPath(); L1.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); R1.reverse().forEach((q) => g.lineTo(q[0], q[1])); g.closePath(); g.fillStyle = c; g.fill(); return L1; };
    g.fillStyle = '#f3e6cc'; g.beginPath(); g.arc(a.sh[0], a.sh[1], S * .0265, 0, T); g.fill();
    tube(0, 1, .0268, .0168, '#f7ecd6'); tube(.02, .97, .009, .006, 'rgba(255,252,244,.55)');
    { const e = tube(0, 1, .0268, .0168, 'rgba(0,0,0,0)'); g.beginPath(); e.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.lineWidth = S * .0045; g.strokeStyle = 'rgba(150,112,74,.6)'; g.stroke(); }
    tube(.84, 1, .0188, .0178, red); tube(.89, .92, .0192, .019, gold); tube(.97, 1, .0186, .0182, gold);
    const hx = a.ha[0] - a.wr[0], hy = a.ha[1] - a.wr[1], hl = Math.hypot(hx, hy) || 1, ux = hx / hl, uy = hy / hl, len = Math.max(hl, S * .026);
    const at = (k, o) => [a.wr[0] + ux * len * k - uy * o * S, a.wr[1] + uy * len * k + ux * o * S];
    cap(a.wr, at(.45, 0), .0125, .0135, skin);
    [-.0095, -.003, .0035, .0095].forEach((o, i) => { const q = at(1.02 - Math.abs(i - 1.4) * .1, o * 1.35), b = at(.5, o); cap(b, q, .0048, .0034, skin); g.fillStyle = '#a5122a'; g.beginPath(); g.arc(q[0], q[1], S * .0037, 0, T); g.fill(); });
    cap(at(.2, a.s * -.008), a.th, .0052, .0036, skin);
  };
  const arms = [arm(1), arm(-1)]; arms.filter((a) => a.z < -.012).forEach(drawArm);

  const back = rot([0, 0, -1], yaw + p.turn), fly = spin * 1.0; const plait = () => {
    const pts = []; for (let i = 0; i <= 15; i++) { const u = i / 15, an = yaw + Math.PI - fly * u * 1.5, r = .055 + open * .3 * u * u + .012 * Math.sin(u * 3); pts.push(pr([r * Math.sin(an) + lean([0, .85, 0])[0] * (1 - u) + lean([0, .6, 0])[0] * u, .875 - u * mix(.36, .2, open), r * Math.cos(an)])); }
    for (let i = 15; i >= 0; i--) { const q = pts[i], w = mix(.021, .009, i / 15); g.fillStyle = i > 12 ? (i % 2 ? gold : red) : hair; g.beginPath(); g.ellipse(q[0], q[1], S * w, S * w * 1.15, 0, 0, T); g.fill(); g.lineWidth = S * .0028; g.strokeStyle = rim; g.beginPath(); g.ellipse(q[0], q[1], S * w * .9, S * w, 0, -.9, .9); g.stroke(); if (i < 13 && i % 3 === 1) { g.fillStyle = '#fbf5ea'; g.beginPath(); g.arc(q[0] - S * .008, q[1], S * .0042, 0, T); g.arc(q[0] + S * .008, q[1], S * .0042, 0, T); g.fill(); } }
  };
  if (back[2] < 0) plait();

  const ring = (y, rx, rz, a) => { const q = lean([0, y, 0]); return pr([q[0] + rx * Math.cos(a) * Math.hypot(Math.cos(yaw), Math.sin(yaw) * .72), y, rz * Math.sin(a)]); };
  const B = [[.655, .062], [.70, .064], [.75, .073], [.79, .083], [.815, .082], [.832, .05], [.84, .027]];
  g.beginPath(); B.forEach(([y, r], i) => { const q = ring(y, r, .04, Math.PI); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); B.slice().reverse().forEach(([y, r]) => { const q = ring(y, r, .04, 0); g.lineTo(q[0], q[1]); }); g.closePath();
  const c0 = ring(.75, .075, 0, Math.PI), c1 = ring(.75, .075, 0, 0), G = g.createLinearGradient(c0[0], 0, c1[0], 0); G.addColorStop(0, '#d9c29d'); G.addColorStop(.35, '#fbf1dd'); G.addColorStop(.7, '#f1e2c4'); G.addColorStop(1, '#c3a67e'); g.fillStyle = G; g.fill();

  strips.filter((q) => q.z >= 0).sort((a, b) => a.z - b.z).forEach((q) => strip(q, false));

  const belt = (y, r, w, c) => { g.beginPath(); for (let i = 0; i <= 12; i++) { const q = ring(y, r, .045, i / 12 * Math.PI); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } g.lineWidth = w * S; g.strokeStyle = c; g.stroke(); };
  g.lineCap = 'butt'; belt(.664, .0645, .024, red); belt(.6745, .0645, .004, gold); belt(.6535, .0655, .004, gold); g.lineCap = 'round';

  const face = Math.cos(yaw), on = (x, y, z) => W([x, y, z]);
  if (face > .05) { g.beginPath(); for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI, q = on(Math.cos(a) * .034, .838 - Math.sin(a) * .036, .045); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } g.closePath(); g.fillStyle = skin; g.fill(); g.lineWidth = S * .0055; g.strokeStyle = gold; g.stroke(); }
  const sash = (o, w, c) => { g.beginPath(); let k = 0; for (let i = 0; i <= 40; i++) { const a = i / 40 * T, x = Math.cos(a), z = Math.sin(a), q3 = [x * .079, .738 + x * .082 + o, z * .05], q = rot(q3, yaw); if (q[2] < -.004) { k = 0; continue; } const v = W(q3); g[k ? 'lineTo' : 'moveTo'](v[0], v[1]); k = 1; } g.lineWidth = w * S; g.strokeStyle = c; g.stroke(); };
  g.lineCap = 'butt'; sash(0, .044, '#a8142c'); sash(.006, .012, '#c62a45'); sash(.0225, .0045, gold); sash(-.0225, .0045, gold); g.lineCap = 'round';

  const tail = () => { const l = [], r = []; for (let i = 0; i <= 12; i++) { const u = i / 12, a = yaw - Math.PI / 2 - spin * u * 1.25, rad = .07 + u * mix(.075, .36, open), y = .68 - u * mix(.36, .16, open), w = .012 + u * .034 + .006 * Math.sin(u * 7), q = lean([0, y, 0])[0]; l.push(pr([rad * Math.sin(a - .12) + q, y + w * open * .8, rad * Math.cos(a)])); r.push(pr([rad * Math.sin(a) + q + w * (1 - open), y - w * open * .8, rad * Math.cos(a) + w])); }
    g.beginPath(); l.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); r.slice().reverse().forEach((q) => g.lineTo(q[0], q[1])); g.closePath(); g.fillStyle = '#b3172f'; g.fill(); g.lineWidth = S * .005; g.strokeStyle = gold; g.stroke(); };
  tail();
  if (back[2] >= 0) plait();

  const hc = lean([0, .918, 0]), hy = yaw + p.turn * (1 - open), tl = p.tilt, nk = W([0, .835, 0]), hq = pr([hc[0] + tl * .035, .925, 0]);
  cap(nk, [mix(nk[0], hq[0], .7), mix(nk[1], hq[1], .7)], .0215, .02, skinD);
  g.save(); g.translate(hq[0], hq[1]); g.rotate(tl); const r = S * .0655, fx = Math.cos(hy), hs = (lo, la) => [Math.sin(hy + lo) * Math.cos(la) * r * .93, -Math.sin(la) * r * 1.16, Math.cos(hy + lo) * Math.cos(la)];
  if (fx > -.1) for (let i = 0; i <= 12; i++) { const t = -Math.PI * (.02 + .96 * i / 12), w = Math.sin(hy) * r * -.35; g.fillStyle = i % 2 ? '#fffaf0' : '#efe2c8'; g.beginPath(); g.arc(Math.cos(t) * r * 1.0 + w, Math.sin(t) * r * 1.02 - r * .3, r * .15, 0, T); g.fill(); }
  g.fillStyle = hair; g.beginPath(); g.ellipse(0, -r * .1, r * 1.04, r * 1.14, 0, 0, T); g.fill(); g.lineWidth = r * .06; g.strokeStyle = rim; g.beginPath(); g.ellipse(0, -r * .1, r * 1.0, r * 1.1, 0, -Math.PI * .92, -Math.PI * .08); g.stroke();
  if (fx <= -.1) { const w = Math.sin(hy) * r * .3; for (let i = 0; i <= 9; i++) { const t = Math.PI * (.08 + .84 * i / 9); g.fillStyle = i % 2 ? '#fffaf0' : '#efe2c8'; g.beginPath(); g.arc(Math.cos(t) * r * .72 - w, Math.sin(t) * r * .5 + r * .05, r * .14, 0, T); g.fill(); } }
  if (fx > -.35) {
    const off = Math.sin(hy) * r * .3, w = r * .86 * mix(.6, 1, cl(fx + .2)); // face
    g.fillStyle = skin; g.beginPath(); g.moveTo(off - w, -r * .25); g.bezierCurveTo(off - w * 1.06, r * .52, off - w * .56, r * 1.0, off, r * 1.04); g.bezierCurveTo(off + w * .56, r * 1.0, off + w * 1.06, r * .52, off + w, -r * .25); g.bezierCurveTo(off + w * .9, -r * .92, off - w * .9, -r * .92, off - w, -r * .25); g.fill();

    const pt = hs(0, 1.05), pl = hs(0, .62); g.fillStyle = hair; g.beginPath(); g.moveTo(off - w * 1.12, r * .12); g.bezierCurveTo(off - w * 1.02, -r * .5, pl[0] - r * .3, -r * .72, pl[0], -r * .8); g.bezierCurveTo(pl[0] + r * .3, -r * .72, off + w * 1.02, -r * .5, off + w * 1.12, r * .12); g.lineTo(off + w * 1.2, -r * .6); g.bezierCurveTo(off + w * .8, -r * 1.5, off - w * .8, -r * 1.5, off - w * 1.2, -r * .6); g.closePath(); g.fill();
    g.lineCap = 'round';
    if (fx > .15) {
      const e = .45, sq = (lo) => cl(Math.cos(hy + lo));
      [-1, 1].forEach((s) => { const c = hs(s * e, -.08), k = sq(s * e); if (c[2] < .12) return;
        g.save(); g.translate(c[0], c[1]); g.scale(Math.max(.25, k), 1); g.rotate(s * -.05);
        g.fillStyle = '#fffaf2'; g.beginPath(); g.moveTo(-r * .235, r * .03); g.quadraticCurveTo(0, -r * .3, r * .235, r * .03); g.quadraticCurveTo(0, r * .2, -r * .235, r * .03); g.fill();
        g.fillStyle = '#2a120c'; g.beginPath(); g.arc(-s * r * .015, -r * .02, r * .128, 0, T); g.fill(); g.fillStyle = '#6b3520'; g.beginPath(); g.arc(-s * r * .015, r * .02, r * .07, 0, T); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-s * r * .015 - r * .045, -r * .07, r * .043, 0, T); g.fill();
        g.strokeStyle = '#1b0b0d'; g.lineWidth = r * .066; g.beginPath(); g.moveTo(-s * r * .245, r * .04); g.quadraticCurveTo(0, -r * .32, s * r * .25, r * .01); g.lineTo(s * r * .34, -r * .06); g.stroke();
        g.lineWidth = r * .026; g.beginPath(); g.moveTo(-s * r * .2, r * .07); g.quadraticCurveTo(0, r * .2, s * r * .25, r * .02); g.stroke();
        g.lineWidth = r * .052; g.strokeStyle = '#3a1c18'; g.beginPath(); g.moveTo(-s * r * .22, -r * .36); g.quadraticCurveTo(s * r * .04, -r * .53, s * r * .33, -r * .36); g.stroke(); g.restore(); });
      const nb = hs(0, -.32), nt = hs(.07, -.12); g.strokeStyle = '#94582f'; g.lineWidth = r * .05; g.beginPath(); g.moveTo(nb[0] - r * .08, nb[1] + r * .02); g.quadraticCurveTo(nb[0], nb[1] + r * .09, nb[0] + r * .09, nb[1] + r * .01); g.stroke();
      const m0 = hs(-.32, -.56), m1 = hs(.32, -.56), mm = hs(0, -.62); g.fillStyle = '#8f1626'; g.beginPath(); g.moveTo(m0[0], m0[1]); g.quadraticCurveTo(mm[0], mm[1] + r * .03, m1[0], m1[1]); g.quadraticCurveTo(mm[0], mm[1] + r * .42, m0[0], m0[1]); g.fill();
      g.fillStyle = '#fffaf4'; g.beginPath(); g.moveTo(mix(m0[0], m1[0], .1), mix(m0[1], m1[1], .1) + r * .015); g.quadraticCurveTo(mm[0], mm[1] + r * .05, mix(m0[0], m1[0], .9), mix(m0[1], m1[1], .9) + r * .015); g.quadraticCurveTo(mm[0], mm[1] + r * .2, mix(m0[0], m1[0], .1), mix(m0[1], m1[1], .1) + r * .015); g.fill();
      g.strokeStyle = '#a3202f'; g.lineWidth = r * .045; g.beginPath(); g.moveTo(m0[0] - r * .03, m0[1] - r * .02); g.quadraticCurveTo(mm[0], mm[1] + r * .02, m1[0] + r * .03, m1[1] - r * .02); g.stroke();
      [-1, 1].forEach((s) => { const c = hs(s * .62, -.42); if (c[2] < .2) return; const q = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], r * .26); q.addColorStop(0, 'rgba(214,92,78,.42)'); q.addColorStop(1, 'rgba(214,92,78,0)'); g.fillStyle = q; g.beginPath(); g.arc(c[0], c[1], r * .26, 0, T); g.fill(); });
      const bi = hs(0, .2); g.fillStyle = '#b3172f'; g.beginPath(); g.arc(bi[0], bi[1], r * .068, 0, T); g.fill();
      const ti = hs(0, .47); g.strokeStyle = gold; g.lineWidth = r * .045; g.beginPath(); g.moveTo(pt[0], pt[1]); g.lineTo(ti[0], ti[1]); g.stroke(); g.fillStyle = gold; g.beginPath(); g.arc(ti[0], ti[1] - r * .02, r * .088, 0, T); g.fill(); g.fillStyle = '#b3172f'; g.beginPath(); g.arc(ti[0], ti[1] - r * .02, r * .04, 0, T); g.fill();
    }
  } else { g.strokeStyle = '#3a2226'; g.lineWidth = r * .05; g.beginPath(); g.moveTo(0, -r * 1.2); g.lineTo(0, r * .5); g.stroke(); }
  [-1, 1].forEach((s) => { const c = hs(s * 1.36, -.2); if (c[2] < -.25) return; g.save(); g.translate(c[0] * 1.03, c[1] + r * .16); g.rotate(-tl + spin * .5); g.fillStyle = gold; g.beginPath(); g.arc(0, 0, r * .085, 0, T); g.fill(); g.beginPath(); g.moveTo(-r * .16, r * .32); g.quadraticCurveTo(-r * .14, r * .1, 0, r * .08); g.quadraticCurveTo(r * .14, r * .1, r * .16, r * .32); g.closePath(); g.fill(); g.fillStyle = '#b3172f'; g.beginPath(); g.arc(0, r * .36, r * .045, 0, T); g.fill(); g.restore(); });
  g.restore();
  arms.filter((a) => a.z >= -.012).forEach(drawArm);
};

girlRef = (el) => {
  if (!el) { document.removeEventListener('scroll', this.onScroll, true); window.removeEventListener('resize', this.seat); if (this.watch) this.watch.disconnect(); cancelAnimationFrame(this.raf); this.raf = 0; this.girl = null; return; }
  if (this.girl === el) return;
  this.girl = el; this.page = el.parentElement;
  document.addEventListener('scroll', this.onScroll, true); window.addEventListener('resize', this.seat);
  this.watch = new ResizeObserver(() => this.seat()); this.watch.observe(this.page);
  this.seat();
};
beat = 0; goal = 0; pace = 0; fade = 0; spot = null; u = 99; stride = 0; hold = 0; raf = 0;
frame = () => {
  const p = this.page, r = p.getBoundingClientRect(), k = r.width / p.offsetWidth || 1, b = this.box || document.scrollingElement, H = p.offsetHeight;
  const vh = b ? Math.min(H, b.clientHeight) : H, top = this.box && this.box !== document.scrollingElement ? (this.box.getBoundingClientRect().top - r.top) / k : -r.top / k;
  return { k, r, H, y: Math.max(0, top), h: vh, whole: vh > H * .6 };
};
seat = () => {
  const p = this.page; if (!p || !p.offsetWidth) return;
  const w = p.offsetWidth; this.w = w; this.phone = w <= 760;
  this.F = this.phone ? 118 : Math.max(112, Math.min(186, w * .128)); // her height
  this.cw = Math.round(this.F * 1.12); this.ch = Math.round(this.F * 1.5);
  const c = this.girl, d = Math.min(3, (window.devicePixelRatio || 1) * 1.5); c.width = Math.round(this.cw * d); c.height = Math.round(this.ch * d); this.d = d;
  c.style.width = this.cw + 'px'; c.style.height = this.ch + 'px';
  const f = this.frame(); this.spot = this.choose(f); this.fade = this.spot === 'none' ? 0 : 1;
  this.put(f); this.wake();
};
offset = (e, f) => { const b = e.getBoundingClientRect(); return { t: (b.top - f.r.top) / f.k, b: (b.bottom - f.r.top) / f.k, l: (b.left - f.r.left) / f.k, r: (b.right - f.r.left) / f.k }; };

route = (f) => {
  const L = [...this.stairs.children].map((e) => this.offset(e, f)), X = L.map((e, i) => this.phone ? e.l + (i < 6 ? (L[i + 1].l - e.l) / 2 : (e.l - L[i - 1].l) / 2 + 22) : (e.l + e.r) / 2);
  const m = this.phone ? 1 : Math.max(1, 2 * Math.round(((X[6] - X[0]) / 6 / (this.F * .37) - 1) / 2) + 1);
  return { L, X, m, K: 6 * m, end: 6 * m + .6 };
};
smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
gait = (R, u) => {
  const { X, L, m, K } = R, e = this.smooth, top = (j) => L[Math.max(0, Math.min(6, Math.round(j / m)))].t, at = (j) => { const v = Math.max(0, Math.min(6, j / m)), i = Math.min(5, Math.floor(v)); return X[i] + (X[i + 1] - X[i]) * (v - i); };

  let b = u; if (u < 1) { const t = Math.max(0, (u + .3) / 1.3); b = 1.3 * (t * t * t - t * t) + 3 * t * t - 2 * t * t * t; } if (u > K - 1) { const t = Math.min(1, (u - K + 1) / 1.6); b = K - 1 + 1.6 * (t * t * t - 2 * t * t + t) + 3 * t * t - 2 * t * t * t; }
  const j = Math.floor(u + .55), q = e((u - j + .55) / .9), y = top(j - 1) + (top(j) - top(j - 1)) * q, x = at(b);
  const foot = (odd) => { // planted from j - .5 to j + .7, then swings two places on
    let n = 2 * Math.floor((u + .5 - odd) / 2) + odd; const a = Math.max(0, n), c = Math.min(K, n + 2), t = Math.max(0, Math.min(1, (u - n - .7) / .8)), go = c > a ? t : 0;
    const fx = at(a) + (at(c) - at(a)) * e(go), y0 = top(a), y1 = top(c), rise = e(Math.min(1, go * 1.5));
    return { x: (fx - x) / this.F, y: (y - (y0 + (y1 - y0) * rise)) / this.F + Math.sin(go * Math.PI) * .04, pitch: go > 0 && go < 1 ? Math.sin(Math.min(1, go * 1.3) * Math.PI) * (go < .5 ? 1 : .5) : 0 };
  };
  const steps = { 1: foot(1), '-1': foot(0) }, moving = Math.min(1, Math.max(0, (u + .3) / 1.3), Math.max(0, (K + .6 - u) / 1.6));
  return { x, y: y - Math.sin((u + .2) * Math.PI * 2) * this.F * .004 * moving, steps, knee: Math.max(0, steps[1].y, steps['-1'].y) / .2, moving };
};
slots = (f) => { const q = (s) => this.page.querySelector(s), t = this.offset(q('#teacher'), f), h = this.offset(q('#trial h2'), f); return [[this.w * .8, t.b - 26], [this.w * .83, h.b + 4]]; };
choose = (f) => {
  if (f.whole) return 'stairs';
  const a = this.offset(this.stairs, f), low = f.y + f.h;
  if (this.phone) { if (low > a.b - 24 && f.y < a.t - 30) return 'stairs'; const s = this.slots(f), i = s.findIndex((q) => q[1] < low - 12 && q[1] - this.F > f.y - 40); return i < 0 ? 'none' : i; }
  return low > a.b - 24 && f.y < a.t - this.F * .55 ? 'stairs' : 'side';
};
put = (f) => {
  const c = this.girl, foot = this.ch - this.F * .24, half = this.cw / 2, st = c.style; let x, y, fixed = false, walk = null;
  if (this.spot === 'stairs') {
    const R = this.route(f); walk = this.gait(R, Math.min(this.u, R.end)); x = walk.x; y = walk.y + 3;
  } else if (typeof this.spot === 'number') { const q = this.slots(f)[this.spot]; x = q[0]; y = q[1]; }
  else { fixed = !f.whole && !(this.box && this.box !== document.scrollingElement && f.k !== 1); x = this.w - half - 8; y = f.y + f.h - 14; }
  st.position = fixed ? 'fixed' : 'absolute'; const ox = fixed ? 0 : x - half - Math.floor(x - half), oy = fixed ? 0 : y - foot - Math.floor(y - foot); st.left = fixed ? 'auto' : Math.floor(x - half) + 'px'; st.right = fixed ? '8px' : 'auto';
  st.top = fixed ? 'auto' : Math.floor(y - foot) + 'px'; st.bottom = fixed ? (14 - (this.ch - foot)) + 'px' : 'auto'; st.opacity = this.fade;
  const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(this.d, 0, 0, this.d, 0, 0);
  if (this.fade <= 0) return;
  const last = !f.whole && f.y + f.h > f.H - 260, w = walk && !f.whole ? this.smooth(this.stride) : 0;
  let p = f.whole ? this.restAt(1) : this.phrase(this.beat);
  if (w > 0) { const q = this.blend(this.poses.walkA, this.poses.walkB, .5 - .5 * Math.cos(this.u * Math.PI)); p = this.blend(p, q, w); p.yaw = .62 * w; p.whirl = 0; p.steps = walk.steps; p.planted = w; p.knee = Math.min(1, walk.knee) * w; p.trail = .05 * walk.moving * w; }
  this.bow = (this.bow || 0) + ((last ? 1 : 0) - (this.bow || 0)) * .12; if (this.bow > .01 && !(p.whirl)) { const q = this.blend(p, this.poses.pray, Math.min(1, this.bow)); q.yaw = p.yaw; q.whirl = p.whirl; q.step = p.step; p = q; }
  this.last = last; this.figure(g, half + ox, foot + oy, this.F, p);
};
wake = () => { if (!this.raf && this.girl && !this.still()) { this.then = 0; this.raf = requestAnimationFrame(this.dance); } };
dance = (now) => {
  this.raf = 0; if (!this.girl) return;
  const dt = Math.min(.05, this.then ? (now - this.then) / 1000 : .016); this.then = now;
  const f = this.frame(), want = this.choose(f); let busy = false;
  if (want !== this.spot) { this.fade -= dt * 5; busy = true; if (this.fade <= 0) { this.fade = 0; this.spot = want; if (want === 'stairs') { const again = f.y + f.h * .5 > this.offset(this.stairs, f).b; this.u = again ? 99 : -.3; this.stride = 0; this.hold = .35; this.beat = this.goal = 1; this.pace = 0; } } }
  else if (want !== 'none' && this.fade < 1) { this.fade = Math.min(1, this.fade + dt * 5); busy = true; }

  const end = Math.ceil(this.goal - .02), aim = this.pace > .02 ? this.goal : end; this.pace *= Math.pow(.02, dt);
  if (this.pace <= .02) this.goal = end;
  const gap = Math.max(aim, this.pace > .02 ? aim : end) - this.beat;
  if (gap > .0005) { this.beat = Math.min(this.beat + Math.min(gap, dt * Math.max(.3, Math.min(.62, gap * 2.2))), end); busy = true; } if (end - this.beat < .0008) this.beat = end;
  if (this.pace > .02) busy = true;
  if (this.spot === 'stairs') {
    const R = this.route(f), on = this.u < R.end;
    if (on && this.fade >= 1) { if (this.hold > 0) this.hold -= dt; else { this.stride = Math.min(1, this.stride + dt / .7); if (this.stride > .45) this.u = Math.min(R.end, this.u + dt * (R.m > 1 ? 2.15 : 1.35)); } }
    else if (!on) this.stride = Math.max(0, this.stride - dt / 1.1);
    if (on || this.stride > 0) busy = true;
  }
  this.put(f); if (Math.abs((this.last ? 1 : 0) - (this.bow || 0)) > .02) busy = true;
  if (busy) this.raf = requestAnimationFrame(this.dance);
};
onScroll = (e) => {
  const d = this.girl; if (!d) return;
  const box = e.target === document ? document.scrollingElement : e.target;
  if (!box || !box.contains(d)) return;
  this.box = box; const y = box.scrollTop, dy = this.from === undefined ? 0 : Math.abs(y - this.from); this.from = y;
  if (this.still()) { const f = this.frame(); this.spot = this.choose(f); this.fade = this.spot === 'none' ? 0 : 1; this.u = 99; this.stride = 0; this.put(f); return; }
  this.climb(box.clientHeight);
  if (!(this.spot === 'stairs' && (this.u < 90 && this.stride > 0 || this.hold > 0))) { this.goal = Math.min(this.goal + Math.min(dy, 200) / 900, this.beat + .9); this.pace = 1; } this.wake();
};
climb = (view) => {
  const o = this.stairs; if (!o) return;
  const b = o.getBoundingClientRect(), q = (view - b.top) / b.height;
  [...o.children].forEach((li, k) => { const p = Math.max(0, Math.min(1, (q * 1.7 - k * .15) / .8)); li.style.setProperty('--t', (1 - p) * (1 - p)); });
};
renderVals() { return { heroRef: this.heroRef, toggleHero: this.toggleHero, heroLabel: this.state.paused ? 'Play' : 'Pause', menuOpen: this.state.menu, openMenu: this.openMenu, closeMenu: this.closeMenu, girlRef: this.girlRef, stairsRef: this.stairsRef }; }
}
const C=new Component(),V=C.renderVals.bind(C),panel=document.getElementById('menu');
function sync(){const v=V();panel.hidden=!v.menuOpen;document.querySelectorAll('[data-onclick=openMenu]').forEach(b=>b.setAttribute('aria-expanded',!!v.menuOpen));const p=document.querySelector('[data-onclick=toggleHero]');if(p)p.textContent=v.heroLabel}
document.querySelectorAll('[data-onclick]').forEach(e=>e.addEventListener('click',()=>V()[e.dataset.onclick]()));
document.querySelectorAll('[data-ref]').forEach(e=>V()[e.dataset.ref](e));sync();
document.addEventListener('keydown',e=>{if(e.key==='Escape')C.closeMenu()});
}
