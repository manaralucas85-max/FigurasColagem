export const W = 1080;
export const H = 1920;
export const TAU = Math.PI * 2;
export const SCENE = { x: 60, y: 290, w: 960, h: 850 };
export const SHEET = { x: 60, y: 1190, w: 960, h: 440 };
export const OUT = '#2b2a3a';
export const LW = 7;
export const FONT = '"Baloo 2","Trebuchet MS",system-ui,sans-serif';

export type PathFn = (c: CanvasRenderingContext2D) => void;

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);

export const ease = {
  out3: (t: number) => 1 - Math.pow(1 - t, 3),
  io3: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t: number) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function mkCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/* ---------- path primitives ---------- */
export const circ = (x: number, y: number, r: number): PathFn => (c) => {
  c.moveTo(x + r, y);
  c.arc(x, y, r, 0, TAU);
};

export const ell = (x: number, y: number, rx: number, ry: number, rot = 0): PathFn => (c) => {
  c.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot));
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
};

export const rr = (x: number, y: number, w: number, h: number, r: number): PathFn => (c) => {
  const rad = Math.min(r, w / 2, h / 2);
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
};

export const poly = (pts: [number, number][], close = true): PathFn => (c) => {
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  if (close) c.closePath();
};

export const starPoly = (cx: number, cy: number, outerR: number, innerR: number, points = 5, rotOffset = -Math.PI / 2): PathFn => (c) => {
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const a = rotOffset + (i * Math.PI) / points;
    const rad = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(a) * rad;
    const py = cy + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
  }
  c.closePath();
};

export const heartPath = (cx: number, cy: number, size: number): PathFn => (c) => {
  const s = size;
  c.moveTo(cx, cy + s * 0.42);
  c.bezierCurveTo(cx - s * 1.15, cy - s * 0.15, cx - s * 0.58, cy - s * 1.05, cx, cy - s * 0.36);
  c.bezierCurveTo(cx + s * 0.58, cy - s * 1.05, cx + s * 1.15, cy - s * 0.15, cx, cy + s * 0.42);
  c.closePath();
};

export const both = (...ps: PathFn[]): PathFn => (c) => {
  ps.forEach((p) => p(c));
};

export function fillp(c: CanvasRenderingContext2D, path: PathFn, fill: string) {
  c.beginPath();
  path(c);
  c.fillStyle = fill;
  c.fill();
}

export function strokep(c: CanvasRenderingContext2D, path: PathFn, col = OUT, lw = LW) {
  c.beginPath();
  path(c);
  c.lineWidth = lw;
  c.strokeStyle = col;
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.stroke();
}

export function shape(c: CanvasRenderingContext2D, path: PathFn, fill: string | null, lw = LW) {
  if (fill) fillp(c, path, fill);
  strokep(c, path, OUT, lw);
}

export function clipRun(c: CanvasRenderingContext2D, path: PathFn, fn: () => void) {
  c.save();
  c.beginPath();
  path(c);
  c.clip();
  fn();
  c.restore();
}

export function shaded(c: CanvasRenderingContext2D, path: PathFn, base: string, dark: string, off = 14) {
  clipRun(c, path, () => {
    c.fillStyle = dark;
    c.fillRect(-900, -900, 1800, 1800);
    c.save();
    c.translate(-off, -off);
    c.beginPath();
    path(c);
    c.fillStyle = base;
    c.fill();
    c.restore();
  });
}

export function shapeS(c: CanvasRenderingContext2D, path: PathFn, base: string, dark: string, off = 14, lw = LW) {
  shaded(c, path, base, dark, off);
  strokep(c, path, OUT, lw);
}

export function group(c: CanvasRenderingContext2D, items: { path: PathFn; fill: string }[]) {
  items.forEach((it) => strokep(c, it.path, OUT, LW * 2));
  items.forEach((it) => fillp(c, it.path, it.fill));
}

export function limbs(
  c: CanvasRenderingContext2D,
  list: { pts: [number, number][]; w: number; fill?: string }[],
  fill: string
) {
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const f = (pts: [number, number][]) => {
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  };
  list.forEach((l) => {
    f(l.pts);
    c.strokeStyle = OUT;
    c.lineWidth = l.w + LW * 2;
    c.stroke();
  });
  list.forEach((l) => {
    f(l.pts);
    c.strokeStyle = l.fill || fill;
    c.lineWidth = l.w;
    c.stroke();
  });
}

export function line(c: CanvasRenderingContext2D, pts: [number, number][], col: string, w: number) {
  c.beginPath();
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.stroke();
}

export function dot(c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) {
  fillp(c, circ(x, y, r), col);
}

export function eye(c: CanvasRenderingContext2D, x: number, y: number, r: number, col = OUT) {
  dot(c, x, y, r, col);
  dot(c, x - r * 0.3, y - r * 0.35, r * 0.34, '#fff');
}

export function cuteFace(
  c: CanvasRenderingContext2D,
  o: { y?: number; eyeX?: number; eyeR?: number; smileR?: number; blush?: boolean; col?: string } = {}
) {
  const y = o.y ?? 0;
  const ex = o.eyeX ?? 26;
  const er = o.eyeR ?? 10;
  const sr = o.smileR ?? 20;
  eye(c, -ex, y - 6, er, o.col || OUT);
  eye(c, ex, y - 6, er, o.col || OUT);
  if (o.blush !== false) {
    fillp(c, ell(-ex - 16, y + 14, 12, 7), 'rgba(255,120,145,.55)');
    fillp(c, ell(ex + 16, y + 14, 12, 7), 'rgba(255,120,145,.55)');
  }
  c.beginPath();
  c.arc(0, y + 8, sr, 0.18 * Math.PI, 0.82 * Math.PI);
  c.lineWidth = 6;
  c.strokeStyle = o.col || OUT;
  c.lineCap = 'round';
  c.stroke();
}

export function star4(c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) {
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 ? r * 0.38 : r;
    c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  c.closePath();
  c.fillStyle = col;
  c.fill();
}

export function rrPath(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  rr(x, y, w, h, r)(c);
}

export function txt(
  c: CanvasRenderingContext2D,
  s: string,
  x: number,
  y: number,
  size: number,
  col: string,
  o: { weight?: number; align?: CanvasTextAlign; base?: CanvasTextBaseline; alpha?: number; stroke?: string; strokeW?: number } = {}
) {
  c.save();
  c.font = `${o.weight || 800} ${size}px ${FONT}`;
  c.textAlign = o.align || 'center';
  c.textBaseline = o.base || 'middle';
  if (o.alpha != null) c.globalAlpha *= o.alpha;
  if (o.stroke) {
    c.lineJoin = 'round';
    c.lineWidth = o.strokeW || 10;
    c.strokeStyle = o.stroke;
    c.strokeText(s, x, y);
  }
  c.fillStyle = col;
  c.fillText(s, x, y);
  c.restore();
}

export function vgrad(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  stops: [number, string][],
  y0 = 0,
  y1 = h
) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach((s) => g.addColorStop(s[0], s[1]));
  c.fillStyle = g;
  c.fillRect(0, y0, w, y1 - y0);
}

export function wave(
  c: CanvasRenderingContext2D,
  w: number,
  y: number,
  amp: number,
  len: number,
  ph: number,
  fill: string,
  bottom: number
) {
  c.beginPath();
  c.moveTo(0, bottom);
  for (let x = 0; x <= w; x += 8) {
    c.lineTo(x, y + Math.sin(x / len + ph) * amp + Math.sin(x / (len * 0.43) + ph * 2) * amp * 0.4);
  }
  c.lineTo(w, bottom);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, col0: string, col1: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col0);
  g.addColorStop(1, col1);
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

export function pine(c: CanvasRenderingContext2D, x: number, y: number, s: number, col: string) {
  c.fillStyle = '#6b4a2b';
  c.fillRect(x - 7 * s, y - 34 * s, 14 * s, 34 * s);
  for (let i = 0; i < 3; i++) {
    const ty = y - 28 * s - i * 48 * s;
    const hw = (74 - i * 16) * s;
    c.beginPath();
    c.moveTo(x - hw, ty);
    c.lineTo(x, ty - 92 * s);
    c.lineTo(x + hw, ty);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
}

export function smoothPts(pts: [number, number][], n = 10): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (d: 0 | 1) =>
        0.5 *
        (2 * p1[d] +
          (-p0[d] + p2[d]) * t +
          (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 +
          (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function cloudPuff(c: CanvasRenderingContext2D, x: number, y: number, s: number, col = 'rgba(255,255,255,.92)') {
  c.fillStyle = col;
  [
    [0, 0, 44],
    [42, -12, 36],
    [84, 0, 42],
    [42, 10, 38],
  ].forEach((d) => {
    c.beginPath();
    c.arc(x + d[0] * s, y + d[1] * s, d[2] * s, 0, TAU);
    c.fill();
  });
}
