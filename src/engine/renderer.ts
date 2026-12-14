import * as Mp4Muxer from 'mp4-muxer';
import {
  BuiltModel,
  BuiltPart,
  ModelDef,
  PartDef,
  ThemeDef,
} from './types';
import {
  W,
  H,
  TAU,
  SCENE,
  SHEET,
  OUT,
  FONT,
  clamp,
  lerp,
  seg,
  ease,
  rng,
  mkCanvas,
  circ,
  line,
  dot,
  star4,
  rrPath,
  txt,
  strokep,
} from './draw';

let curK = 1;
export function getCurK() {
  return curK;
}

const INTRO = 2.7;
const FINALE = 4.6;

/* ---------- sprites e contorno de recorte ---------- */
function silhouette(src: HTMLCanvasElement, col: string): HTMLCanvasElement {
  const s = mkCanvas(src.width, src.height);
  const c = s.getContext('2d')!;
  c.drawImage(src, 0, 0);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = col;
  c.fillRect(0, 0, s.width, s.height);
  return s;
}

function dilate(c: CanvasRenderingContext2D, img: HTMLCanvasElement, r: number) {
  for (const k of [1, 0.66, 0.33]) {
    const rad = r * k;
    const n = Math.max(8, Math.ceil((TAU * rad) / 3));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      c.drawImage(img, Math.cos(a) * rad, Math.sin(a) * rad);
    }
  }
  c.drawImage(img, 0, 0);
}

function trace(a: Uint8Array, w: number, h: number): [number, number][] {
  let sx = -1;
  let sy = -1;
  for (let y = 0; y < h && sx < 0; y++) {
    for (let x = 0; x < w; x++) {
      if (a[y * w + x]) {
        sx = x;
        sy = y;
        break;
      }
    }
  }
  if (sx < 0) return [];
  const D = [
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1],
    [1, -1],
  ];
  const at = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && a[y * w + x];
  let x = sx;
  let y = sy;
  let bd = 4;
  let guard = 0;
  const out: [number, number][] = [[x, y]];
  while (guard++ < 600000) {
    let found = false;
    for (let i = 1; i <= 8; i++) {
      const d = (bd + i) & 7;
      const nx = x + D[d][0];
      const ny = y + D[d][1];
      if (at(nx, ny)) {
        const pd = (d + 7) & 7;
        const px = x + D[pd][0];
        const py = y + D[pd][1];
        x = nx;
        y = ny;
        const dx = px - x;
        const dy = py - y;
        bd = D.findIndex((v) => v[0] === dx && v[1] === dy);
        found = true;
        break;
      }
    }
    if (!found || bd < 0) break;
    if (x === sx && y === sy) break;
    out.push([x, y]);
  }
  return out;
}

function rdp(pts: [number, number][], eps: number): [number, number][] {
  if (!pts || pts.length < 3) return pts ? pts : [];
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop()!;
    let md = 0;
    let mi = -1;
    const [x1, y1] = pts[s];
    const [x2, y2] = pts[e];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const L = Math.hypot(dx, dy) || 1;
    for (let i = s + 1; i < e; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / L;
      if (d > md) {
        md = d;
        mi = i;
      }
    }
    if (md > eps && mi > 0) {
      keep[mi] = 1;
      stack.push([s, mi], [mi, e]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

function chaikin(p: [number, number][], it: number): [number, number][] {
  if (!p || p.length === 0) return [];
  if (p.length === 1) return [[p[0][0], p[0][1]], [p[0][0], p[0][1]]];
  for (let k = 0; k < it; k++) {
    const q: [number, number][] = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i];
      const b = p[(i + 1) % p.length];
      q.push(
        [0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]],
        [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]
      );
    }
    p = q;
  }
  return p;
}

function resample(p: [number, number][], step: number): { pts: [number, number][]; len: number } {
  if (!p || p.length === 0) return { pts: [], len: 0 };
  if (p.length === 1) return { pts: [p[0]], len: 0 };
  let L = 0;
  const cum = [0];
  for (let i = 0; i < p.length; i++) {
    const b = p[(i + 1) % p.length];
    if (!b || !p[i]) continue;
    L += Math.hypot(b[0] - p[i][0], b[1] - p[i][1]);
    cum.push(L);
  }
  if (L === 0) return { pts: p.length > 0 ? [p[0]] : [], len: 0 };
  const n = Math.max(12, Math.round(L / step));
  const out: [number, number][] = [];
  let j = 0;
  for (let i = 0; i < n; i++) {
    const d = (i / n) * L;
    while (j < p.length - 1 && cum[j + 1] < d) j++;
    const a = p[j];
    const b = p[(j + 1) % p.length];
    if (!a || !b) {
      out.push(p[0] || [0, 0]);
      continue;
    }
    const f = (d - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]);
  }
  return { pts: out, len: L };
}

function buildPart(pd: PartDef, def: ModelDef, idx: number): BuiltPart {
  const S = 1000;
  const O = 500;
  const PAD = 40;
  const MARGIN = 9;
  const CUT = 24;
  const A = mkCanvas(S, S);
  const a = A.getContext('2d', { willReadFrequently: true })!;
  a.translate(O, O);
  pd.draw(a);
  const d = a.getImageData(0, 0, S, S).data;
  let minx = S;
  let maxx = 0;
  let miny = S;
  let maxy = 0;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      if (d[(y * S + x) * 4 + 3] > 8) {
        if (x < minx) minx = x;
        if (x > maxx) maxx = x;
        if (y < miny) miny = y;
        if (y > maxy) maxy = y;
      }
    }
  }
  if (minx > maxx || miny > maxy) {
    a.beginPath();
    a.arc(O, O, 80, 0, TAU);
    a.fillStyle = def.theme.accent || '#888888';
    a.fill();
    minx = O - 80;
    maxx = O + 80;
    miny = O - 80;
    maxy = O + 80;
  }
  const hw = Math.ceil(Math.max(O - minx, maxx + 1 - O)) + PAD;
  const hh = Math.ceil(Math.max(O - miny, maxy + 1 - O)) + PAD;
  const cw = hw * 2;
  const ch = hh * 2;
  const art = mkCanvas(cw, ch);
  art.getContext('2d')!.drawImage(A, hw - O, hh - O);
  A.width = 0;

  const sil = silhouette(art, '#ffffff');
  const sprite = mkCanvas(cw, ch);
  const sc = sprite.getContext('2d')!;
  dilate(sc, sil, MARGIN);
  sc.drawImage(art, 0, 0);

  const mask = mkCanvas(cw, ch);
  const mc = mask.getContext('2d', { willReadFrequently: true })!;
  dilate(mc, sil, CUT);
  const md = mc.getImageData(0, 0, cw, ch).data;
  const bin = new Uint8Array(cw * ch);
  for (let i = 0; i < bin.length; i++) bin[i] = md[i * 4 + 3] > 40 ? 1 : 0;

  let raw = trace(bin, cw, ch);
  raw = rdp(raw, 1.3).map((p) => [p[0] - hw, p[1] - hh] as [number, number]);
  raw = chaikin(raw, 2);
  const rs = resample(raw, 6);
  if (!rs.pts || rs.pts.length === 0) {
    rs.pts = [
      [-50, -50],
      [50, -50],
      [50, 50],
      [-50, 50],
    ];
    rs.len = 400;
  }
  let bx0 = 1e9;
  let bx1 = -1e9;
  let by0 = 1e9;
  let by1 = -1e9;
  rs.pts.forEach((p) => {
    bx0 = Math.min(bx0, p[0]);
    bx1 = Math.max(bx1, p[0]);
    by0 = Math.min(by0, p[1]);
    by1 = Math.max(by1, p[1]);
  });
  if (bx0 > bx1) {
    bx0 = -50;
    bx1 = 50;
    by0 = -50;
    by1 = 50;
  }
  const ghost = silhouette(art, def.guide || '#1c2b4a');
  mask.width = 0;
  sil.width = 0;
  art.width = 0;

  return {
    name: pd.name,
    sprite,
    ghost,
    cw,
    ch,
    contour: rs.pts,
    perim: rs.len,
    bb: { cx: (bx0 + bx1) / 2, cy: (by0 + by1) / 2, w: bx1 - bx0, h: by1 - by0 },
    slot: { x: pd.x, y: pd.y, rot: pd.rot || 0, z: pd.z != null ? pd.z : idx },
    idle: pd.idle || null,
    sheet: { x: 0, y: 0, s: 1, rot: 0, cx: 0, cy: 0 },
    sheetPts: [],
    ev: { inT: 0, cut0: 0, cut1: 0, lift0: 0, fly0: 0, drop0: 0, end: 0 },
  };
}

function drawPageBg(c: CanvasRenderingContext2D, th: ThemeDef) {
  c.fillStyle = th.paper;
  c.fillRect(0, 0, W, H);
  c.fillStyle = th.accent;
  c.globalAlpha = 0.13;
  for (let y = 30; y < H; y += 54) {
    for (let x = ((y / 54) % 2) * 27 + 20; x < W; x += 54) {
      c.beginPath();
      c.arc(x, y, 5, 0, TAU);
      c.fill();
    }
  }
  c.globalAlpha = 1;
}

function layoutSheet(m: BuiltModel) {
  const n = m.parts.length;
  const rows = n <= 4 ? 1 : 2;
  const cols = Math.ceil(n / rows);
  const ix = SHEET.x + 30;
  const iw = SHEET.w - 60;
  const iy = SHEET.y + 52;
  const ih = SHEET.h - 52 - 22;
  const cw = iw / cols;
  const chh = ih / rows;
  m.parts.forEach((p, i) => {
    const r = Math.floor(i / cols);
    const cI = i % cols;
    const inRow = r === 0 ? Math.min(cols, n) : n - cols;
    const x0 = ix + (iw - inRow * cw) / 2;
    const cx = x0 + (cI + 0.5) * cw;
    const cy = iy + (r + 0.5) * chh;
    const s = Math.min((cw * 0.92) / p.bb.w, (chh * 0.92) / p.bb.h, 0.85);
    const rot = ((((i * 37) % 11) - 5) / 5) * 0.09;
    const co = Math.cos(rot);
    const si = Math.sin(rot);
    const vx = p.bb.cx * s;
    const vy = p.bb.cy * s;
    p.sheet = { x: cx - (vx * co - vy * si), y: cy - (vx * si + vy * co), s, rot, cx, cy };
    p.sheetPts = p.contour.map((q) => {
      const ax = q[0] * s;
      const ay = q[1] * s;
      return [p.sheet.x + ax * co - ay * si, p.sheet.y + ax * si + ay * co];
    });
  });
}

function buildTimeline(m: BuiltModel) {
  let t = INTRO - 0.2;
  m.parts.forEach((p) => {
    const cutD = clamp((p.perim * p.sheet.s) / 520, 0.85, 1.85);
    const e = {
      inT: t,
      cut0: t + 0.4,
      cut1: t + 0.4 + cutD,
      lift0: t + 0.4 + cutD + 0.12,
      fly0: t + 0.4 + cutD + 0.52,
      drop0: t + 0.4 + cutD + 1.47,
      end: t + 0.4 + cutD + 2.07,
    };
    p.ev = e;
    t = e.fly0 + 0.15;
  });
  const last = m.parts[m.parts.length - 1].ev;
  m.finaleStart = last.end;
  m.total = last.end + FINALE;
  const r = rng(7);
  m.conf = Array.from({ length: 110 }, () => ({
    x: r() * W,
    y0: -r() * 500 - 30,
    vy: 420 + r() * 520,
    ph: r() * TAU,
    fr: 1.5 + r() * 3,
    sp: (r() - 0.5) * 10,
    c: Math.floor(r() * 9),
    w: 12 + r() * 12,
  }));
}

export function buildModel(def: ModelDef): BuiltModel {
  const bgc = mkCanvas(SCENE.w, SCENE.h);
  def.bg(bgc.getContext('2d')!, SCENE.w, SCENE.h);
  const page = mkCanvas(W, H);
  drawPageBg(page.getContext('2d')!, def.theme);
  const m: BuiltModel = {
    ...def,
    bgc,
    page,
    parts: def.parts.map((p, i) => buildPart(p, def, i)),
    finaleStart: 0,
    total: 0,
    conf: [],
  };
  layoutSheet(m);
  buildTimeline(m);
  return m;
}

export function releaseBuiltModel(m: BuiltModel) {
  try {
    m.bgc.width = 0;
    m.page.width = 0;
    m.parts.forEach((p) => {
      p.sprite.width = 0;
      p.ghost.width = 0;
    });
  } catch {
    // ignore cleanup error
  }
}

/* ---------- tesoura ---------- */
function drawScissors(c: CanvasRenderingContext2D, x: number, y: number, ang: number, open: number) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.translate(-96, 0);
  c.shadowColor = 'rgba(20,20,40,.28)';
  c.shadowBlur = 12 * curK;
  c.shadowOffsetY = 8 * curK;
  for (const s of [-1, 1]) {
    c.save();
    c.rotate((s * open) / 2);
    line(c, [[-4, 0], [-48, 0]], OUT, 15);
    line(c, [[-4, 0], [-48, 0]], '#d9dfe8', 8);
    c.beginPath();
    c.ellipse(-72, 0, 27, 18, 0, 0, TAU);
    c.lineWidth = 15;
    c.strokeStyle = OUT;
    c.stroke();
    c.lineWidth = 8;
    c.strokeStyle = '#ff5a3c';
    c.stroke();
    c.beginPath();
    c.moveTo(-6, -s * 9);
    c.lineTo(112, s * 1.5);
    c.lineTo(112, s * 3.5);
    c.lineTo(-6, s * 9);
    c.closePath();
    c.fillStyle = '#e8edf4';
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = OUT;
    c.lineJoin = 'round';
    c.stroke();
    c.restore();
  }
  c.shadowColor = 'transparent';
  dot(c, 0, 0, 8, '#9aa6b8');
  strokep(c, circ(0, 0, 8), OUT, 4);
  c.restore();
}

function ptAt(pts: [number, number][], idx: number) {
  return pts[Math.min(pts.length - 1, Math.max(0, idx))];
}

function dirAt(pts: [number, number][], i: number) {
  const n = pts.length;
  const a = pts[(i + n - 3) % n];
  const b = pts[(i + 3) % n];
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

function drawSprite(
  c: CanvasRenderingContext2D,
  p: BuiltPart,
  x: number,
  y: number,
  s: number,
  rot: number,
  sh: { a: number; b: number; dy: number } | null,
  sx = 1,
  sy = 1
) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(s * sx, s * sy);
  if (sh) {
    c.shadowColor = `rgba(30,20,50,${sh.a})`;
    c.shadowBlur = sh.b * curK;
    c.shadowOffsetY = sh.dy * curK;
  }
  c.drawImage(p.sprite, -p.cw / 2, -p.ch / 2);
  c.restore();
}

function pathPts(c: CanvasRenderingContext2D, pts: [number, number][], close: boolean) {
  c.beginPath();
  pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
  if (close) c.closePath();
}

function flyPose(p: BuiltPart, t: number) {
  const e = p.ev;
  const sh = p.sheet;
  const tx = p.slot.x + SCENE.x;
  const ty = p.slot.y + SCENE.y;
  const sx0 = sh.x;
  const sy0 = sh.y;
  if (t < e.fly0) {
    const u = ease.out3(seg(t, e.lift0, e.fly0));
    return {
      x: sx0,
      y: sy0 - 26 * u,
      s: sh.s * (1 + 0.16 * u),
      rot: sh.rot + Math.sin(u * 3) * 0.04,
      a: 0.14 + 0.2 * u,
      b: 8 + 22 * u,
      dy: 4 + 22 * u,
    };
  }
  const f = seg(t, e.fly0, e.drop0);
  const q = ease.io3(f);
  const ax = sx0;
  const ay = sy0 - 26;
  const cx = (ax + tx) / 2 + (tx < ax ? -60 : 60);
  const cy = Math.min(ay, ty) - 200;
  const x = (1 - q) * (1 - q) * ax + 2 * (1 - q) * q * cx + q * q * tx;
  const y = (1 - q) * (1 - q) * ay + 2 * (1 - q) * q * cy + q * q * ty;
  const s = lerp(sh.s * 1.16, 1.1, ease.io3(Math.min(1, f * 1.15)));
  const rot = lerp(sh.rot, p.slot.rot, q) + Math.sin(f * Math.PI * 2) * 0.1 * (1 - f);
  return { x, y, s, rot, a: 0.34, b: 28, dy: 24 };
}

/* ---------- quadro ---------- */
export function renderFrame(
  ctx: CanvasRenderingContext2D,
  m: BuiltModel,
  t: number,
  K: number,
  opt: { guides?: boolean; thumb?: boolean } = {}
) {
  curK = K;
  const th = m.theme;
  ctx.setTransform(K, 0, 0, K, 0, 0);
  ctx.globalAlpha = 1;
  ctx.shadowColor = 'transparent';
  ctx.drawImage(m.page, 0, 0);
  const n = m.parts.length;

  /* titulo */
  const ti = ease.out3(seg(t, 0, 0.7));
  ctx.save();
  ctx.globalAlpha = ti;
  ctx.translate(0, (1 - ti) * -70);
  let fs = 96;
  ctx.font = `800 ${fs}px ${FONT}`;
  const tw = ctx.measureText(m.title).width;
  if (tw > 920) fs = Math.floor((fs * 920) / tw);
  txt(ctx, m.title, W / 2, 140, fs, th.ink, { stroke: '#fff', strokeW: 16 });
  const uw = Math.min(tw, 920) * 0.62;
  ctx.beginPath();
  ctx.moveTo(W / 2 - uw / 2, 212);
  for (let i = 0; i <= 24; i++) {
    ctx.lineTo(W / 2 - uw / 2 + (uw * i) / 24, 212 + Math.sin(i * 1.1) * 6);
  }
  ctx.strokeStyle = th.accent;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();
  txt(ctx, 'Recorte cada peça e cole no lugar certo', W / 2, 252, 33, th.ink, { weight: 600, alpha: 0.7 });
  ctx.restore();

  /* cena */
  const sc = ease.back(seg(t, 0.15, 0.95));
  const cxs = SCENE.x + SCENE.w / 2;
  const cys = SCENE.y + SCENE.h / 2;
  ctx.save();
  ctx.globalAlpha = seg(t, 0.1, 0.5);
  ctx.translate(cxs, cys);
  ctx.scale(Math.max(0.01, sc), Math.max(0.01, sc));
  ctx.translate(-cxs, -cys);
  ctx.shadowColor = 'rgba(20,20,40,.28)';
  ctx.shadowBlur = 34 * K;
  ctx.shadowOffsetY = 14 * K;
  rrPath(ctx, SCENE.x, SCENE.y, SCENE.w, SCENE.h, 44);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.shadowColor = 'transparent';

  ctx.save();
  rrPath(ctx, SCENE.x, SCENE.y, SCENE.w, SCENE.h, 44);
  ctx.clip();
  ctx.drawImage(m.bgc, SCENE.x, SCENE.y);
  ctx.translate(SCENE.x, SCENE.y);
  if (m.fx) m.fx(ctx, t, SCENE.w, SCENE.h);

  /* guias */
  if (opt.guides !== false && !opt.thumb) {
    const gi = seg(t, 0.9, 1.7);
    m.parts.forEach((p) => {
      if (t >= p.ev.drop0) return;
      const cur = t >= p.ev.inT;
      ctx.globalAlpha = gi * (cur ? 0.3 + 0.1 * Math.sin(t * 6) : 0.1);
      ctx.save();
      ctx.translate(p.slot.x, p.slot.y);
      ctx.rotate(p.slot.rot);
      ctx.drawImage(p.ghost, -p.cw / 2, -p.ch / 2);
      ctx.restore();
      if (cur) {
        ctx.globalAlpha = gi * 0.9;
        ctx.save();
        ctx.translate(p.slot.x, p.slot.y);
        ctx.rotate(p.slot.rot);
        pathPts(ctx, p.contour, true);
        ctx.setLineDash([14, 12]);
        ctx.lineDashOffset = -t * 30;
        ctx.lineWidth = 4;
        ctx.strokeStyle = m.guideLine || '#fff';
        ctx.stroke();
        ctx.restore();
      }
    });
    ctx.globalAlpha = 1;
  }

  /* pecas colocadas */
  const fu = t - m.finaleStart;
  ctx.save();
  if (fu > 0) {
    const hop = Math.max(0, Math.sin(fu * Math.PI * 2.2)) * 34 * Math.exp(-fu * 0.5);
    const wig = Math.sin(fu * 8) * 0.018 * Math.exp(-fu * 0.7);
    const sq = 1 + Math.cos(fu * Math.PI * 2.2) * 0.02 * Math.exp(-fu * 0.6);
    ctx.translate(SCENE.w / 2, 790);
    ctx.rotate(wig);
    ctx.scale(1 / sq, sq);
    ctx.translate(-SCENE.w / 2, -790 - hop);
  }
  const placed = m.parts.filter((p) => t >= p.ev.drop0).sort((a, b) => a.slot.z - b.slot.z);
  placed.forEach((p) => {
    const u = seg(t, p.ev.drop0, p.ev.end);
    const b = Math.sin(u * Math.PI * 2.6) * Math.exp(-4.2 * u);
    const s = 1 + 0.1 * (1 - ease.out3(u)) + 0.04 * b;
    let sx = 1 + 0.06 * b;
    let sy = 1 - 0.06 * b;
    let dy = 0;
    let rot = p.slot.rot;
    if (p.idle && t > p.ev.end) {
      const r = p.idle(t - p.ev.end);
      rot += r.rot || 0;
      sx *= r.sx || 1;
      sy *= r.sy || 1;
      dy = r.dy || 0;
    }
    drawSprite(ctx, p, p.slot.x, p.slot.y + dy, s, rot, { a: 0.28, b: 9, dy: 4 }, sx, sy);
  });
  ctx.restore();

  /* brilhos */
  m.parts.forEach((p) => {
    const u = seg(t, p.ev.drop0, p.ev.drop0 + 0.7);
    if (u <= 0 || u >= 1) return;
    const cx = p.slot.x + p.bb.cx;
    const cy = p.slot.y + p.bb.cy;
    const R = Math.max(p.bb.w, p.bb.h) * 0.5;
    for (let j = 0; j < 9; j++) {
      const a = (j / 9) * TAU + 0.4;
      const r = R * 0.8 + 70 * ease.out3(u) + (j % 2) * 24;
      star4(
        ctx,
        cx + Math.cos(a) * r,
        cy + Math.sin(a) * r,
        (1 - u) * (j % 2 ? 12 : 18),
        th.confetti[j % th.confetti.length]
      );
    }
  });
  ctx.restore(); /* clip */

  rrPath(ctx, SCENE.x, SCENE.y, SCENE.w, SCENE.h, 44);
  ctx.lineWidth = 8;
  ctx.strokeStyle = OUT;
  ctx.stroke();
  ctx.restore();

  /* folha de recorte */
  const si = ease.out3(seg(t, 0.5, 1.3));
  ctx.save();
  ctx.globalAlpha = seg(t, 0.5, 1.0);
  ctx.translate(0, (1 - si) * 240);
  rrPath(ctx, SHEET.x, SHEET.y, SHEET.w, SHEET.h, 40);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(20,20,40,.18)';
  ctx.shadowBlur = 24 * K;
  ctx.shadowOffsetY = 10 * K;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  rrPath(ctx, SHEET.x + 8, SHEET.y + 8, SHEET.w - 16, SHEET.h - 16, 34);
  ctx.setLineDash([22, 16]);
  ctx.lineWidth = 6;
  ctx.strokeStyle = OUT;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.setLineDash([]);

  /* etiqueta */
  rrPath(ctx, SHEET.x + 40, SHEET.y - 22, 250, 54, 27);
  ctx.fillStyle = th.accent;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = OUT;
  ctx.stroke();
  txt(ctx, 'RECORTE', SHEET.x + 40 + 148, SHEET.y + 6, 31, '#fff', { weight: 800 });
  ctx.save();
  ctx.translate(SHEET.x + 82, SHEET.y + 5);
  ctx.rotate(-0.5);
  line(ctx, [[-12, -7], [12, 7]], '#fff', 4);
  line(ctx, [[-12, 7], [12, -7]], '#fff', 4);
  ctx.beginPath();
  ctx.arc(-14, -9, 5, 0, TAU);
  ctx.arc(-14, 9, 5, 0, TAU);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
  ctx.restore();

  const pop = (i: number) => ease.back(seg(t, 1.0 + 0.09 * i, 1.5 + 0.09 * i));
  m.parts.forEach((p) => {
    if (t < p.ev.lift0) return;
    pathPts(ctx, p.sheetPts, true);
    ctx.fillStyle = '#f0ecdf';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#cfc6ad';
    ctx.stroke();
  });

  m.parts.forEach((p, i) => {
    if (t >= p.ev.lift0) return;
    const pp = Math.max(0, pop(i));
    if (pp <= 0) return;
    const sh = p.sheet;
    drawSprite(ctx, p, sh.cx + (sh.x - sh.cx) * pp, sh.cy + (sh.y - sh.cy) * pp, sh.s * pp, sh.rot, null);
    const N = p.sheetPts.length;
    const prog = seg(t, p.ev.cut0, p.ev.cut1);
    const idx = Math.floor(prog * N);
    ctx.save();
    ctx.globalAlpha *= Math.min(1, pp);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (prog > 0 && N > 0) {
      pathPts(ctx, p.sheetPts.slice(0, idx + 1), false);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#c9bfa5';
      ctx.stroke();
    }
    const rest = p.sheetPts.slice(Math.max(0, idx)).concat([p.sheetPts[0]]);
    pathPts(ctx, rest, false);
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = -t * 20;
    ctx.lineWidth = 4;
    ctx.strokeStyle = OUT;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  });
  ctx.restore();

  /* tesoura */
  m.parts.forEach((p) => {
    const e = p.ev;
    if (t < e.inT || t > e.cut1 + 0.5) return;
    const P = p.sheetPts;
    const N = P.length;
    const start = P[0];
    const away = { x: W + 260, y: SHEET.y - 80 };
    let x: number;
    let y: number;
    let ang: number;
    let open = 0.3 + 0.06 * Math.sin(t * 6);
    if (t < e.cut0) {
      const q = ease.out3(seg(t, e.inT, e.cut0));
      x = lerp(away.x, start[0], q);
      y = lerp(away.y, start[1], q);
      const d = dirAt(P, 0);
      ang = lerp(Math.atan2(start[1] - away.y, start[0] - away.x), d, q);
    } else if (t <= e.cut1) {
      const prog = seg(t, e.cut0, e.cut1);
      const fi = prog * (N - 1);
      const i0 = Math.floor(fi);
      const q = fi - i0;
      const a = ptAt(P, i0);
      const b = ptAt(P, i0 + 1);
      x = lerp(a[0], b[0], q);
      y = lerp(a[1], b[1], q);
      ang = dirAt(P, i0 % N);
      open = 0.12 + 0.34 * (0.5 + 0.5 * Math.sin(t * 17));
    } else {
      const q = ease.io3(seg(t, e.cut1, e.cut1 + 0.5));
      const end = P[0];
      const d = dirAt(P, 0);
      x = lerp(end[0], away.x, q);
      y = lerp(end[1], away.y, q);
      ang = lerp(d, Math.atan2(away.y - end[1], away.x - end[0]), Math.min(1, q * 2));
    }
    ctx.save();
    ctx.globalAlpha = seg(t, e.inT, e.inT + 0.1) * (1 - seg(t, e.cut1 + 0.42, e.cut1 + 0.5));
    drawScissors(ctx, x, y, ang, open);
    ctx.restore();
  });

  /* peca voando */
  m.parts.forEach((p) => {
    if (t < p.ev.lift0 || t >= p.ev.drop0) return;
    const f = flyPose(p, t);
    drawSprite(ctx, p, f.x, f.y, f.s, f.rot, { a: f.a, b: f.b, dy: f.dy });
  });

  /* etapa & final */
  if (!opt.thumb) {
    let cur = -1;
    m.parts.forEach((p, i) => {
      if (t >= p.ev.inT && t < p.ev.end) cur = i;
    });
    let lab = '';
    if (cur >= 0) {
      const p = m.parts[cur];
      lab = (t < p.ev.lift0 ? 'Recortando: ' : t < p.ev.drop0 ? 'Levando: ' : 'Colando: ') + p.name;
    } else if (t >= m.finaleStart) {
      lab = 'Tudo montado!';
    } else if (t > 0.9) {
      lab = 'Prepare a tesoura';
    }
    txt(ctx, lab, W / 2, 1704, 46, th.ink, { alpha: seg(t, 0.8, 1.2) });

    const gap = Math.min(44, Math.floor(860 / Math.max(1, n)));
    const x0 = W / 2 - ((n - 1) * gap) / 2;
    for (let i = 0; i < n; i++) {
      const on = m.parts[i].ev.drop0 <= t;
      ctx.beginPath();
      ctx.arc(x0 + i * gap, 1772, on ? 13 : 10, 0, TAU);
      ctx.fillStyle = on ? th.accent : '#fff';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = OUT;
      ctx.stroke();
    }

    if (fu > 0.2) {
      const bp = ease.back(seg(t, m.finaleStart + 0.2, m.finaleStart + 0.9));
      ctx.save();
      ctx.translate(W / 2, SHEET.y + SHEET.h / 2);
      ctx.scale(bp, bp);
      rrPath(ctx, -466, -184, 932, 389, 30);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      txt(ctx, 'Pronto!', 0, -62, 150, th.accent, { stroke: OUT, strokeW: 20 });
      txt(ctx, `Você montou ${m.art || 'o'} ${m.short}!`, 0, 78, 48, th.ink, { weight: 700 });
      ctx.restore();
    }

    if (fu > 0.1) {
      const ft = fu - 0.1;
      m.conf.forEach((c) => {
        const y = c.y0 + ft * c.vy;
        if (y > H + 40) return;
        const x = c.x + Math.sin(ft * c.fr + c.ph) * 34;
        ctx.save();
        ctx.globalAlpha = 1 - seg(ft, 3.4, 4.4);
        ctx.translate(x, y);
        ctx.rotate(ft * c.sp + c.ph);
        ctx.scale(Math.cos(ft * c.fr * 2 + c.ph), 1);
        ctx.fillStyle = th.confetti[c.c % th.confetti.length];
        ctx.fillRect(-c.w / 2, -c.w * 0.3, c.w, c.w * 0.6);
        ctx.restore();
      });
    }
  }
}

/* ---------- miniatura ultrarrápida para galeria ---------- */
export function renderQuickThumbnail(ctx: CanvasRenderingContext2D, def: ModelDef, width: number, height: number) {
  const K = width / W;
  curK = K;
  ctx.setTransform(K, 0, 0, K, 0, 0);
  ctx.globalAlpha = 1;
  ctx.shadowColor = 'transparent';

  // Fundo da página
  ctx.fillStyle = def.theme.paper;
  ctx.fillRect(0, 0, W, H);

  // Título compacto no topo
  let fs = 96;
  ctx.font = `800 ${fs}px ${FONT}`;
  const tw = ctx.measureText(def.short).width;
  if (tw > 880) fs = Math.floor((fs * 880) / tw);
  txt(ctx, def.short, W / 2, 150, fs, def.theme.ink, { stroke: '#fff', strokeW: 16 });

  // Cena montada
  ctx.save();
  rrPath(ctx, SCENE.x, SCENE.y, SCENE.w, SCENE.h, 44);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.clip();
  ctx.translate(SCENE.x, SCENE.y);
  def.bg(ctx, SCENE.w, SCENE.h);

  const sorted = def.parts
    .map((p, idx) => ({ p, z: p.z != null ? p.z : idx }))
    .sort((a, b) => a.z - b.z);
  for (const { p } of sorted) {
    ctx.save();
    ctx.translate(p.x, p.y);
    if (p.rot) ctx.rotate(p.rot);
    p.draw(ctx);
    ctx.restore();
  }
  ctx.restore();

  rrPath(ctx, SCENE.x, SCENE.y, SCENE.w, SCENE.h, 44);
  ctx.lineWidth = 10;
  ctx.strokeStyle = OUT;
  ctx.stroke();

  // Folha de recorte simbólica no rodapé da miniatura
  rrPath(ctx, SHEET.x, SHEET.y, SHEET.w, SHEET.h, 40);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  rrPath(ctx, SHEET.x + 10, SHEET.y + 10, SHEET.w - 20, SHEET.h - 20, 32);
  ctx.setLineDash([28, 22]);
  ctx.lineWidth = 10;
  ctx.strokeStyle = OUT;
  ctx.stroke();
  ctx.setLineDash([]);

  rrPath(ctx, SHEET.x + 40, SHEET.y - 24, 300, 64, 32);
  ctx.fillStyle = def.theme.accent;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = OUT;
  ctx.stroke();
  txt(ctx, `${def.parts.length} PEÇAS`, SHEET.x + 190, SHEET.y + 10, 34, '#fff', { weight: 800 });

  // Preview de texto Pronto!
  txt(ctx, 'Pronto!', W / 2, SHEET.y + SHEET.h / 2 + 20, 128, def.theme.accent, { stroke: OUT, strokeW: 18 });
}

/* ---------- exportação de vídeo ---------- */
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export interface ExportResult {
  blob: Blob;
  ext: 'mp4' | 'webm';
}

export async function exportModelVideo(
  m: BuiltModel,
  opts: {
    speed: number;
    guides: boolean;
    onProgress: (pct: number, note?: string) => void;
    isCancelled: () => boolean;
  }
): Promise<ExportResult | 'cancel'> {
  const fps = 30;
  const frames = Math.round((m.total / opts.speed) * fps);
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const octx = off.getContext('2d')!;

  // 1. Tentar WebCodecs + mp4-muxer
  if (typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined') {
    const cands: { codec: string; mux: 'avc' | 'vp9' }[] = [
      { codec: 'avc1.64002A', mux: 'avc' },
      { codec: 'avc1.4D402A', mux: 'avc' },
      { codec: 'avc1.42E02A', mux: 'avc' },
      { codec: 'vp09.00.40.08', mux: 'vp9' },
    ];
    let pick: { codec: string; mux: 'avc' | 'vp9' } | null = null;
    for (const c of cands) {
      try {
        const s = await VideoEncoder.isConfigSupported({
          codec: c.codec,
          width: W,
          height: H,
          bitrate: 9e6,
          framerate: fps,
        });
        if (s && s.supported) {
          pick = c;
          break;
        }
      } catch {
        // try next codec
      }
    }

    if (pick) {
      const target = new Mp4Muxer.ArrayBufferTarget();
      const muxer = new Mp4Muxer.Muxer({
        target,
        video: { codec: pick.mux, width: W, height: H },
        fastStart: 'in-memory',
      });
      let err: Error | null = null;
      const enc = new VideoEncoder({
        output: (ch, meta) => muxer.addVideoChunk(ch, meta),
        error: (e) => {
          err = e;
        },
      });
      enc.configure({ codec: pick.codec, width: W, height: H, bitrate: 9e6, framerate: fps });

      for (let i = 0; i < frames; i++) {
        if (opts.isCancelled()) {
          try {
            enc.close();
          } catch {
            // ignore
          }
          return 'cancel';
        }
        if (err) throw err;
        renderFrame(octx, m, Math.min(m.total, (i / fps) * opts.speed), 1, { guides: opts.guides });
        const vf = new VideoFrame(off, {
          timestamp: Math.round((i * 1e6) / fps),
          duration: Math.round(1e6 / fps),
        });
        enc.encode(vf, { keyFrame: i % 60 === 0 });
        vf.close();
        while (enc.encodeQueueSize > 6) await sleep(2);
        if (i % 5 === 0) {
          opts.onProgress(i / frames);
          await sleep(0);
        }
      }
      await enc.flush();
      if (err) throw err;
      muxer.finalize();
      enc.close();
      return { blob: new Blob([target.buffer], { type: 'video/mp4' }), ext: 'mp4' };
    }
  }

  // 2. Fallback MediaRecorder em tempo real
  if (typeof MediaRecorder === 'undefined' || !off.captureStream) {
    throw new Error('Este navegador não consegue gravar vídeo.');
  }
  const mime = [
    'video/mp4;codecs=avc1',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm',
  ].find((x) => MediaRecorder.isTypeSupported(x));
  if (!mime) throw new Error('Nenhum formato de vídeo disponível neste navegador.');

  const rec = new MediaRecorder(off.captureStream(30), {
    mimeType: mime,
    videoBitsPerSecond: 8e6,
  });
  const chunks: BlobPart[] = [];
  rec.ondataavailable = (e) => {
    if (e.data.size) chunks.push(e.data);
  };
  const stopped = new Promise<void>((r) => {
    rec.onstop = () => r();
  });
  const dur = m.total / opts.speed;
  const t0 = performance.now();
  rec.start(250);

  await new Promise<void>((res) => {
    const step = () => {
      if (opts.isCancelled()) return res();
      const el = (performance.now() - t0) / 1000;
      renderFrame(octx, m, Math.min(m.total, el * opts.speed), 1, { guides: opts.guides });
      opts.onProgress(el / dur, 'Gravando em tempo real, mantenha esta aba aberta.');
      if (el < dur) requestAnimationFrame(step);
      else res();
    };
    step();
  });
  rec.stop();
  await stopped;
  if (opts.isCancelled()) return 'cancel';
  return {
    blob: new Blob(chunks, { type: mime.split(';')[0] }),
    ext: mime.includes('mp4') ? 'mp4' : 'webm',
  };
}

/* ---------- sequência de vídeos (máx. 2 minutos) ---------- */
export const MAX_SEQUENCE_SECONDS = 120;
const SEQ_TRANSITION = 0.35;

export function estimateModelDuration(def: ModelDef, speed = 1): number {
  let t = INTRO - 0.2;
  let lastEnd = t;
  const avgCutD = 1.28;
  for (let i = 0; i < def.parts.length; i++) {
    const fly0 = t + 0.4 + avgCutD + 0.52;
    lastEnd = t + 0.4 + avgCutD + 2.07;
    t = fly0 + 0.15;
  }
  return (lastEnd + FINALE) / speed;
}

export interface SequenceSlice {
  model: BuiltModel;
  startReal: number;
  endReal: number;
  durReal: number;
}

export function computeSequenceTimeline(
  models: BuiltModel[],
  speed: number
): { slices: SequenceSlice[]; totalReal: number } {
  let cursor = 0;
  const slices: SequenceSlice[] = models.map((model) => {
    const durReal = model.total / speed;
    const slice: SequenceSlice = {
      model,
      startReal: cursor,
      endReal: cursor + durReal,
      durReal,
    };
    cursor += durReal;
    return slice;
  });
  return { slices, totalReal: cursor };
}

export function getActiveSequenceIndex(slices: SequenceSlice[], tReal: number): number {
  if (slices.length === 0) return -1;
  for (let i = 0; i < slices.length; i++) {
    if (tReal <= slices[i].endReal || i === slices.length - 1) {
      return i;
    }
  }
  return slices.length - 1;
}

let seqScratchCanvas: HTMLCanvasElement | null = null;

export function renderSequenceFrame(
  ctx: CanvasRenderingContext2D,
  slices: SequenceSlice[],
  totalReal: number,
  tReal: number,
  speed: number,
  K: number,
  opt: { guides?: boolean } = {}
) {
  if (slices.length === 0) return;
  const clampedT = clamp(tReal, 0, totalReal);
  const idx = getActiveSequenceIndex(slices, clampedT);
  const slice = slices[idx];
  const localReal = Math.max(0, clampedT - slice.startReal);
  const localSim = Math.min(slice.model.total, localReal * speed);

  if (idx > 0 && localReal < SEQ_TRANSITION) {
    const prev = slices[idx - 1].model;
    const u = ease.io3(clamp(localReal / SEQ_TRANSITION, 0, 1));
    const pw = ctx.canvas.width;
    const ph = ctx.canvas.height;

    if (!seqScratchCanvas || seqScratchCanvas.width !== pw || seqScratchCanvas.height !== ph) {
      seqScratchCanvas = mkCanvas(pw, ph);
    }
    const sctx = seqScratchCanvas.getContext('2d')!;
    renderFrame(sctx, slice.model, localSim, K, opt);

    // Quadro anterior saindo
    renderFrame(ctx, prev, prev.total, K, opt);

    // Transição suave de entrada com deslizamento sutil
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = u;
    ctx.shadowColor = 'transparent';
    const slideX = (1 - u) * pw * 0.08;
    ctx.drawImage(seqScratchCanvas, slideX, 0);
    ctx.restore();
    return;
  }

  renderFrame(ctx, slice.model, localSim, K, opt);
}

export async function exportSequenceVideo(
  models: BuiltModel[],
  opts: {
    speed: number;
    guides: boolean;
    onProgress: (pct: number, note?: string) => void;
    isCancelled: () => boolean;
  }
): Promise<ExportResult | 'cancel'> {
  if (models.length === 0) {
    throw new Error('Adicione pelo menos 1 vídeo à sequência.');
  }
  const { slices, totalReal } = computeSequenceTimeline(models, opts.speed);
  if (totalReal > MAX_SEQUENCE_SECONDS + 0.05) {
    throw new Error('A sequência ultrapassa o limite máximo de 2 minutos.');
  }

  const fps = 30;
  const frames = Math.max(1, Math.round(totalReal * fps));
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const octx = off.getContext('2d')!;

  // 1. Tentar WebCodecs + mp4-muxer
  if (typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined') {
    const cands: { codec: string; mux: 'avc' | 'vp9' }[] = [
      { codec: 'avc1.64002A', mux: 'avc' },
      { codec: 'avc1.4D402A', mux: 'avc' },
      { codec: 'avc1.42E02A', mux: 'avc' },
      { codec: 'vp09.00.40.08', mux: 'vp9' },
    ];
    let pick: { codec: string; mux: 'avc' | 'vp9' } | null = null;
    for (const c of cands) {
      try {
        const s = await VideoEncoder.isConfigSupported({
          codec: c.codec,
          width: W,
          height: H,
          bitrate: 9e6,
          framerate: fps,
        });
        if (s && s.supported) {
          pick = c;
          break;
        }
      } catch {
        // try next codec
      }
    }

    if (pick) {
      const target = new Mp4Muxer.ArrayBufferTarget();
      const muxer = new Mp4Muxer.Muxer({
        target,
        video: { codec: pick.mux, width: W, height: H },
        fastStart: 'in-memory',
      });
      let err: Error | null = null;
      const enc = new VideoEncoder({
        output: (ch, meta) => muxer.addVideoChunk(ch, meta),
        error: (e) => {
          err = e;
        },
      });
      enc.configure({ codec: pick.codec, width: W, height: H, bitrate: 9e6, framerate: fps });

      for (let i = 0; i < frames; i++) {
        if (opts.isCancelled()) {
          try {
            enc.close();
          } catch {
            // ignore
          }
          return 'cancel';
        }
        if (err) throw err;
        const tReal = Math.min(totalReal, i / fps);
        renderSequenceFrame(octx, slices, totalReal, tReal, opts.speed, 1, { guides: opts.guides });
        const vf = new VideoFrame(off, {
          timestamp: Math.round((i * 1e6) / fps),
          duration: Math.round(1e6 / fps),
        });
        enc.encode(vf, { keyFrame: i % 60 === 0 });
        vf.close();
        while (enc.encodeQueueSize > 6) await sleep(2);
        if (i % 5 === 0) {
          const activeIdx = getActiveSequenceIndex(slices, tReal);
          opts.onProgress(
            i / frames,
            `Gerando sequência (clipe ${activeIdx + 1}/${slices.length})…`
          );
          await sleep(0);
        }
      }
      await enc.flush();
      if (err) throw err;
      muxer.finalize();
      enc.close();
      return { blob: new Blob([target.buffer], { type: 'video/mp4' }), ext: 'mp4' };
    }
  }

  // 2. Fallback MediaRecorder em tempo real
  if (typeof MediaRecorder === 'undefined' || !off.captureStream) {
    throw new Error('Este navegador não consegue gravar vídeo.');
  }
  const mime = [
    'video/mp4;codecs=avc1',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm',
  ].find((x) => MediaRecorder.isTypeSupported(x));
  if (!mime) throw new Error('Nenhum formato de vídeo disponível neste navegador.');

  const rec = new MediaRecorder(off.captureStream(30), {
    mimeType: mime,
    videoBitsPerSecond: 8e6,
  });
  const chunks: BlobPart[] = [];
  rec.ondataavailable = (e) => {
    if (e.data.size) chunks.push(e.data);
  };
  const stopped = new Promise<void>((r) => {
    rec.onstop = () => r();
  });
  const t0 = performance.now();
  rec.start(250);

  await new Promise<void>((res) => {
    const step = () => {
      if (opts.isCancelled()) return res();
      const el = (performance.now() - t0) / 1000;
      renderSequenceFrame(octx, slices, totalReal, Math.min(totalReal, el), opts.speed, 1, {
        guides: opts.guides,
      });
      const activeIdx = getActiveSequenceIndex(slices, el);
      opts.onProgress(
        el / totalReal,
        `Gravando sequência (${activeIdx + 1}/${slices.length}) — mantenha a aba aberta.`
      );
      if (el < totalReal) requestAnimationFrame(step);
      else res();
    };
    step();
  });
  rec.stop();
  await stopped;
  if (opts.isCancelled()) return 'cancel';
  return {
    blob: new Blob(chunks, { type: mime.split(';')[0] }),
    ext: mime.includes('mp4') ? 'mp4' : 'webm',
  };
}

