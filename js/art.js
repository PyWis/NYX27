'use strict';
// chiesa gotica vista dall'alto: pianta a croce latina, torri campanarie con guglie, rosone, contrafforti, vetrate e cimitero
function drawChurch(g, s, lx, ly, lw, lh) {
  const side = s.side,
    vert = side === 't' || side === 'b';
  const W = vert ? lw : lh,
    H = vert ? lh : lw;
  const r = mulberry(s.L.seed ^ 77);
  const Rr = (u, v, w, h, c) => {
    u = Math.round(u);
    v = Math.round(v);
    w = Math.max(1, Math.round(w));
    h = Math.max(1, Math.round(h));
    g.fillStyle = c;
    if (side === 't') g.fillRect(lx + u, ly + v, w, h);
    else if (side === 'b') g.fillRect(lx + u, ly + lh - v - h, w, h);
    else if (side === 'l') g.fillRect(lx + v, ly + u, h, w);
    else g.fillRect(lx + lw - v - h, ly + u, h, w);
  };
  const M = (u, v) =>
    side === 't'
      ? [lx + u, ly + v]
      : side === 'b'
        ? [lx + u, ly + lh - 1 - v]
        : side === 'l'
          ? [lx + v, ly + u]
          : [lx + lw - 1 - v, ly + u];
  const spire = (u, v, sz) => {
    sz = Math.round(sz);
    for (let i = 0; i * 2 < sz; i++) Rr(u + i, v + i, sz - 2 * i, sz - 2 * i, i % 2 ? '#4a4466' : '#2e2a40');
    for (let i = 0; i < sz; i++) {
      Rr(u + i, v + i, 1, 1, '#1a1726');
      Rr(u + sz - 1 - i, v + i, 1, 1, '#1a1726');
    }
    Rr(u + sz / 2 - 0.5, v + sz / 2 - 0.5, 1, 1, '#ffd27a');
    Rr(u, v, 1, 1, '#9a8fbe');
    Rr(u + sz - 1, v, 1, 1, '#9a8fbe');
    Rr(u, v + sz - 1, 1, 1, '#9a8fbe');
    Rr(u + sz - 1, v + sz - 1, 1, 1, '#9a8fbe');
  };
  Rr(0, 0, W, H, '#18201b');
  for (let i = 0; i < (W * H) / 8; i++) Rr(r() * W, r() * H, 1, 1, pickR(r, ['#1f2a22', '#141a16', '#24301f']));
  for (let i = 0; i < (W * H) / 110; i++) {
    const u = 2 + r() * (W - 6),
      v = 4 + r() * (H - 8);
    Rr(u + 1, v + 1, 2, 3, '#0c0f0d');
    Rr(u, v, 2, 3, '#7d7a8a');
    Rr(u, v, 2, 1, '#a09cae');
  }
  for (let i = 0; i < (W * H) / 500; i++) {
    const u = 3 + r() * (W - 6),
      v = 3 + r() * (H - 6);
    Rr(u, v, 1, 3, '#2a2018');
    Rr(u - 1, v, 3, 1, '#2a2018');
  }
  const nw = clamp(Math.round(W * 0.36), 8, 28),
    x0 = Math.round((W - nw) / 2),
    v0 = Math.round(Math.min(11, H * 0.22)),
    vEnd = Math.round(H - Math.max(5, nw * 0.5) - 1);
  Rr(x0 + nw / 2 - 2, 0, 4, v0, '#5a5466');
  for (let v = v0 + 3; v < vEnd - 2; v += 6) {
    Rr(x0 - 3, v, 3, 2, '#4a4560');
    Rr(x0 + nw, v, 3, 2, '#3a3550');
    Rr(x0 - 4, v + 2, 4, 1, '#0c0a12');
    Rr(x0 + nw, v + 2, 4, 1, '#0c0a12');
  }
  Rr(x0, v0, nw / 2, vEnd - v0, '#3e3858');
  Rr(x0 + nw / 2, v0, nw - nw / 2, vEnd - v0, '#2b2640');
  for (let v = v0; v < vEnd; v += 3) Rr(x0, v, nw, 1, '#24203a');
  Rr(x0 + nw / 2, v0, 1, vEnd - v0, '#8a7fae');
  for (let v = v0 + 5; v < vEnd - 2; v += 6) {
    const c = pickR(r, ['#ff4d6d', '#3a7bff', '#ffd27a', '#a66bff']);
    Rr(x0, v, 1, 2, c);
    Rr(x0 + nw - 1, v, 1, 2, c);
  }
  const tv = v0 + (vEnd - v0) * 0.58,
    tw = Math.min(W - 4, nw * 2.4),
    tt = Math.max(6, nw * 0.7);
  Rr((W - tw) / 2, tv, tw, tt / 2, '#3e3858');
  Rr((W - tw) / 2, tv + tt / 2, tw, tt / 2, '#2b2640');
  Rr((W - tw) / 2, tv + tt / 2, tw, 1, '#8a7fae');
  Rr((W - tw) / 2, tv, 1, tt, '#ff4d6d');
  Rr((W + tw) / 2 - 1, tv, 1, tt, '#3a7bff');
  const ar = nw / 2;
  for (let dv = 0; dv < ar; dv++) {
    const w = Math.round(2 * Math.sqrt(ar * ar - dv * dv));
    Rr(W / 2 - w / 2, vEnd + dv, w, 1, dv % 3 ? '#2b2640' : '#3e3858');
  }
  const cs = Math.max(5, nw * 0.55);
  spire(W / 2 - cs / 2, tv + tt / 2 - cs / 2, cs);
  const ts = Math.max(5, Math.round(nw * 0.42));
  spire(x0 - 2, Math.max(0, v0 - ts + 3), ts);
  spire(x0 + nw - ts + 2, Math.max(0, v0 - ts + 3), ts);
  const rr2 = Math.max(2, Math.round(nw * 0.17)),
    [rx, ry] = M(W / 2, v0 + rr2 + 1);
  pc(g, rx, ry, rr2 + 1, '#1a1726');
  pc(g, rx, ry, rr2, '#7a2bff');
  if (rr2 > 2) pc(g, rx, ry, rr2 - 1, '#ff4d6d');
  pc(g, rx, ry, 1, '#ffd27a');
  Rr(x0 + nw / 2 - 4, 0, 8, 1, '#8a8698');
  Rr(x0 + nw / 2 - 3, 1, 6, 1, '#6a6678');
}
function drawShopFront(g, s, b) {
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  const T = SHOP_T[s.type];
  const L = s.L,
    lx = (L.x - b.x) * CELL + 1,
    ly = (L.y - b.y) * CELL + 1,
    lw = L.w * CELL - 2,
    lh = L.h * CELL - 2;
  const dx = s.x - b.x * CELL,
    dy = s.y - b.y * CELL;
  if (s.type === 'church') {
    drawChurch(g, s, lx, ly, lw, lh);
    return;
  }
  if (T.sp) {
    P(lx + 2, ly + 2, lw - 4 - 0, lh - 4 - 0, shade(T.c, -0.72));
    for (let i = 0; i < (lw * lh) / 40; i++)
      P(lx + 3 + ((i * 37) % (lw - 8)), ly + 3 + ((i * 53) % (lh - 8)), 1, 1, shade(T.c, -0.6));
  }
  if (s.side === 't' || s.side === 'b') {
    const y = s.side === 't' ? ly : ly + lh - 5;
    for (let x = lx; x < lx + lw; x += 3) P(x, y, 3, 5, ((x / 3) | 0) % 2 ? T.c : '#f2f2f2');
    P(lx, s.side === 't' ? y + 5 : y - 1, lw, 1, '#000');
    P(dx - 5, s.side === 't' ? y - 2 : y + 5, 10, 2, '#ffe9a8');
  } else {
    const x = s.side === 'l' ? lx : lx + lw - 5;
    for (let y = ly; y < ly + lh; y += 3) P(x, y, 5, 3, ((y / 3) | 0) % 2 ? T.c : '#f2f2f2');
    P(s.side === 'l' ? x + 5 : x - 1, ly, 1, lh, '#000');
    P(s.side === 'l' ? x - 2 : x + 5, dy - 5, 2, 10, '#ffe9a8');
  }
  const sc = T.sp ? 2 : 1,
    bs = 7 * sc + 4;
  const cx = Math.round(lx + (lw - 0) / 2 - bs / 2),
    cy = Math.round(ly + (lh - 0) / 2 - bs / 2 - (T.sp ? 5 : 0));
  P(cx - 1, cy - 1, bs, bs, '#0b0814');
  P(cx - 1, cy - 1, bs, 1, T.c);
  P(cx - 1, cy + bs - 2, bs, 1, T.c);
  P(cx - 1, cy - 1, 1, bs, T.c);
  P(cx + bs - 2, cy - 1, 1, bs, T.c);
  T.icon.forEach((row, j) => {
    for (let i = 0; i < 7; i++) if (row[i] === '1') P(cx + 1 + i * sc, cy + 1 + j * sc, sc, sc, T.c);
  });
  if (T.sp) {
    const nm = T.name;
    const tw = nm.length * 6 - 1;
    if (tw < lw - 0 - 4) {
      const tx = Math.round(lx + (lw - 0 - tw) / 2),
        ty = cy + bs + 3;
      glyphs(g, nm, tx + 1, ty + 1, 1, '#000');
      glyphs(g, nm, tx, ty, 1, T.c);
    }
  }
}
// ---------- art: textures & sprites ----------
const asph = mk(64, 64);
{
  const g = asph.getContext('2d');
  g.fillStyle = '#16121e';
  g.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 520; i++) {
    g.fillStyle = ['#1c1726', '#110e18', '#1a1522', '#201a2c'][i % 4];
    g.fillRect((Math.random() * 64) | 0, (Math.random() * 64) | 0, 1, 1);
  }
  g.fillStyle = '#0e0b14';
  let x = 10,
    y = 5;
  for (let i = 0; i < 40; i++) {
    g.fillRect(x & 63, y & 63, 1, 1);
    x += Math.random() < 0.5 ? 1 : 0;
    y += 1;
  }
  x = 40;
  y = 30;
  for (let i = 0; i < 24; i++) {
    g.fillRect(x & 63, y & 63, 1, 1);
    x += 1;
    y += Math.random() < 0.4 ? 1 : 0;
  }
}
const asphPat = ctx.createPattern(asph, 'repeat');
const glowCache = new Map();
function glowSpr(col) {
  let c = glowCache.get(col);
  if (c) return c;
  c = mk(64, 64);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  const [r, gg, b] = hx(col);
  gr.addColorStop(0, `rgba(${r},${gg},${b},1)`);
  gr.addColorStop(0.35, `rgba(${r},${gg},${b},.45)`);
  gr.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  glowCache.set(col, c);
  return c;
}
function glow(x, y, r, col, a) {
  if (a <= 0) return;
  ctx.globalAlpha = Math.min(1, a);
  ctx.drawImage(glowSpr(col), x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
const cone = mk(96, 48);
{
  const g = cone.getContext('2d');
  const gr = g.createRadialGradient(0, 24, 0, 0, 24, 96);
  gr.addColorStop(0, 'rgba(255,245,200,.9)');
  gr.addColorStop(1, 'rgba(255,245,200,0)');
  g.fillStyle = gr;
  g.beginPath();
  g.moveTo(0, 22);
  g.lineTo(96, 0);
  g.lineTo(96, 48);
  g.lineTo(0, 26);
  g.closePath();
  g.fill();
}
function bikeSprite(col, rim, rider, enemy, jacket, helm, visor) {
  const c = mk(20, 12),
    g = c.getContext('2d');
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  P(0, 5, 4, 2, '#07070a');
  P(15, 5, 5, 2, '#07070a');
  P(1, 4, 2, 1, '#2a2a30');
  P(16, 4, 3, 1, '#2a2a30');
  P(14, 3, 2, 6, '#5a5f6c');
  const dk = shade(col, -0.45),
    lt = shade(col, 0.35);
  P(3, 3, 12, 6, col);
  P(3, 3, 12, 1, lt);
  P(3, 8, 12, 1, dk);
  P(15, 4, 2, 4, col);
  P(16, 4, 1, 1, lt);
  if (rim) {
    P(3, 2, 12, 1, rim);
    P(3, 9, 12, 1, rim);
    P(17, 4, 1, 4, rim);
  }
  if (enemy) {
    P(5, 3, 2, 6, '#1b2a10');
    P(10, 3, 1, 6, '#1b2a10');
    P(12, 4, 2, 4, rim || '#a66bff');
  } else {
    P(11, 4, 2, 4, '#3cf2ff');
    P(11, 5, 2, 2, '#bffcff');
  }
  P(17, 5, 1, 2, '#fffbd0');
  P(0, 5, 1, 2, '#ff2b4a');
  P(5, 4, 5, 4, '#16131c');
  if (rider) {
    P(13, 1, 1, 10, '#8a8f9c');
    P(5, 2, 4, 8, jacket);
    P(9, 2, 4, 2, jacket);
    P(9, 8, 4, 2, jacket);
    P(12, 2, 1, 1, '#0c0c0c');
    P(12, 9, 1, 1, '#0c0c0c');
    P(6, 4, 4, 4, helm);
    P(6, 4, 4, 1, shade(helm, 0.3));
    P(9, 4, 1, 4, visor);
  }
  return c;
}
function portrait(r) {
  const c = mk(24, 24),
    g = c.getContext('2d');
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  P(0, 0, 24, 24, '#120c1e');
  for (let y = 0; y < 24; y += 2) P(0, y, 24, 1, '#170f28');
  const F = r.sex === 'DONNA';
  if (F) P(5, 5, 14, 15, r.hair);
  P(3, 18, 18, 6, shade(r.ui, -0.25));
  P(3, 18, 18, 1, shade(r.ui, 0.2));
  P(9, 17, 6, 2, '#1b1b22');
  P(10, 15, 4, 3, shade(r.skin, -0.15));
  P(7, 5, 10, 11, r.skin);
  P(16, 6, 1, 9, shade(r.skin, -0.2));
  if (F) {
    P(6, 3, 12, 4, r.hair);
    P(5, 5, 2, 13, r.hair);
    P(17, 5, 2, 13, r.hair);
    P(7, 6, 3, 1, r.hair);
  } else {
    P(7, 3, 10, 3, r.hair);
    P(6, 4, 1, 4, r.hair);
    P(17, 4, 1, 3, r.hair);
    if (r.name === 'Atlas') {
      P(7, 13, 10, 3, '#1a1010');
      P(9, 13, 6, 1, r.skin);
    }
  }
  if (r.band) {
    P(6, 6, 12, 1, r.band);
    P(17, 7, 2, 3, r.band);
  }
  P(7, 8, 10, 2, r.visor);
  P(8, 8, 2, 1, '#ffffff');
  P(7, 10, 10, 1, shade(r.skin, -0.3));
  P(10, 13, 4, 1, shade(r.skin, -0.4));
  return c;
}

// ---------- ritratti "artistici" ----------
// se esiste image/<nome>.png (es. image/sel.png) sostituisce il ritratto pixel nell'HUD e nella scelta del biker;
// image/nyx.png e' il ritratto di Nova trasformata in Nyx. Senza file resta il ritratto pixel.
const artCache = {};
function artPortrait(name) {
  const k = name.toLowerCase();
  if (k in artCache) return artCache[k];
  artCache[k] = null; // in caricamento (o assente)
  const tries = [k, k[0].toUpperCase() + k.slice(1)]; // sel.png oppure Sel.png
  const img = new Image();
  let t = 0;
  img.onload = () => (artCache[k] = fitPortrait(img));
  img.onerror = () => {
    if (++t < tries.length) img.src = 'image/' + tries[t] + '.png';
  };
  img.src = 'image/' + tries[0] + '.png';
  return null;
}
// ritaglio quadrato (centrato, un po' verso l'alto per il viso) ridotto a 24x24 dimezzando ogni volta
function fitPortrait(img) {
  const w = img.naturalWidth || img.width,
    h = img.naturalHeight || img.height;
  let s = Math.min(w, h),
    c = mk(s, s);
  c.getContext('2d').drawImage(img, (w - s) / 2, (h - s) * 0.25, s, s, 0, 0, s, s);
  while (s > 24) {
    const n = Math.max(24, Math.floor(s / 2)),
      d = mk(n, n),
      g = d.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(c, 0, 0, s, s, 0, 0, n, n);
    c = d;
    s = n;
  }
  if (s < 24) {
    const d = mk(24, 24);
    d.getContext('2d').drawImage(c, 0, 0, 24, 24);
    c = d;
  }
  return c;
}
// disegna il ritratto di un biker: quello artistico se c'e', altrimenti quello pixel; true = artistico
function drawPortrait(r, pix, x, y, nyx) {
  const a = (nyx && artPortrait('nyx')) || artPortrait(r.name);
  ctx.drawImage(a || pix, x, y);
  return !!a && (!nyx || !!artPortrait('nyx'));
}

// ---------- block rendering (cached) ----------
const bcache = new Map();
function blockCanvas(b) {
  let c = bcache.get(b);
  if (c) {
    bcache.delete(b);
    bcache.set(b, c);
    return c;
  }
  c = renderBlock(b);
  bcache.set(b, c);
  if (bcache.size > 240) bcache.delete(bcache.keys().next().value);
  return c;
}
function renderBlock(b) {
  const W = b.w * CELL,
    H = b.h * CELL,
    c = mk(W, H),
    g = c.getContext('2d'),
    r = mulberry(b.seed ^ 0x5f3);
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  P(0, 0, W, H, '#2a2438');
  g.fillStyle = '#231e30';
  for (let x = 0; x < W; x += 8) g.fillRect(x, 0, 1, H);
  for (let y = 0; y < H; y += 8) g.fillRect(0, y, W, 1);
  for (let i = 0; i < (W * H) / 40; i++) P((r() * W) | 0, (r() * H) | 0, 1, 1, r() < 0.5 ? '#352d48' : '#1d1829');
  P(0, 0, W, 1, '#51476a');
  P(0, H - 1, W, 1, '#51476a');
  P(0, 0, 1, H, '#51476a');
  P(W - 1, 0, 1, H, '#51476a');
  for (let i = 0; i < (W * H) / 500; i++) {
    const x = (r() * W) | 0,
      y = (r() * H) | 0;
    const cl = pickR(r, ['#2f6b3a', '#3d8a45', '#24502c']);
    P(x, y, 1, 1, cl);
    P(x + 1, y - 1, 1, 1, cl);
  }
  for (let i = 0; i < (W * H) / 1400; i++) {
    P((r() * W) | 0, (r() * H) | 0, 2, 1, pickR(r, ['#4a4a55', '#5c3d2e', '#3a3a7a']));
  }
  const ix = CELL,
    iy = CELL,
    iw = W - 2 * CELL,
    ih = H - 2 * CELL;
  if (b.type === 'park') drawPark(g, r, ix, iy, iw, ih);
  else if (b.type === 'garage') drawGarage(g, r, ix, iy, iw, ih, b);
  else if (b.type === 'cpark') drawCentralPark(g, r, ix, iy, iw, ih, b);
  else if (b.type === 'stadium') drawStadium(g, r, ix, iy, iw, ih, b);
  else if (b.type === 'square') {
    drawSquare(g, r, ix, iy, iw, ih, b);
    for (const L of b.lots) drawLotBase(g, L, b);
  } else
    for (const L of b.lots) {
      if (L.flat) drawLot(g, L, b);
      else drawLotBase(g, L, b);
    }
  if (b.shop && b.shop.L.flat) drawShopFront(g, b.shop, b);
  return c;
}
function drawLot(g, L, b) {
  const r = mulberry(L.seed);
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  const lx = (L.x - b.x) * CELL + 1,
    ly = (L.y - b.y) * CELL + 1,
    lw = L.w * CELL - 2,
    lh = L.h * CELL - 2,
    H = 0,
    roof = L.roof;
  P(lx + lw - H, ly, H, lh, shade(roof, -0.5));
  P(lx, ly + lh - H, lw, H, shade(roof, -0.65));
  const wc = ['#ffd27a', '#7af0ff', '#ff7ad9', '#b6ff7a'];
  if (H >= 3) {
    for (let x = lx + 2; x < lx + lw - H - 1; x += 3) if (r() < 0.4) P(x, ly + lh - H + 1, 1, H - 2, pickR(r, wc));
    for (let y = ly + 2; y < ly + lh - H - 1; y += 3) if (r() < 0.4) P(lx + lw - H + 1, y, H - 2, 1, pickR(r, wc));
  }
  const rx = lx,
    ry = ly,
    rw = lw - H,
    rh = lh - H;
  P(rx, ry, rw, rh, roof);
  P(rx, ry, rw, 1, shade(roof, 0.22));
  P(rx, ry, 1, rh, shade(roof, 0.22));
  P(rx, ry + rh - 1, rw, 1, shade(roof, -0.25));
  P(rx + rw - 1, ry, 1, rh, shade(roof, -0.25));
  const pp = shade(roof, -0.15);
  P(rx + 2, ry + 2, rw - 4, 1, pp);
  P(rx + 2, ry + rh - 3, rw - 4, 1, pp);
  P(rx + 2, ry + 2, 1, rh - 4, pp);
  P(rx + rw - 3, ry + 2, 1, rh - 4, pp);
  for (let i = 0; i < (rw * rh) / 30; i++)
    P(
      (rx + 3 + r() * (rw - 6)) | 0,
      (ry + 3 + r() * (rh - 6)) | 0,
      1,
      1,
      r() < 0.5 ? shade(roof, -0.12) : shade(roof, 0.08),
    );
  const ax = rx + 4,
    ay = ry + 4,
    aw = rw - 8,
    ah = rh - 8;
  if (aw < 8 || ah < 8) return;
  if (aw > 56 && ah > 56 && r() < 0.2) {
    const cx = (ax + aw / 2) | 0,
      cy = (ay + ah / 2) | 0;
    pc(g, cx, cy, 14, '#34323f');
    pc(g, cx, cy, 12, '#2a2833');
    P(cx - 5, cy - 6, 2, 12, '#e6e6e6');
    P(cx + 3, cy - 6, 2, 12, '#e6e6e6');
    P(cx - 3, cy - 1, 6, 2, '#e6e6e6');
    for (let a = 0; a < 16; a++)
      P(
        Math.round(cx + Math.cos((a / 16) * 6.283) * 13),
        Math.round(cy + Math.sin((a / 16) * 6.283) * 13),
        1,
        1,
        '#ffe03c',
      );
    return;
  }
  if (r() < 0.55) {
    const pw = 7,
      ph = 4;
    const cols = Math.max(1, Math.floor((aw * (0.4 + r() * 0.55)) / (pw + 1))),
      rows = Math.max(1, Math.floor((ah * (0.3 + r() * 0.45)) / (ph + 1)));
    const sx = ax + (r() < 0.5 ? 0 : Math.max(0, aw - cols * (pw + 1)));
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const px = sx + i * (pw + 1),
          py = ay + j * (ph + 1);
        P(px, py, pw, ph, '#1a2550');
        P(px, py, pw, 1, '#34529e');
        P(px + 3, py, 1, ph, '#26397a');
        if (r() < 0.12) P(px + 1, py + 1, 1, 1, '#a9c8ff');
      }
  }
  const nac = Math.floor(r() * 4);
  for (let i = 0; i < nac; i++) {
    const x = ax + ((r() * (aw - 6)) | 0),
      y = ay + ah / 2 + ((r() * (ah / 2 - 5)) | 0);
    P(x, y, 6, 5, '#5d5d6e');
    P(x, y, 6, 1, '#7c7c90');
    P(x + 2, y + 2, 2, 2, '#25252e');
    P(x + 5, y + 1, 1, 4, '#46464f');
  }
  if (r() < 0.28) {
    const w = Math.min(aw - 2, 6 + ((r() * 12) | 0)),
      h = Math.min(ah - 2, 5 + ((r() * 9) | 0));
    const x = ax + ((r() * (aw - w)) | 0),
      y = ay + ((r() * (ah - h)) | 0);
    P(x, y, w, h, '#24452c');
    for (let i = 0; i < (w * h) / 3; i++)
      P(x + ((r() * w) | 0), y + ((r() * h) | 0), 1, 1, pickR(r, ['#3f8a4a', '#5fb35a', '#2f6b3a', '#ff7ad9']));
  }
  if (r() < 0.16) {
    const x = ax + 4 + ((r() * (aw - 8)) | 0),
      y = ay + 4 + ((r() * (ah - 8)) | 0);
    pc(g, x, y, 4, '#3b2a20');
    pc(g, x, y, 3, '#6b4a32');
    P(x - 1, y - 1, 1, 1, '#8a6a4a');
  }
  if (r() < 0.3) {
    const x = ax + ((r() * aw) | 0),
      y = ay + ((r() * ah) | 0);
    P(x, y, 1, 5, '#80808c');
    P(x, y, 1, 1, '#ff3355');
  }
  if (r() < 0.3) {
    for (let i = 0; i < rh; i++)
      if (r() < 0.5) P(rx + (r() < 0.5 ? 0 : 1), ry + i, 1, 1, pickR(r, ['#2f6b3a', '#3d8a45']));
  }
}
function drawPark(g, r, ix, iy, iw, ih) {
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  P(ix, iy, iw, ih, '#1c3a26');
  for (let i = 0; i < (iw * ih) / 6; i++)
    P(ix + ((r() * iw) | 0), iy + ((r() * ih) | 0), 1, 1, pickR(r, ['#234a2f', '#163020', '#2a5636']));
  for (let i = 0; i < (iw * ih) / 250; i++)
    P(ix + ((r() * iw) | 0), iy + ((r() * ih) | 0), 1, 1, pickR(r, ['#ff7ad9', '#ffe03c', '#ffffff']));
  const cx = (ix + iw / 2) | 0,
    cy = (iy + ih / 2) | 0;
  P(ix, cy - 3, iw, 6, '#3a3226');
  P(cx - 3, iy, 6, ih, '#3a3226');
  for (let x = ix; x < ix + iw; x += 3) P(x, cy - 3, 1, 1, '#4a4030');
  pc(g, cx, cy, 8, '#2c2836');
  pc(g, cx, cy, 6, '#1d4f7a');
  pc(g, cx, cy, 2, '#7fd0ff');
  const n = Math.floor((iw * ih) / 600) + 3;
  for (let i = 0; i < n; i++) {
    const rad = 4 + ((r() * 5) | 0);
    const tx = ix + rad + 2 + ((r() * (iw - 2 * rad - 4)) | 0),
      ty = iy + rad + 2 + ((r() * (ih - 2 * rad - 4)) | 0);
    if (Math.abs(tx - cx) < rad + 5 || Math.abs(ty - cy) < rad + 5) continue;
    pc(g, tx + 2, ty + 2, rad, 'rgba(0,0,0,.35)');
    pc(g, tx, ty, rad, '#163a22');
    pc(g, tx - 1, ty - 1, rad - 2, '#22553a');
    for (let k = 0; k < rad * 2; k++)
      P(tx - rad + ((r() * rad * 2) | 0), ty - rad + ((r() * rad * 2) | 0), 1, 1, '#3c8a52');
  }
  P(cx + 10, cy - 8, 8, 3, '#5a3d22');
  P(cx - 18, cy + 5, 8, 3, '#5a3d22');
}
// ---------- Central Park: prati, sentieri, il lago e la fontana ----------
function drawCentralPark(g, r, ix, iy, iw, ih, b) {
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  const isLake = (x, y) => {
    const cx = b.x + Math.floor(x / CELL),
      cy = b.y + Math.floor(y / CELL);
    return kind[cy * MW + cx] === 8;
  };
  P(ix, iy, iw, ih, '#1c3a26');
  for (let i = 0; i < (iw * ih) / 5; i++)
    P(ix + ((r() * iw) | 0), iy + ((r() * ih) | 0), 1, 1, pickR(r, ['#234a2f', '#163020', '#2a5636', '#1f4229']));
  for (let i = 0; i < (iw * ih) / 220; i++)
    P(ix + ((r() * iw) | 0), iy + ((r() * ih) | 0), 1, 1, pickR(r, ['#ff7ad9', '#ffe03c', '#ffffff', '#9fd4ff']));
  // sentieri: anello perimetrale e due viali che si incrociano
  const path = '#3a3226',
    pe = '#4a4030';
  P(ix + 8, iy + 8, iw - 16, 5, path);
  P(ix + 8, iy + ih - 13, iw - 16, 5, path);
  P(ix + 8, iy + 8, 5, ih - 16, path);
  P(ix + iw - 13, iy + 8, 5, ih - 16, path);
  const vx = ix + ((iw * 0.3) | 0),
    hy = iy + ((ih * 0.55) | 0);
  P(vx, iy + 8, 6, ih - 16, path);
  P(ix + 8, hy, iw - 16, 6, path);
  for (let x = ix + 8; x < ix + iw - 8; x += 3) {
    P(x, iy + 8, 1, 1, pe);
    P(x, hy, 1, 1, pe);
  }
  // il lago (le celle d'acqua sono solide): riva di sabbia, acqua, riflessi
  for (let y = iy; y < iy + ih; y += CELL)
    for (let x = ix; x < ix + iw; x += CELL)
      if (isLake(x, y)) {
        P(x, y, CELL, CELL, '#1a4670');
        for (let k = 0; k < 6; k++) P(x + ((r() * 14) | 0), y + ((r() * 15) | 0), 2, 1, '#2d6aa0');
        if (!isLake(x - CELL, y)) P(x, y, 2, CELL, '#b49a6a');
        if (!isLake(x + CELL, y)) P(x + CELL - 2, y, 2, CELL, '#b49a6a');
        if (!isLake(x, y - CELL)) P(x, y, CELL, 2, '#b49a6a');
        if (!isLake(x, y + CELL)) P(x, y + CELL - 2, CELL, 2, '#b49a6a');
      }
  // barchette a remi sul lago
  for (let y = iy; y < iy + ih; y += CELL)
    for (let x = ix; x < ix + iw; x += CELL)
      if (isLake(x, y) && isLake(x + CELL, y) && isLake(x, y + CELL) && r() < 0.18) {
        P(x + 6, y + 7, 7, 3, '#6b4a32');
        P(x + 7, y + 8, 5, 1, '#c9a070');
      }
  // fontana (Bethesda) all'incrocio dei viali
  pc(g, vx + 3, hy + 3, 11, '#4a4458');
  pc(g, vx + 3, hy + 3, 9, '#1d4f7a');
  pc(g, vx + 3, hy + 3, 3, '#7fd0ff');
  P(vx + 2, hy + 2, 2, 2, '#ffffff');
  // alberi
  const n = Math.floor((iw * ih) / 380);
  for (let i = 0; i < n; i++) {
    const rad = 4 + ((r() * 5) | 0);
    const tx = ix + rad + 2 + ((r() * (iw - 2 * rad - 4)) | 0),
      ty = iy + rad + 2 + ((r() * (ih - 2 * rad - 4)) | 0);
    if (Math.abs(tx - vx - 3) < rad + 6 || Math.abs(ty - hy - 3) < rad + 6) continue;
    if (isLake(tx - rad - 3, ty) || isLake(tx + rad + 3, ty) || isLake(tx, ty - rad - 3) || isLake(tx, ty + rad + 3))
      continue;
    pc(g, tx + 2, ty + 2, rad, 'rgba(0,0,0,.35)');
    pc(g, tx, ty, rad, '#163a22');
    pc(g, tx - 1, ty - 1, rad - 2, '#22553a');
    for (let k = 0; k < rad * 2; k++)
      P(tx - rad + ((r() * rad * 2) | 0), ty - rad + ((r() * rad * 2) | 0), 1, 1, '#3c8a52');
  }
  // panchine lungo i viali
  for (let x = ix + 30; x < ix + iw - 30; x += 46) {
    P(x, hy - 4, 8, 2, '#5a3d22');
    P(x + 12, hy + 8, 8, 2, '#5a3d22');
  }
  const t = 'CENTRAL PARK',
    tw = t.length * 6 - 1;
  P(ix + 16, iy + 16, tw + 6, 11, '#0f1f14');
  glyphs(g, t, ix + 19, iy + 18, 1, '#5cff7a');
}
// ---------- Times Square: piazza pedonale, Broadway in diagonale, scalinata rossa ----------
function drawSquare(g, r, ix, iy, iw, ih, b) {
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  P(ix, iy, iw, ih, '#3a3150');
  g.fillStyle = '#433a5c';
  for (let x = ix; x < ix + iw; x += 8) g.fillRect(x, iy, 1, ih);
  for (let y = iy; y < iy + ih; y += 8) g.fillRect(ix, y, iw, 1);
  for (let i = 0; i < (iw * ih) / 30; i++)
    P(ix + ((r() * iw) | 0), iy + ((r() * ih) | 0), 1, 1, r() < 0.5 ? '#4b4166' : '#2f2842');
  // Broadway taglia la piazza in diagonale
  for (let y = iy; y < iy + ih; y++) {
    const t = (y - iy) / ih,
      x = ix + iw * 0.15 + t * iw * 0.7;
    P(x | 0, y, 26, 1, (y >> 2) % 2 ? '#51477a' : '#4b4172');
  }
  // scalinata rossa al centro della piazza
  const sw = 46,
    sh = 26,
    sx = (ix + iw / 2 - sw / 2) | 0,
    sy = (iy + ih / 2 - sh / 2) | 0;
  P(sx + 2, sy + 3, sw, sh, 'rgba(0,0,0,.4)');
  P(sx, sy, sw, sh, '#b0182a');
  for (let y = sy + 2; y < sy + sh; y += 4) P(sx, y, sw, 1, '#ff4d5a');
  P(sx, sy, sw, 1, '#ffd0d4');
  glyphs(g, 'NYX', sx + 14, sy + 10, 1, '#ffe9a0');
  // fioriere e chioschi
  for (let x = ix + 14; x < ix + iw - 14; x += 40) {
    const y = iy + 3 * CELL + 6;
    P(x, y, 10, 6, '#2a2440');
    P(x + 1, y + 1, 8, 4, '#2f6b3a');
    P(x + 3, y + 2, 2, 2, '#ff7ad9');
    const y2 = iy + ih - 3 * CELL - 12;
    P(x + 16, y2, 10, 6, '#2a2440');
    P(x + 17, y2 + 1, 8, 4, '#2f6b3a');
    P(x + 20, y2 + 2, 2, 2, '#ffe03c');
  }
  // maxischermi a terra lungo i palazzi (luce fissa, i colori cambiano di notte nella lightmap)
  for (let x = ix + 6; x < ix + iw - 30; x += 52) {
    P(x, iy + 3 * CELL + 1, 24, 3, pickR(r, NEON));
    P(x + 20, iy + ih - 3 * CELL - 4, 24, 3, pickR(r, NEON));
  }
  const t = 'TIMES SQUARE',
    tw = t.length * 6 - 1;
  glyphs(g, t, (ix + iw / 2 - tw / 2) | 0, sy + sh + 8, 1, '#ffe03c');
}
// ---------- stadio di baseball: tribune, 3 entrate, diamante ----------
function drawStadium(g, r, ix, iy, iw, ih, b) {
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  const S = 2 * CELL,
    G = STD_GATE * CELL,
    gm = Math.floor((b.h - 2 - STD_GATE) / 2) * CELL,
    gn = Math.floor((b.w - 2 - STD_GATE) / 2) * CELL;
  // tribune: file di seggiolini
  P(ix, iy, iw, ih, '#24273a');
  const rows = ['#34508e', '#2b3550', '#8a2f3f', '#2b3550'];
  for (let k = 0; k < S / 3; k++) {
    const c = rows[k % 4],
      o = 1 + k * 3;
    P(ix + o, iy + o, iw - 2 * o, 2, c);
    P(ix + o, iy + ih - o - 2, iw - 2 * o, 2, c);
    P(ix + o, iy + o, 2, ih - 2 * o, c);
    P(ix + iw - o - 2, iy + o, 2, ih - 2 * o, c);
  }
  // qualche tifoso (pochi: e' notte)
  for (let i = 0; i < (iw * ih) / 260; i++) {
    const x = ix + ((r() * iw) | 0),
      y = iy + ((r() * ih) | 0);
    if (x > ix + S && x < ix + iw - S && y > iy + S && y < iy + ih - S) continue;
    P(x, y, 1, 1, pickR(r, ['#ffd27a', '#ff7ad9', '#ffffff', '#3cf2ff']));
  }
  P(ix, iy, iw, 1, '#9fa6c8');
  P(ix, iy + ih - 1, iw, 1, '#9fa6c8');
  P(ix, iy, 1, ih, '#9fa6c8');
  P(ix + iw - 1, iy, 1, ih, '#9fa6c8');
  // campo
  const fx = ix + S,
    fy = iy + S,
    fw = iw - 2 * S,
    fh = ih - 2 * S;
  for (let x = fx; x < fx + fw; x += 12) P(x, fy, Math.min(12, fx + fw - x), fh, (x - fx) % 24 ? '#2a6e38' : '#2f7a3e');
  P(fx, fy, fw, 6, '#6b4a2e');
  P(fx, fy + fh - 6, fw, 6, '#6b4a2e');
  P(fx, fy, 6, fh, '#6b4a2e');
  P(fx + fw - 6, fy, 6, fh, '#6b4a2e');
  // diamante: casa base in basso al centro
  const hx = (fx + fw / 2) | 0,
    hy = fy + fh - 22,
    bd = 40,
    mcx = hx,
    mcy = hy - bd;
  for (let y = mcy - bd - 16; y <= hy + 14; y++)
    for (let x = hx - bd - 16; x <= hx + bd + 16; x++) {
      const m = Math.abs(x - mcx) + Math.abs(y - mcy);
      if (m <= bd + 14 && m > bd - 10) P(x, y, 1, 1, '#8a5a34');
    }
  pc(g, hx, hy, 9, '#8a5a34');
  pc(g, mcx, mcy, 6, '#8a5a34');
  P(mcx - 2, mcy, 5, 1, '#ffffff');
  // linee di foul
  for (let k = 0; k < 140; k++) {
    const a = hx - k,
      c = hx + k,
      y = hy - k;
    if (y < fy + 6) break;
    if (a > fx + 6) P(a, y, 1, 1, '#e8e8f0');
    if (c < fx + fw - 6) P(c, y, 1, 1, '#e8e8f0');
  }
  for (const [x, y] of [
    [hx, hy],
    [hx + bd, hy - bd],
    [hx, hy - 2 * bd],
    [hx - bd, hy - bd],
  ])
    P(x - 2, y - 2, 4, 4, '#ffffff');
  P(hx - 6, hy + 3, 3, 5, '#e8e8f0');
  P(hx + 4, hy + 3, 3, 5, '#e8e8f0');
  // 3 entrate (ovest, nord, est) con frecce gialle
  const gate = (x, y, w, h, lab, lx, ly) => {
    P(x, y, w, h, '#17141f');
    for (let k = 2; k < Math.max(w, h) - 2; k += 6)
      if (w > h) P(x + k, y + (h >> 1) - 1, 3, 2, '#e0c020');
      else P(x + (w >> 1) - 1, y + k, 2, 3, '#e0c020');
    glyphs(g, lab, lx, ly, 1, '#ffe03c');
  };
  gate(ix, iy + gm, S, G, 'A', ix + S + 4, iy + gm + G / 2 - 3);
  gate(ix + gn, iy, G, S, 'B', ix + gn + G / 2 - 2, iy + S + 4);
  gate(ix + iw - S, iy + gm, S, G, 'C', ix + iw - S - 9, iy + gm + G / 2 - 3);
  // torri faro agli angoli
  for (const [x, y] of [
    [ix + 6, iy + 6],
    [ix + iw - 16, iy + 6],
    [ix + 6, iy + ih - 16],
    [ix + iw - 16, iy + ih - 16],
  ]) {
    P(x, y, 10, 10, '#4a4f66');
    P(x + 1, y + 1, 8, 8, '#2c3044');
    for (let k = 0; k < 3; k++) P(x + 2 + k * 2, y + 2, 1, 6, '#fff6c8');
  }
  // tabellone sulla tribuna sud
  const t = 'NYX BALLPARK',
    tw = t.length * 6 - 1,
    tx = (ix + iw / 2 - tw / 2) | 0,
    ty = iy + ih - S + 12;
  P(tx - 4, ty - 3, tw + 8, 13, '#0b0a12');
  glyphs(g, t, tx, ty, 1, '#ffe03c');
}
function drawGarage(g, r, ix, iy, iw, ih, b) {
  const P = (x, y, w, h, cl) => {
    g.fillStyle = cl;
    g.fillRect(x, y, w, h);
  };
  P(ix, iy, iw, ih, '#1a2024');
  g.fillStyle = '#20282d';
  for (let x = ix; x < ix + iw; x += 16) g.fillRect(x, iy, 1, ih);
  for (let y = iy; y < iy + ih; y += 16) g.fillRect(ix, y, iw, 1);
  for (let i = 0; i < 6; i++) pc(g, ix + ((r() * iw) | 0), iy + ((r() * ih) | 0), 2 + ((r() * 3) | 0), '#121619');
  for (let x = ix; x < ix + iw; x += 6) {
    P(x, iy, 3, 2, '#e0c020');
    P(x, iy + ih - 2, 3, 2, '#e0c020');
  }
  for (let y = iy; y < iy + ih; y += 6) {
    P(ix, y, 2, 3, '#e0c020');
    P(ix + iw - 2, y, 2, 3, '#e0c020');
  }
  const ox = b.x * CELL,
    oy = b.y * CELL;
  for (const bay of garage.bays) {
    const x = bay.x - ox,
      y = bay.y - oy;
    g.fillStyle = '#2ab8c8';
    g.fillRect(x - 8, y - 13, 16, 1);
    g.fillRect(x - 8, y + 13, 16, 1);
    g.fillRect(x - 8, y - 13, 1, 27);
    g.fillRect(x + 7, y - 13, 1, 27);
    P(x - 3, y - 17, 6, 3, '#2e3a40');
    P(x - 1, y - 16, 2, 1, '#5cff7a');
    for (let k = 0; k < 3; k++) P(x - 6 + k * 5, y - 22, 4, 3, '#1a2550');
  }
  const t = 'NYX',
    sc = 3,
    tw = t.length * 6 * sc - sc;
  const tx = (ix + (iw - tw) / 2) | 0,
    ty = iy + ((ih * 0.525) | 0) - (ih >= 140 ? 14 : 10);
  glyphs(g, t, tx + 2, ty + 2, sc, '#3a0b3d');
  glyphs(g, t, tx, ty, sc, '#ff3df2');
  if (ih >= 140) {
    const t2 = 'RIMESSA',
      tw2 = t2.length * 6 - 1;
    glyphs(g, t2, (ix + (iw - tw2) / 2) | 0, ty + 24, 1, '#3cf2ff');
  }
}

// ---------- edifici: base a terra (nel blocco) + tetto separato (disegnato in pseudo-3D) ----------
function drawLotBase(g, L, b) {
  const lx = (L.x - b.x) * CELL + 1,
    ly = (L.y - b.y) * CELL + 1,
    lw = L.w * CELL - 2,
    lh = L.h * CELL - 2;
  g.fillStyle = 'rgba(0,0,0,.45)';
  g.fillRect(lx + 3, ly + 3, lw, lh);
  g.fillStyle = shade(L.roof, -0.62);
  g.fillRect(lx, ly, lw, lh);
}
const roofCache = new Map();
function lotRoof(L, b) {
  let c = roofCache.get(L);
  if (c) {
    roofCache.delete(L);
    roofCache.set(L, c);
    return c;
  }
  const lx = (L.x - b.x) * CELL + 1,
    ly = (L.y - b.y) * CELL + 1,
    lw = L.w * CELL - 2,
    lh = L.h * CELL - 2;
  c = mk(lw, lh);
  const g = c.getContext('2d');
  g.translate(-lx, -ly);
  drawLot(g, L, b);
  if (b.shop && b.shop.L === L) drawShopFront(g, b.shop, b);
  // finestre illuminate lungo le pareti: colori pre-scelti per lotto
  const r = mulberry(L.seed ^ 0x9e37);
  L.win = [];
  for (let i = 0; i < 24; i++)
    L.win.push(r() < 0.42 ? pickR(r, ['#ffd27a', '#7af0ff', '#ff7ad9', '#b6ff7a', '#ffe9a8']) : null);
  roofCache.set(L, c);
  if (roofCache.size > 700) roofCache.delete(roofCache.keys().next().value);
  return c;
}

// ---------- rotazioni pre-calcolate (32 angoli, campionamento nearest centrato) ----------
// evita i pixel che "ballano" ruotando sprite minuscole a runtime
const ROT_N = 32,
  rotCache = new WeakMap();
function rotSet(src) {
  let rs = rotCache.get(src);
  if (rs) return rs;
  const w = src.width,
    h = src.height,
    S = Math.ceil(Math.hypot(w, h)) + 2 + ((Math.ceil(Math.hypot(w, h)) + 2) % 2);
  const sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  rs = { S, f: [], sh: [] };
  for (let k = 0; k < ROT_N; k++) {
    const a = (k / ROT_N) * Math.PI * 2,
      ca = Math.cos(a),
      sa = Math.sin(a);
    const c = mk(S, S),
      g = c.getContext('2d'),
      id = g.createImageData(S, S),
      d = id.data;
    const s2 = mk(S, S),
      g2 = s2.getContext('2d'),
      id2 = g2.createImageData(S, S),
      d2 = id2.data;
    for (let y = 0; y < S; y++)
      for (let x = 0; x < S; x++) {
        const dx = x + 0.5 - S / 2,
          dy = y + 0.5 - S / 2;
        const sx = Math.floor(dx * ca + dy * sa + w / 2),
          sy = Math.floor(-dx * sa + dy * ca + h / 2);
        if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue;
        const si = (sy * w + sx) * 4,
          o = (y * S + x) * 4;
        if (sd[si + 3] < 10) continue;
        d[o] = sd[si];
        d[o + 1] = sd[si + 1];
        d[o + 2] = sd[si + 2];
        d[o + 3] = sd[si + 3];
        d2[o + 3] = 255;
      }
    g.putImageData(id, 0, 0);
    g2.putImageData(id2, 0, 0);
    rs.f.push(c);
    rs.sh.push(s2);
  }
  rotCache.set(src, rs);
  return rs;
}
const rotIdx = a => ((Math.round((a / (Math.PI * 2)) * ROT_N) % ROT_N) + ROT_N) % ROT_N;
