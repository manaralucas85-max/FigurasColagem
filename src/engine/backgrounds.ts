import {
  TAU,
  OUT,
  rng,
  vgrad,
  wave,
  glow,
  pine,
  smoothPts,
  cloudPuff,
  dot,
  line,
  fillp,
  ell,
  poly,
  shape,
  rr,
  strokep,
  circ,
  star4,
  txt,
} from './draw';

const R1 = rng(11);
const STARS = Array.from({ length: 110 }, () => ({
  x: R1() * 960,
  y: R1() * 700,
  r: 1 + R1() * 2.6,
  ph: R1() * 6,
  sp: 1 + R1() * 3,
}));
const FLAKES = Array.from({ length: 80 }, () => ({
  x: R1() * 960,
  y: R1() * 850,
  s: 22 + R1() * 46,
  r: 2 + R1() * 3.6,
  ph: R1() * 6,
}));
const FIREFLY = Array.from({ length: 22 }, () => ({
  x: R1() * 960,
  y: 300 + R1() * 450,
  ph: R1() * 6,
  sp: 0.4 + R1(),
  r: 3 + R1() * 3,
}));
const BIRDS = [
  [0, 90, 60, 1],
  [320, 150, 40, 0.8],
  [640, 70, 50, 0.9],
  [900, 120, 36, 0.7],
];

/* ---------- efeitos animados ---------- */
export function fxClouds(c: CanvasRenderingContext2D, t: number, w: number) {
  [
    [0, 90, 22, 1],
    [330, 170, 14, 0.8],
    [650, 120, 18, 0.9],
  ].forEach((a) => {
    const x = ((a[0] + t * a[2]) % (w + 300)) - 150;
    cloudPuff(c, x, a[1], a[3]);
  });
}

export function fxBirds(c: CanvasRenderingContext2D, t: number, w: number) {
  BIRDS.forEach((b, i) => {
    const x = ((b[0] + t * b[2]) % (w + 200)) - 100;
    const y = 110 + b[1] + Math.sin(t * 1.5 + i) * 14;
    const f = Math.sin(t * 8 + i * 2) * 8 * b[3];
    c.beginPath();
    c.moveTo(x - 20 * b[3], y - f);
    c.quadraticCurveTo(x - 8 * b[3], y - 12 * b[3], x, y);
    c.quadraticCurveTo(x + 8 * b[3], y - 12 * b[3], x + 20 * b[3], y - f);
    c.lineWidth = 4;
    c.strokeStyle = 'rgba(70,40,20,.8)';
    c.lineCap = 'round';
    c.stroke();
  });
}

export function fxBubbles(c: CanvasRenderingContext2D, t: number, w: number, h: number) {
  for (let i = 0; i < 18; i++) {
    const p = (t * 0.09 + i / 18) % 1;
    const x = 60 + ((i * 137) % (w - 120)) + Math.sin(t * 2 + i) * 10;
    const y = h - p * (h + 60);
    c.globalAlpha = 0.5 * (1 - p) + 0.15;
    c.beginPath();
    c.arc(x, y, 5 + (i % 4) * 3, 0, TAU);
    c.strokeStyle = '#dff4ff';
    c.lineWidth = 3;
    c.stroke();
    dot(c, x - 2, y - 3, 1.6, 'rgba(255,255,255,.9)');
  }
  c.globalAlpha = 1;
}

export function fxFireflies(c: CanvasRenderingContext2D, t: number) {
  FIREFLY.forEach((f) => {
    const x = f.x + Math.sin(t * f.sp + f.ph) * 30;
    const y = f.y + Math.cos(t * f.sp * 0.8 + f.ph) * 24;
    const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + f.ph));
    glow(c, x, y, 16, `rgba(255,248,150,${a})`, 'rgba(255,248,150,0)');
    c.globalAlpha = a;
    dot(c, x, y, 3, '#fffbd0');
    c.globalAlpha = 1;
  });
}

export function fxPetals(c: CanvasRenderingContext2D, t: number, w: number, h: number) {
  FLAKES.slice(0, 40).forEach((f, i) => {
    const y = (f.y * 0.8 + t * f.s * 0.5) % h;
    const x = (f.x + Math.sin(t * 1.2 + f.ph) * 26 + w) % w;
    c.save();
    c.translate(x, y);
    c.rotate(t + f.ph);
    c.fillStyle = i % 2 ? 'rgba(255,160,200,.8)' : 'rgba(255,255,255,.75)';
    c.beginPath();
    c.ellipse(0, 0, 7, 4, 0, 0, TAU);
    c.fill();
    c.restore();
  });
}

export function fxSprinkles(c: CanvasRenderingContext2D, t: number, w: number, h: number) {
  const cols = ['#ff6b9d', '#4dabf7', '#ffd23f', '#5ee08a', '#b388ff'];
  FLAKES.slice(0, 50).forEach((f, i) => {
    const y = (f.y + t * f.s * 0.7) % h;
    const x = (f.x + Math.sin(t + f.ph) * 10 + w) % w;
    c.save();
    c.translate(x, y);
    c.rotate(f.ph + t * 0.5);
    line(c, [[-6, 0], [6, 0]], cols[i % 5], 5);
    c.restore();
  });
}

export function fxTwinkle(c: CanvasRenderingContext2D, t: number) {
  STARS.slice(0, 34).forEach((s, i) => {
    const a = 0.3 + 0.55 * Math.abs(Math.sin(t * s.sp + s.ph));
    c.globalAlpha = a;
    star4(c, s.x, 40 + s.y * 0.8, s.r * 2.6, i % 2 ? '#ffffff' : '#ffd23f');
  });
  c.globalAlpha = 1;
}

export function fxSnow(c: CanvasRenderingContext2D, t: number, w: number, h: number) {
  FLAKES.forEach((f) => {
    const y = (f.y + t * f.s * 0.9) % h;
    const x = (f.x + Math.sin(t * 0.9 + f.ph) * 24 + w) % w;
    c.globalAlpha = 0.5 + 0.4 * Math.sin(f.ph + t);
    dot(c, x, y, f.r * 0.9, '#ffffff');
  });
  c.globalAlpha = 1;
}

export function fxLeaves(c: CanvasRenderingContext2D, t: number, w: number, h: number) {
  FLAKES.slice(0, 32).forEach((f, i) => {
    const y = (f.y + t * f.s * 0.6) % h;
    const x = (f.x + Math.sin(t * 1.1 + f.ph) * 30 + w) % w;
    c.save();
    c.translate(x, y);
    c.rotate(t * 0.8 + f.ph);
    c.fillStyle = i % 2 ? 'rgba(92,184,92,.8)' : 'rgba(143,208,138,.8)';
    c.beginPath();
    c.ellipse(0, 0, 9, 4, 0, 0, TAU);
    c.fill();
    c.restore();
  });
}

export function fxEmbers(c: CanvasRenderingContext2D, t: number) {
  for (let i = 0; i < 14; i++) {
    const p = (t * 0.22 + i / 14) % 1;
    const x = 170 + Math.sin(t * 1.6 + i * 2.1) * 22 + p * 70;
    const y = 326 - p * 270;
    c.globalAlpha = (1 - p) * 0.85;
    dot(c, x, y, 3 + (i % 3), '#ffb347');
    if (i % 3 === 0) dot(c, x, y, 1.6, '#fff3c0');
  }
  c.globalAlpha = 1;
}

export function fxLeds(c: CanvasRenderingContext2D, t: number) {
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 95;
    const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + i * 0.9));
    const col = ['#ff5a3c', '#ffc83d', '#5ee08a', '#4dabf7'][i % 4];
    c.globalAlpha = a * 0.35;
    dot(c, x, 662, 12, col);
    c.globalAlpha = a;
    dot(c, x, 662, 6, col);
  }
  c.globalAlpha = 1;
}

export function fxSunset(c: CanvasRenderingContext2D, t: number, w: number) {
  fxClouds(c, t, w);
  fxBirds(c, t, w);
}

export function fxNotes(c: CanvasRenderingContext2D, t: number, w: number, h: number) {
  for (let i = 0; i < 12; i++) {
    const p = (t * 0.14 + i / 12) % 1;
    const x = 100 + ((i * 173) % (w - 200)) + Math.sin(t * 2 + i) * 20;
    const y = h - 100 - p * (h - 140);
    c.globalAlpha = Math.sin(p * Math.PI) * 0.7;
    txt(c, i % 2 ? '♪' : '♫', x, y, 36 + (i % 3) * 8, i % 2 ? '#ffd23f' : '#ff8fb1');
  }
  c.globalAlpha = 1;
}

/* ---------- cenários ---------- */
export function bgSpace(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#0a0f2e'], [0.55, '#1a2450'], [1, '#2a3a6e']], 0, 720);
  const r = rng(5);
  for (let i = 0; i < 90; i++) dot(c, r() * w, r() * 660, 0.8 + r() * 2.2, `rgba(255,255,245,${0.25 + r() * 0.6})`);
  glow(c, 165, 170, 190, 'rgba(178,141,255,.35)', 'rgba(178,141,255,0)');
  dot(c, 165, 170, 72, '#c3a6ff');
  c.save();
  c.translate(165, 170);
  c.rotate(-0.32);
  c.beginPath();
  c.ellipse(0, 0, 122, 32, 0, 0, TAU);
  c.lineWidth = 10;
  c.strokeStyle = '#ffd23f';
  c.globalAlpha = 0.9;
  c.stroke();
  c.restore();
  c.globalAlpha = 1;
  glow(c, 830, 120, 120, 'rgba(253,246,216,.3)', 'rgba(253,246,216,0)');
  dot(c, 830, 120, 40, '#fdf6d8');
  vgrad(c, w, h, [[0, '#cfd6e4'], [1, '#9aa6bc']], 700, h);
  wave(c, w, 700, 10, 220, 1, '#cfd6e4', h);
  [[150, 782, 70, 18], [700, 806, 90, 22], [866, 762, 40, 12]].forEach((a) => {
    fillp(c, ell(a[0], a[1], a[2], a[3]), '#8a96ae');
    fillp(c, ell(a[0], a[1] - 3, a[2] * 0.78, a[3] * 0.66), '#aab4c8');
  });
}

export function bgPrehistoric(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#ffe2ae'], [0.5, '#ffbe7e'], [1, '#ff9660']], 0, 660);
  glow(c, 790, 200, 260, 'rgba(255,244,200,.9)', 'rgba(255,244,200,0)');
  dot(c, 790, 200, 64, '#fff3c0');
  fillp(c, poly([[40, 660], [300, 660], [212, 330], [128, 330]]), '#8a5a4a');
  fillp(c, poly([[128, 330], [212, 330], [196, 362], [144, 362]]), '#ff6a3c');
  glow(c, 170, 330, 120, 'rgba(255,120,60,.5)', 'rgba(255,120,60,0)');
  wave(c, w, 600, 20, 240, 1, '#d98a5e', 660);
  vgrad(c, w, h, [[0, '#c9975e'], [1, '#a8703a']], 660, h);
  wave(c, w, 660, 12, 220, 2, '#c9975e', h);
  fillp(c, ell(480, 800, 250, 24), 'rgba(120,70,20,.25)');
}

export function bgDeepSea(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#1b4a8e'], [0.5, '#123064'], [1, '#0a1a40']]);
  c.save();
  c.globalAlpha = 0.09;
  c.fillStyle = '#bcdcff';
  [[120, 90], [420, 70], [700, 110]].forEach((a) => {
    c.beginPath();
    c.moveTo(a[0], 0);
    c.lineTo(a[0] + a[1], 0);
    c.lineTo(a[0] + a[1] * 2.2, h);
    c.lineTo(a[0] + a[1] * 0.6, h);
    c.closePath();
    c.fill();
  });
  c.restore();
  [[70, 1], [140, 0.7], [880, 1.05], [930, 0.75]].forEach((a, i) => {
    c.lineCap = 'round';
    c.lineWidth = 16 * a[1];
    c.strokeStyle = i % 2 ? '#14506a' : '#1a607e';
    c.beginPath();
    c.moveTo(a[0], h);
    c.bezierCurveTo(a[0] - 44 * a[1], h - 120 * a[1], a[0] + 52 * a[1], h - 230 * a[1], a[0] - 6, h - 330 * a[1]);
    c.stroke();
  });
  vgrad(c, w, h, [[0, '#c9b070'], [1, '#9a8450']], 760, h);
  wave(c, w, 760, 12, 200, 1, '#c9b070', h);
}

export function bgWorkshop(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#e9eff7'], [1, '#cfd9e8']], 0, 690);
  shape(c, rr(60, 90, 340, 280, 16), '#f2e9d8', 4);
  shape(c, rr(600, 90, 280, 210, 12), '#2f5f9e', 5);
  shape(c, rr(40, 630, 880, 30, 8), '#c98a4b', 5);
  vgrad(c, w, h, [[0, '#b8c2d2'], [1, '#98a4b8']], 690, h);
  fillp(c, ell(480, 795, 220, 22), 'rgba(40,50,70,.2)');
}

export function bgIce(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#101c44'], [0.6, '#24406e'], [1, '#3a5a8e']], 0, 600);
  [
    ['rgba(90,240,180,.16)', 110, 60],
    ['rgba(120,200,255,.14)', 180, 80],
    ['rgba(180,140,255,.12)', 250, 70],
  ].forEach((b) => {
    c.beginPath();
    c.moveTo(0, b[1] as number);
    c.bezierCurveTo(w * 0.3, (b[1] as number) - 70, w * 0.6, (b[1] as number) + 60, w, (b[1] as number) - 30);
    c.lineTo(w, (b[1] as number) - 30 + (b[2] as number));
    c.bezierCurveTo(w * 0.6, (b[1] as number) + 60 + (b[2] as number), w * 0.3, (b[1] as number) - 70 + (b[2] as number), 0, (b[1] as number) + (b[2] as number));
    c.closePath();
    c.fillStyle = b[0] as string;
    c.fill();
  });
  glow(c, 830, 130, 130, 'rgba(253,246,216,.3)', 'rgba(253,246,216,0)');
  dot(c, 830, 130, 44, '#fdf6d8');
  vgrad(c, w, h, [[0, '#eef6ff'], [1, '#c9ddf2']], 600, h);
  wave(c, w, 600, 10, 240, 1, '#eef6ff', h);
  fillp(c, ell(480, 795, 220, 22), 'rgba(60,90,130,.22)');
}

export function bgStand(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#dff6ee';
  c.fillRect(0, 0, w, h);
  for (let y = 160; y < 780; y += 74) {
    for (let x = (Math.round(y / 74) % 2) * 37 + 20; x < w; x += 74) dot(c, x, y, 6, 'rgba(60,180,150,.15)');
  }
  for (let x = 0, i = 0; x < w; x += 80, i++) {
    c.fillStyle = i % 2 ? '#ffffff' : '#ff6b8a';
    c.fillRect(x, 0, 80, 120);
    c.beginPath();
    c.arc(x + 40, 120, 40, 0, Math.PI);
    c.fill();
  }
  c.fillStyle = '#fdf3e3';
  c.fillRect(0, 760, w, 32);
  vgrad(c, w, h, [[0, '#ff9ec0'], [1, '#f27ba4']], 792, h);
  for (let x = 0; x < w; x += 96) {
    c.fillStyle = 'rgba(255,255,255,.25)';
    c.fillRect(x, 792, 40, h - 792);
  }
  fillp(c, ell(480, 775, 220, 18), 'rgba(150,60,90,.18)');
}

export function bgSunsetSea(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#ffe2ae'], [0.45, '#ffb37e'], [0.75, '#ff8a8e'], [1, '#e86a9e']], 0, 570);
  glow(c, 700, 540, 250, 'rgba(255,244,200,.9)', 'rgba(255,244,200,0)');
  dot(c, 700, 540, 86, '#fff3c0');
  vgrad(c, w, h, [[0, '#d67a9e'], [0.5, '#9a5a9e'], [1, '#5a4a9e']], 570, h);
  wave(c, w, 570, 8, 220, 1, '#e88aa6', 620);
  fillp(c, ell(480, 742, 240, 20), 'rgba(60,30,80,.3)');
}

export function bgBamboo(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#e8f6dc'], [0.6, '#cfeec4'], [1, '#b2e2a8']], 0, 680);
  [70, 160, 800, 895].forEach((x, i) => {
    c.fillStyle = i % 2 ? '#6cbf6a' : '#57ad57';
    c.fillRect(x - 16, 0, 32, 700);
    for (let y = 80; y < 680; y += 110) line(c, [[x - 16, y], [x + 16, y]], '#3f8a3f', 5);
  });
  vgrad(c, w, h, [[0, '#7cc46a'], [1, '#5aa04e']], 680, h);
  wave(c, w, 680, 12, 240, 1, '#7cc46a', h);
  fillp(c, ell(480, 790, 230, 22), 'rgba(30,80,40,.22)');
}

export function bgPond(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#ffe2b0'], [0.5, '#ffc9a6'], [1, '#d9a6c9']], 0, 620);
  glow(c, 180, 430, 240, 'rgba(255,240,190,.8)', 'rgba(255,240,190,0)');
  dot(c, 180, 430, 58, '#fff3c0');
  wave(c, w, 560, 22, 220, 1, '#6a4a7e', 620);
  vgrad(c, w, h, [[0, '#8fd0d9'], [0.5, '#5aa8c0'], [1, '#3f7f9e']], 620, h);
  wave(c, w, 620, 8, 240, 1, '#a6dde0', 664);
  fillp(c, ell(480, 772, 240, 44), '#57b468');
}

export function bgTrack(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#aee4ff'], [1, '#e8f6ff']], 0, 520);
  glow(c, 860, 110, 190, 'rgba(255,246,190,.9)', 'rgba(255,246,190,0)');
  dot(c, 860, 110, 46, '#fff3a8');
  shape(c, rr(40, 306, 880, 168, 8), '#8d99ae', 5);
  shape(c, rr(40, 474, 880, 48, 6), '#fdf6ec', 4);
  c.fillStyle = '#b9c3d4';
  c.fillRect(0, 522, w, 42);
  for (let x = 0; x < w; x += 60) {
    c.fillStyle = (x / 60) % 2 ? '#e8453c' : '#fdf6ec';
    c.fillRect(x, 552, 60, 12);
  }
  vgrad(c, w, h, [[0, '#5c6370'], [1, '#414855']], 564, h);
  for (let x = 10; x < w; x += 130) {
    c.fillStyle = 'rgba(255,255,255,.75)';
    c.fillRect(x, 700, 70, 10);
  }
  fillp(c, ell(480, 745, 320, 22), 'rgba(0,0,0,.25)');
}

export function bgFairytale(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#ffe9c9'], [0.6, '#ffd9e0'], [1, '#ffc9e8']], 0, 600);
  glow(c, 820, 160, 240, 'rgba(255,244,200,.9)', 'rgba(255,244,200,0)');
  dot(c, 820, 160, 56, '#fff3c0');
  cloudPuff(c, 120, 130, 0.9, 'rgba(255,250,252,.9)');
  wave(c, w, 560, 30, 260, 0.8, '#b2e2a0', h);
  pine(c, 130, 590, 0.55, '#57a05a');
  pine(c, 880, 596, 0.5, '#57a05a');
  wave(c, w, 660, 18, 220, 1.5, '#7cc86a', h);
  fillp(c, ell(480, 795, 290, 22), 'rgba(60,110,60,.2)');
}

export function bgLeaf(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#d9f2b0'], [0.5, '#b2e28a'], [1, '#8fd06a']]);
  const leaf = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(0, 560);
    c2.quadraticCurveTo(480, 452, 960, 596);
    c2.lineTo(960, 850);
    c2.lineTo(0, 850);
    c2.closePath();
  };
  c.save();
  c.beginPath();
  leaf(c);
  c.clip();
  vgrad(c, w, h, [[0, '#6cbb5e'], [1, '#4fa04a']], 460, h);
  c.beginPath();
  c.moveTo(0, 700);
  c.quadraticCurveTo(480, 620, 960, 668);
  c.lineWidth = 11;
  c.strokeStyle = '#3f8a3f';
  c.stroke();
  c.restore();
  fillp(c, ell(480, 722, 200, 20), 'rgba(30,80,30,.25)');
}

/* ---------- novos cenários temáticos ---------- */
export function bgChristmas(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#0f2447'], [0.6, '#1b3b6f'], [1, '#2c528c']], 0, 650);
  glow(c, 820, 140, 150, 'rgba(255,244,200,.4)', 'rgba(255,244,200,0)');
  dot(c, 820, 140, 48, '#fff6cc');
  pine(c, 110, 650, 0.9, '#1f6e43');
  pine(c, 220, 660, 0.65, '#298552');
  pine(c, 850, 650, 0.85, '#1f6e43');
  vgrad(c, w, h, [[0, '#f4f9ff'], [1, '#cfe3f7']], 630, h);
  wave(c, w, 630, 16, 230, 0.7, '#ffffff', h);
  fillp(c, ell(480, 785, 250, 22), 'rgba(40,80,120,.2)');
}

export function bgWarmRoom(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#fff2dc'], [1, '#ffe0b8']], 0, 670);
  for (let x = 40; x < w; x += 90) {
    c.fillStyle = 'rgba(255,190,120,.22)';
    c.fillRect(x, 0, 36, 670);
  }
  const bunt = smoothPts([[0, 90], [480, 150], [960, 90]], 12);
  line(c, bunt, '#5a3a2a', 5);
  for (let i = 2; i < bunt.length - 2; i += 4) {
    const q = bunt[i];
    fillp(c, poly([[q[0] - 18, q[1]], [q[0] + 18, q[1]], [q[0], q[1] + 40]]), ['#ff5a3c', '#ffd23f', '#4dabf7', '#5ee08a'][(i / 4) % 4 | 0]);
  }
  vgrad(c, w, h, [[0, '#d9a46c'], [1, '#b67e46']], 670, h);
  line(c, [[0, 670], [w, 670]], '#8a5a2b', 6);
  fillp(c, ell(480, 775, 240, 22), 'rgba(90,40,10,.22)');
}

export function bgHalloween(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#1e1038'], [0.6, '#3b1e63'], [1, '#682c6e']], 0, 660);
  glow(c, 770, 170, 200, 'rgba(255,215,120,.45)', 'rgba(255,215,120,0)');
  dot(c, 770, 170, 68, '#ffea9f');
  wave(c, w, 620, 24, 240, 0.5, '#2b1640', h);
  vgrad(c, w, h, [[0, '#2c1842'], [1, '#190d28']], 650, h);
  fillp(c, ell(480, 770, 250, 22), 'rgba(0,0,0,.35)');
}

export function bgJunina(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#162447'], [0.55, '#1f4068'], [1, '#2c537a']], 0, 660);
  dot(c, 810, 150, 46, '#fdf6d8');
  for (let row = 0; row < 2; row++) {
    const y0 = 70 + row * 95;
    const bunt = smoothPts([[0, y0], [480, y0 + 55], [960, y0]], 12);
    line(c, bunt, '#ffffff', 4);
    for (let i = 2; i < bunt.length - 2; i += 3) {
      const q = bunt[i];
      fillp(
        c,
        poly([[q[0] - 16, q[1]], [q[0] + 16, q[1]], [q[0] + 16, q[1] + 34], [q[0], q[1] + 22], [q[0] - 16, q[1] + 34]]),
        ['#ff5a3c', '#ffd23f', '#4dabf7', '#5ee08a', '#ff8fb1'][(i + row) % 5]
      );
    }
  }
  vgrad(c, w, h, [[0, '#7c5334'], [1, '#543520']], 660, h);
  fillp(c, ell(480, 780, 240, 24), 'rgba(20,10,5,.3)');
}

export function bgMeadow(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#8fe0ff'], [0.65, '#d6f4ff'], [1, '#f2fbff']], 0, 600);
  glow(c, 160, 140, 160, 'rgba(255,244,170,.9)', 'rgba(255,244,170,0)');
  dot(c, 160, 140, 52, '#ffe066');
  cloudPuff(c, 640, 120, 0.9);
  cloudPuff(c, 360, 190, 0.7);
  wave(c, w, 580, 24, 260, 0.7, '#9be07a', h);
  vgrad(c, w, h, [[0, '#6ecb58'], [1, '#4ca640']], 650, h);
  wave(c, w, 650, 14, 220, 1.8, '#7ad665', h);
  const r = rng(99);
  for (let i = 0; i < 18; i++) {
    const x = r() * w;
    const y = 700 + r() * 130;
    dot(c, x, y, 6, ['#ffffff', '#ffd23f', '#ff8fb1'][i % 3]);
  }
  fillp(c, ell(480, 785, 240, 20), 'rgba(30,90,30,.2)');
}

export function bgSavanna(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#ffcf7a'], [0.5, '#ff9f5a'], [1, '#ffe49e']], 0, 620);
  glow(c, 800, 190, 220, 'rgba(255,248,200,.8)', 'rgba(255,248,200,0)');
  dot(c, 800, 190, 68, '#fff4b8');
  wave(c, w, 580, 18, 280, 1.2, '#e0a952', 660);
  // árvore acácia ao fundo
  line(c, [[130, 640], [130, 440]], '#6b4a2b', 16);
  fillp(c, ell(130, 425, 110, 32), '#4e8a3e');
  vgrad(c, w, h, [[0, '#e3b25a'], [1, '#c48d3a']], 650, h);
  fillp(c, ell(480, 780, 250, 22), 'rgba(110,60,10,.22)');
}

export function bgFarm(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#9be2ff'], [1, '#e6f7ff']], 0, 600);
  dot(c, 820, 130, 48, '#ffe066');
  cloudPuff(c, 150, 120, 0.85);
  // celeiro distante
  shape(c, rr(70, 460, 170, 140, 6), '#d9483b', 4);
  fillp(c, poly([[56, 460], [155, 390], [254, 460]]), '#b83227');
  line(c, [[110, 500], [200, 590]], '#fff', 4);
  line(c, [[200, 500], [110, 590]], '#fff', 4);
  // cerca
  for (let x = 0; x < w; x += 64) shape(c, rr(x + 12, 570, 18, 70, 4), '#f4ead5', 3);
  shape(c, rr(0, 590, w, 12, 2), '#f4ead5', 3);
  vgrad(c, w, h, [[0, '#74cc5b'], [1, '#50a640']], 630, h);
  fillp(c, ell(480, 780, 240, 22), 'rgba(30,80,30,.22)');
}

export function bgCityRoad(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#9cdbff'], [1, '#e8f6ff']], 0, 580);
  dot(c, 830, 120, 46, '#ffe066');
  cloudPuff(c, 160, 130, 0.8);
  // prédios suaves
  [[40, 340, 130, 260, '#b8cde0'], [190, 290, 140, 310, '#a3bdd6'], [700, 320, 140, 280, '#b8cde0'], [850, 370, 110, 230, '#a3bdd6']].forEach((b) => {
    c.fillStyle = b[4] as string;
    c.fillRect(b[0] as number, b[1] as number, b[2] as number, b[3] as number);
  });
  c.fillStyle = '#8ad167';
  c.fillRect(0, 580, w, 50);
  vgrad(c, w, h, [[0, '#5a6375'], [1, '#414858']], 630, h);
  for (let x = 30; x < w; x += 130) {
    c.fillStyle = '#ffd23f';
    c.fillRect(x, 730, 70, 12);
  }
  fillp(c, ell(480, 780, 280, 20), 'rgba(0,0,0,.25)');
}

export function bgSky(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#5ec2ff'], [0.6, '#a8e4ff'], [1, '#e8f8ff']]);
  glow(c, 160, 150, 160, 'rgba(255,244,170,.85)', 'rgba(255,244,170,0)');
  dot(c, 160, 150, 54, '#ffe066');
  cloudPuff(c, 60, 620, 1.3);
  cloudPuff(c, 680, 580, 1.4);
  cloudPuff(c, 420, 720, 1.1);
}

export function bgKitchen(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#fff7e8'], [1, '#ffe6c7']], 0, 660);
  for (let y = 0; y < 660; y += 90) {
    for (let x = 0; x < w; x += 90) {
      if ((x / 90 + y / 90) % 2 === 0) {
        c.fillStyle = 'rgba(255,255,255,.5)';
        c.fillRect(x, y, 90, 90);
      }
    }
  }
  c.fillStyle = '#e8c49a';
  c.fillRect(0, 660, w, 26);
  vgrad(c, w, h, [[0, '#d67e56'], [1, '#b85c38']], 686, h);
  fillp(c, ell(480, 760, 230, 20), 'rgba(80,30,10,.2)');
}

export function bgClassroom(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#f4f8ff'], [1, '#dde8f8']], 0, 680);
  // quadro escolar verde ao fundo
  shape(c, rr(80, 90, 800, 420, 18), '#235c42', 8);
  strokep(c, rr(80, 90, 800, 420, 18), '#a66b38', 14);
  c.fillStyle = 'rgba(255,255,255,.08)';
  for (let y = 140; y < 480; y += 60) line(c, [[120, y], [840, y]], 'rgba(255,255,255,.08)', 2);
  vgrad(c, w, h, [[0, '#e3b278'], [1, '#c48f54']], 680, h);
  line(c, [[0, 680], [w, 680]], '#8a5a2b', 6);
  fillp(c, ell(480, 775, 220, 20), 'rgba(60,30,10,.2)');
}

export function bgStage(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#2a1852'], [0.6, '#432578'], [1, '#61349c']], 0, 670);
  glow(c, 480, 420, 320, 'rgba(255,220,140,.25)', 'rgba(255,220,140,0)');
  // cortinas laterais
  fillp(c, poly([[0, 0], [160, 0], [100, 670], [0, 670]]), '#b82848');
  fillp(c, poly([[w, 0], [w - 160, 0], [w - 100, 670], [w, 670]]), '#b82848');
  vgrad(c, w, h, [[0, '#b57b45'], [1, '#855326']], 670, h);
  fillp(c, ell(480, 775, 240, 20), 'rgba(20,10,40,.3)');
}

export function bgEduBoard(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#f8fbff'], [1, '#e6effa']]);
  c.strokeStyle = 'rgba(100,140,200,.14)';
  c.lineWidth = 3;
  for (let x = 60; x < w; x += 60) line(c, [[x, 0], [x, h]], 'rgba(100,140,200,.12)', 2);
  for (let y = 60; y < h; y += 60) line(c, [[0, y], [w, y]], 'rgba(100,140,200,.12)', 2);
  fillp(c, ell(480, 775, 230, 20), 'rgba(50,80,140,.14)');
}

export function bgBeach(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#72d4ff'], [1, '#dff7ff']], 0, 520);
  dot(c, 820, 120, 52, '#ffe066');
  cloudPuff(c, 130, 120, 0.9);
  vgrad(c, w, h, [[0, '#2ea4e0'], [1, '#1c7db8']], 520, 650);
  wave(c, w, 635, 10, 200, 1, '#ffffff', 665);
  vgrad(c, w, h, [[0, '#fce09b'], [1, '#e6be6c']], 650, h);
  fillp(c, ell(480, 770, 240, 20), 'rgba(130,90,20,.2)');
}

export function bgRainbowSky(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#8ad8ff'], [0.6, '#c7eeff'], [1, '#f0fbff']]);
  cloudPuff(c, 90, 140, 0.9);
  cloudPuff(c, 690, 180, 0.85);
}

export function bgNightWindow(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#0d1738'], [0.6, '#1a2b5c'], [1, '#29407d']]);
  const r = rng(23);
  for (let i = 0; i < 65; i++) dot(c, r() * w, r() * 720, 1 + r() * 2, `rgba(255,255,240,${0.3 + r() * 0.5})`);
  cloudPuff(c, 120, 620, 1.2, 'rgba(200,220,255,.22)');
  cloudPuff(c, 620, 650, 1.1, 'rgba(200,220,255,.2)');
}

export function bgPirateSea(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#72c8ff'], [0.6, '#bceaff'], [1, '#ffe7c4']], 0, 580);
  glow(c, 780, 220, 180, 'rgba(255,240,180,.7)', 'rgba(255,240,180,0)');
  dot(c, 780, 220, 54, '#fff2b0');
  cloudPuff(c, 110, 130, 0.95);
  vgrad(c, w, h, [[0, '#2382bd'], [1, '#125382']], 580, h);
  wave(c, w, 580, 14, 180, 0.7, '#3fa3db', 640);
  wave(c, w, 650, 12, 210, 2.2, '#247bb5', h);
}

export function bgJungle(c: CanvasRenderingContext2D, w: number, h: number) {
  vgrad(c, w, h, [[0, '#c6f2b2'], [0.6, '#96de88'], [1, '#6cc46a']], 0, 670);
  [70, 880].forEach((x) => {
    c.fillStyle = '#5a3a22';
    c.fillRect(x - 24, 0, 48, 700);
    dot(c, x, 90, 90, '#3e8c40');
  });
  line(c, smoothPts([[100, 60], [320, 180], [650, 140], [880, 40]], 10), '#3d7d34', 10);
  vgrad(c, w, h, [[0, '#6bc259'], [1, '#48963c']], 660, h);
  fillp(c, ell(480, 775, 240, 20), 'rgba(20,70,20,.22)');
}
