import { ModelDef } from '../../engine/types';
import {
  OUT,
  TAU,
  circ,
  ell,
  rr,
  poly,
  both,
  shape,
  shapeS,
  fillp,
  strokep,
  clipRun,
  limbs,
  line,
  dot,
  cuteFace,
} from '../../engine/draw';
import {
  bgKitchen,
  bgStand,
  bgMeadow,
  fxSprinkles,
  fxPetals,
} from '../../engine/backgrounds';

export const comidasModels: ModelDef[] = [
  /* 1. Hambúrguer em camadas ⭐ */
  {
    id: 'hamburguer',
    category: 'comidas',
    name: 'Hambúrguer em camadas',
    short: 'Hambúrguer',
    art: 'o',
    title: 'Monte o Hambúrguer',
    featured: true,
    bg: bgKitchen,
    fx: fxSprinkles,
    guide: '#4a2810',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3e0',
      ink: '#5c2e12',
      accent: '#eb6424',
      confetti: ['#eb6424', '#ffd23f', '#58b368', '#e8453c', '#ffffff', '#e3a568', '#8a5a2b', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Pão de baixo',
        x: 480,
        y: 675,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-195, -36, 390, 74, 34), '#f0a64b', '#cc812b', 11);
        },
      },
      {
        name: 'Alface crocante',
        x: 480,
        y: 615,
        z: 1,
        draw: (c) => {
          const p = both(
            circ(-155, 0, 38),
            circ(-90, -10, 42),
            circ(-25, 4, 40),
            circ(40, -10, 42),
            circ(105, 4, 40),
            circ(160, -2, 36)
          );
          strokep(c, p, OUT, 14);
          fillp(c, p, '#58c958');
        },
      },
      {
        name: 'Carne grelhada',
        x: 480,
        y: 552,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-200, -34, 400, 68, 34), '#7d4424', '#542a12', 11);
        },
      },
      {
        name: 'Queijo derretido',
        x: 480,
        y: 502,
        z: 3,
        draw: (c) => {
          const cheese = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-200, -18);
            c2.lineTo(200, -18);
            c2.lineTo(200, 12);
            c2.lineTo(135, 12);
            c2.lineTo(95, 48);
            c2.lineTo(45, 12);
            c2.lineTo(-45, 12);
            c2.lineTo(-95, 46);
            c2.lineTo(-135, 12);
            c2.lineTo(-200, 12);
            c2.closePath();
          };
          shapeS(c, cheese, '#ffd23f', '#e0a400', 8);
        },
      },
      {
        name: 'Tomate',
        x: 480,
        y: 448,
        z: 4,
        draw: (c) => {
          shapeS(c, rr(-165, -24, 150, 46, 20), '#e8453c', '#b8251e', 7);
          shapeS(c, rr(15, -24, 150, 46, 20), '#e8453c', '#b8251e', 7);
        },
      },
      {
        name: 'Pão de cima',
        x: 480,
        y: 345,
        z: 5,
        idle: (tt) => ({ dy: Math.sin(tt * 2.2) * 4 }),
        draw: (c) => {
          const top = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-200, 65);
            c2.bezierCurveTo(-200, -95, 200, -95, 200, 65);
            c2.closePath();
          };
          shapeS(c, top, '#f4ae52', '#cc812b', 14);
          // gergelim
          [
            [-95, -18],
            [-35, -45],
            [45, -42],
            [105, -12],
            [-12, -12],
          ].forEach(([x, y]) => {
            fillp(c, ell(x, y, 12, 7, 0.4), '#fff7dc');
          });
          cuteFace(c, { y: 26, eyeX: 50, eyeR: 11, smileR: 22 });
        },
      },
    ],
  },

  /* 2. Pizza (fatias) */
  {
    id: 'pizza',
    category: 'comidas',
    name: 'Pizza em fatias',
    short: 'Pizza',
    art: 'a',
    title: 'Monte a Pizza',
    bg: bgKitchen,
    fx: fxSprinkles,
    guide: '#5c2010',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffece4',
      ink: '#632012',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#f0a64b', '#58b368', '#ffffff', '#ff8a3c', '#fff3c0', '#8a5a2b', '#ff8fb1'],
    },
    parts: [
      {
        name: 'Prato de madeira',
        x: 480,
        y: 505,
        z: 0,
        draw: (c) => {
          shapeS(c, circ(0, 0, 245), '#d9a46c', '#b07b46', 14);
          shape(c, circ(0, 0, 212), '#c48b52', 5);
        },
      },
      ...[0, 1, 2, 3].map((q) => {
        const names = ['Fatia 1', 'Fatia 2', 'Fatia 3', 'Fatia 4'];
        const a0 = -Math.PI / 2 + q * (Math.PI / 2);
        const a1 = a0 + Math.PI / 2;
        return {
          name: names[q],
          x: 480,
          y: 505,
          z: q + 1,
          draw: (c: CanvasRenderingContext2D) => {
            const slice = (c2: CanvasRenderingContext2D) => {
              c2.moveTo(0, 0);
              c2.arc(0, 0, 195, a0 + 0.04, a1 - 0.04);
              c2.closePath();
            };
            shapeS(c, slice, '#ffd23f', '#e0a400', 10);
            clipRun(c, slice, () => {
              // borda massa
              c.beginPath();
              c.arc(0, 0, 195, a0, a1);
              c.lineWidth = 48;
              c.strokeStyle = '#f0a64b';
              c.stroke();
              // pepperoni e folha
              const mid = (a0 + a1) / 2;
              dot(c, Math.cos(mid) * 95, Math.sin(mid) * 95, 22, '#e8453c');
              dot(c, Math.cos(mid - 0.28) * 130, Math.sin(mid - 0.28) * 130, 18, '#e8453c');
              fillp(c, ell(Math.cos(mid + 0.25) * 125, Math.sin(mid + 0.25) * 125, 16, 8, mid), '#58b368');
            });
            strokep(c, slice);
          },
        };
      }),
    ],
  },

  /* 3. Cupcake */
  {
    id: 'cupcake',
    category: 'comidas',
    name: 'Cupcake',
    short: 'Cupcake',
    art: 'o',
    title: 'Monte o Cupcake',
    bg: bgStand,
    fx: fxSprinkles,
    guide: '#5c1838',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffe9f3',
      ink: '#63183d',
      accent: '#ff5c8d',
      confetti: ['#ff5c8d', '#7fe0c3', '#ffd23f', '#e8453c', '#ffffff', '#b388ff', '#4dabf7', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Forminha',
        x: 480,
        y: 625,
        z: 0,
        draw: (c) => {
          const cup = poly([[-155, -75], [155, -75], [115, 105], [-115, 105]]);
          shapeS(c, cup, '#7fe0c3', '#4eb89a', 12);
          clipRun(c, cup, () => {
            [-90, -45, 0, 45, 90].forEach((x) => line(c, [[x, -75], [x * 0.78, 105]], 'rgba(20,90,70,.35)', 7));
          });
          strokep(c, cup);
          cuteFace(c, { y: 12, eyeX: 44, eyeR: 11, smileR: 22 });
        },
      },
      {
        name: 'Cobertura cremosa',
        x: 480,
        y: 445,
        z: 1,
        draw: (c) => {
          const f = both(
            ell(0, 75, 168, 52),
            ell(0, 18, 138, 52),
            ell(0, -35, 95, 48),
            ell(0, -78, 48, 36)
          );
          strokep(c, f, OUT, 14);
          fillp(c, f, '#ff8fb1');
        },
      },
      {
        name: 'Granulado colorido',
        x: 480,
        y: 445,
        z: 2,
        draw: (c) => {
          [
            [-90, 62, '#ffd23f', 0.4],
            [-25, 22, '#4dabf7', -0.5],
            [62, 58, '#ffffff', 0.6],
            [18, -28, '#5ee08a', 0.2],
            [-58, -18, '#ffd23f', -0.3],
            [82, 8, '#b388ff', 0.8],
          ].forEach(([x, y, col, r]) => {
            c.save();
            c.translate(x as number, y as number);
            c.rotate(r as number);
            shape(c, rr(-16, -7, 32, 14, 7), col as string, 4);
            c.restore();
          });
        },
      },
      {
        name: 'Cereja',
        x: 480,
        y: 288,
        z: 3,
        idle: (tt) => ({ dy: Math.sin(tt * 2.5) * 4 }),
        draw: (c) => {
          limbs(c, [{ pts: [[0, -10], [18, -58]], w: 10 }], '#58b368');
          shapeS(c, circ(0, 18, 42), '#e8283c', '#b81c2d', 8);
          dot(c, -14, 4, 9, 'rgba(255,255,255,.8)');
        },
      },
    ],
  },

  /* 4. Donut */
  {
    id: 'donut',
    category: 'comidas',
    name: 'Donut',
    short: 'Donut',
    art: 'o',
    title: 'Monte o Donut',
    bg: bgStand,
    fx: fxSprinkles,
    guide: '#5c1838',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffeaf3',
      ink: '#5e1a3a',
      accent: '#ff66a3',
      confetti: ['#ff66a3', '#ffd23f', '#f0a64b', '#7fe0c3', '#ffffff', '#4dabf7', '#b388ff', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Massa dourada',
        x: 480,
        y: 505,
        z: 0,
        draw: (c) => {
          const ring = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, 0, 210, 0, TAU);
            c2.moveTo(72, 0);
            c2.arc(0, 0, 72, 0, TAU, true);
          };
          c.beginPath();
          ring(c);
          c.fillStyle = '#f2b05e';
          c.fill('evenodd');
          strokep(c, circ(0, 0, 210), OUT, 9);
          strokep(c, circ(0, 0, 72), OUT, 9);
        },
      },
      {
        name: 'Cobertura rosa',
        x: 480,
        y: 495,
        z: 1,
        draw: (c) => {
          const glz = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, 0, 196, 0, TAU);
            c2.moveTo(76, 0);
            c2.arc(0, 0, 76, 0, TAU, true);
          };
          c.beginPath();
          glz(c);
          c.fillStyle = '#ff7eb3';
          c.fill('evenodd');
          strokep(c, circ(0, 0, 196), OUT, 8);
          strokep(c, circ(0, 0, 76), OUT, 8);
        },
      },
      {
        name: 'Granulados',
        x: 480,
        y: 495,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 1.5) * 0.03 }),
        draw: (c) => {
          const cols = ['#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#b388ff'];
          for (let i = 0; i < 10; i++) {
            const a = (i / 10) * TAU + 0.2;
            const r = i % 2 ? 128 : 155;
            c.save();
            c.translate(Math.cos(a) * r, Math.sin(a) * r);
            c.rotate(a + 0.7);
            shape(c, rr(-16, -7, 32, 14, 7), cols[i % 5], 4);
            c.restore();
          }
        },
      },
    ],
  },

  /* 5. Melancia (fatia) */
  {
    id: 'melancia',
    category: 'comidas',
    name: 'Melancia',
    short: 'Melancia',
    art: 'a',
    title: 'Monte a Melancia',
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#164d24',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffeaf0',
      ink: '#63182b',
      accent: '#ff4769',
      confetti: ['#ff4769', '#38b856', '#ffffff', '#2b3446', '#ffd23f', '#5ee08a', '#ff8fb1', '#8fd3ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Casca verde',
        x: 480,
        y: 545,
        z: 0,
        draw: (c) => {
          const rind = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, -45, 225, 0.1 * Math.PI, 0.9 * Math.PI);
            c2.closePath();
          };
          shapeS(c, rind, '#2e9e44', '#1d732e', 14);
        },
      },
      {
        name: 'Polpa vermelha',
        x: 480,
        y: 545,
        z: 1,
        draw: (c) => {
          const white = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, -45, 195, 0.1 * Math.PI, 0.9 * Math.PI);
            c2.closePath();
          };
          shape(c, white, '#e6f7d8', 6);
          const red = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, -45, 178, 0.1 * Math.PI, 0.9 * Math.PI);
            c2.closePath();
          };
          shapeS(c, red, '#ff4d6d', '#d62848', 11);
        },
      },
      {
        name: 'Sementinhas e sorriso',
        x: 480,
        y: 545,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          [[-95, 12], [95, 12], [-58, 72], [58, 72], [0, 88]].forEach(([x, y]) => {
            shape(c, ell(x, y, 8, 13), '#2b3446', 4);
          });
          cuteFace(c, { y: 20, eyeX: 44, eyeR: 11, smileR: 22 });
        },
      },
    ],
  },

  /* 6. Morango */
  {
    id: 'morango',
    category: 'comidas',
    name: 'Morango',
    short: 'Morango',
    art: 'o',
    title: 'Monte o Morango',
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#5c1420',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe8ee',
      ink: '#631424',
      accent: '#e83b55',
      confetti: ['#e83b55', '#58b368', '#ffd23f', '#ffffff', '#ff8fb1', '#5ee08a', '#7fd3ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo do morango',
        x: 480,
        y: 535,
        z: 0,
        draw: (c) => {
          const berry = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(0, -145);
            c2.bezierCurveTo(175, -145, 170, 55, 0, 175);
            c2.bezierCurveTo(-170, 55, -175, -145, 0, -145);
            c2.closePath();
          };
          shapeS(c, berry, '#ff475e', '#cc2239', 14);
          [[-85, -55], [85, -55], [-65, 55], [65, 55], [0, 105]].forEach(([x, y]) => {
            dot(c, x, y, 7, '#ffe066');
          });
          cuteFace(c, { y: -4, eyeX: 42, eyeR: 12, smileR: 22 });
        },
      },
      {
        name: 'Folhinhas verdes',
        x: 480,
        y: 355,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.05 }),
        draw: (c) => {
          limbs(c, [{ pts: [[0, 0], [0, -56]], w: 18 }], '#3d8a3d');
          const leaves = both(
            ell(-78, 10, 56, 22, -0.3),
            ell(78, 10, 56, 22, 0.3),
            ell(-34, 24, 48, 22, 0.2),
            ell(34, 24, 48, 22, -0.2),
            ell(0, 26, 44, 24)
          );
          strokep(c, leaves, OUT, 14);
          fillp(c, leaves, '#58c958');
        },
      },
    ],
  },

  /* 7. Abacaxi */
  {
    id: 'abacaxi',
    category: 'comidas',
    name: 'Abacaxi',
    short: 'Abacaxi',
    art: 'o',
    title: 'Monte o Abacaxi',
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#4a3208',
    guideLine: '#ffffff',
    theme: {
      paper: '#fff7db',
      ink: '#543c08',
      accent: '#f0a600',
      confetti: ['#f0a600', '#58b368', '#ffd23f', '#2b3446', '#ffffff', '#ff8fb1', '#4dabf7', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Coroa de folhas',
        x: 480,
        y: 285,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          shapeS(c, poly([[-95, 75], [-125, -45], [-25, 45]]), '#4ab856', '#2e8a38', 8);
          shapeS(c, poly([[95, 75], [125, -45], [25, 45]]), '#4ab856', '#2e8a38', 8);
          shapeS(c, poly([[-58, 75], [0, -95], [58, 75]]), '#58c964', '#389c42', 10);
        },
      },
      {
        name: 'Corpo dourado',
        x: 480,
        y: 535,
        z: 1,
        draw: (c) => {
          const p = ell(0, 0, 148, 178);
          shapeS(c, p, '#ffd23f', '#e0a400', 14);
          clipRun(c, p, () => {
            for (let i = -240; i <= 240; i += 65) {
              line(c, [[i - 160, -180], [i + 160, 180]], 'rgba(180,110,0,.35)', 6);
              line(c, [[i + 160, -180], [i - 160, 180]], 'rgba(180,110,0,.35)', 6);
            }
          });
          strokep(c, p);
          c.beginPath();
          c.arc(0, 35, 28, 0.15 * Math.PI, 0.85 * Math.PI);
          c.lineWidth = 7;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
      {
        name: 'Óculos descolados',
        x: 480,
        y: 490,
        z: 2,
        draw: (c) => {
          line(c, [[-88, -8], [88, -8]], OUT, 10);
          shapeS(c, rr(-88, -28, 76, 46, 14), '#2b3446', '#161b26', 5);
          shapeS(c, rr(12, -28, 76, 46, 14), '#2b3446', '#161b26', 5);
          line(c, [[-70, -14], [-52, 6]], 'rgba(255,255,255,.7)', 6);
          line(c, [[30, -14], [48, 6]], 'rgba(255,255,255,.7)', 6);
        },
      },
    ],
  },

  /* 8. Brigadeiro */
  {
    id: 'brigadeiro',
    category: 'comidas',
    name: 'Brigadeiro',
    short: 'Brigadeiro',
    art: 'o',
    title: 'Monte o Brigadeiro',
    bg: bgStand,
    fx: fxSprinkles,
    guide: '#3a1e10',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f7ece6',
      ink: '#4d2818',
      accent: '#7a4224',
      confetti: ['#7a4224', '#ff6b9d', '#ffd23f', '#4dabf7', '#ffffff', '#5ee08a', '#b388ff', '#a86a34', '#fff3c0'],
    },
    parts: [
      {
        name: 'Forminha de papel',
        x: 480,
        y: 635,
        z: 0,
        draw: (c) => {
          const cup = poly([[-175, -55], [175, -55], [128, 95], [-128, 95]]);
          shapeS(c, cup, '#ff6b9d', '#d63e75', 11);
          clipRun(c, cup, () => {
            [-100, -50, 0, 50, 100].forEach((x) => line(c, [[x, -55], [x * 0.74, 95]], 'rgba(130,20,60,.3)', 7));
          });
          strokep(c, cup);
        },
      },
      {
        name: 'Docinho de chocolate',
        x: 480,
        y: 475,
        z: 1,
        draw: (c) => {
          shapeS(c, circ(0, 0, 145), '#6b3a22', '#472210', 15);
          cuteFace(c, { y: 12, eyeX: 45, eyeR: 13, smileR: 22, col: '#ffffff', blush: true });
        },
      },
      {
        name: 'Granulado',
        x: 480,
        y: 405,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 3 }),
        draw: (c) => {
          [
            [-75, -25, 0.5, '#4a2410'],
            [-18, -48, -0.4, '#4a2410'],
            [48, -32, 0.3, '#4a2410'],
            [86, 12, -0.7, '#4a2410'],
            [-95, 22, -0.3, '#4a2410'],
            [12, -12, 0.8, '#4a2410'],
          ].forEach(([x, y, r, col]) => {
            c.save();
            c.translate(x as number, y as number);
            c.rotate(r as number);
            shape(c, rr(-18, -7, 36, 14, 7), col as string, 4);
            c.restore();
          });
        },
      },
    ],
  },

  /* 9. Pipoca no balde */
  {
    id: 'pipoca',
    category: 'comidas',
    name: 'Pipoca no balde',
    short: 'Pipoca',
    art: 'a',
    title: 'Monte a Pipoca',
    bg: bgStand,
    fx: fxSprinkles,
    guide: '#5c1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffece8',
      ink: '#5e1414',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#ffffff', '#ff9f43', '#4dabf7', '#5ee08a', '#ff8fb1', '#2b3446', '#fff3c0'],
    },
    parts: [
      {
        name: 'Pipocas estouradas',
        x: 480,
        y: 355,
        z: 0,
        idle: (tt) => ({ dy: Math.sin(tt * 3) * 4 }),
        draw: (c) => {
          [
            [-105, 45, 48],
            [-38, 12, 56],
            [42, 18, 56],
            [108, 48, 46],
            [-68, -28, 46],
            [0, -45, 52],
            [68, -22, 46],
          ].forEach(([x, y, r]) => {
            shapeS(c, circ(x, y, r), '#fff4c9', '#ffe082', 8);
          });
        },
      },
      {
        name: 'Balde listrado',
        x: 480,
        y: 575,
        z: 1,
        draw: (c) => {
          const bucket = poly([[-165, -155], [165, -155], [122, 145], [-122, 145]]);
          shapeS(c, bucket, '#ffffff', '#e2e6f0', 13);
          clipRun(c, bucket, () => {
            c.fillStyle = '#e8453c';
            c.fillRect(-170, -160, 62, 310);
            c.fillRect(-31, -160, 62, 310);
            c.fillRect(108, -160, 62, 310);
          });
          strokep(c, bucket);
          shapeS(c, rr(-112, -45, 224, 96, 18), '#ffd23f', '#e0a400', 6);
          cuteFace(c, { y: 4, eyeX: 46, eyeR: 11, smileR: 22 });
        },
      },
    ],
  },

  /* 10. Pirulito espiral */
  {
    id: 'pirulito',
    category: 'comidas',
    name: 'Pirulito espiral',
    short: 'Pirulito',
    art: 'o',
    title: 'Monte o Pirulito Espiral',
    bg: bgStand,
    fx: fxSprinkles,
    guide: '#5c1838',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffe9f6',
      ink: '#631842',
      accent: '#ff4d94',
      confetti: ['#ff4d94', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#b388ff', '#ff9f43', '#7fe0c3', '#fff3c0'],
    },
    parts: [
      {
        name: 'Palitinho',
        x: 480,
        y: 635,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-18, -125, 36, 255, 16), '#ffffff', '#dce4f0', 8);
        },
      },
      {
        name: 'Doce espiral',
        x: 480,
        y: 385,
        z: 1,
        idle: (tt) => ({ rot: tt * 0.8 }),
        draw: (c) => {
          shapeS(c, circ(0, 0, 165), '#ff5c9e', '#d63375', 14);
          clipRun(c, circ(0, 0, 165), () => {
            const cols = ['#ffd23f', '#4dabf7', '#5ee08a', '#ff8fb1', '#b388ff', '#ffffff'];
            for (let i = 0; i < 6; i++) {
              c.beginPath();
              c.moveTo(0, 0);
              c.arc(0, 0, 180, (i * TAU) / 6, ((i + 1) * TAU) / 6);
              c.closePath();
              c.fillStyle = cols[i];
              c.fill();
            }
          });
          c.beginPath();
          for (let a = 0; a < Math.PI * 5.6; a += 0.14) {
            const r = a * 8.4;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (a === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
          }
          c.lineWidth = 10;
          c.strokeStyle = OUT;
          c.lineCap = 'round';
          c.stroke();
          strokep(c, circ(0, 0, 165));
        },
      },
      {
        name: 'Laço de fita',
        x: 480,
        y: 558,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-12, 0], [-78, -34], [-78, 34]]), '#ff4d94', '#cc296b', 6);
          shapeS(c, poly([[12, 0], [78, -34], [78, 34]]), '#ff4d94', '#cc296b', 6);
          shapeS(c, circ(0, 0, 20), '#ffd23f', '#e0a400', 4);
        },
      },
    ],
  },
];
