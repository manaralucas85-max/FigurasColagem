import { ModelDef } from '../../engine/types';
import {
  OUT,
  TAU,
  circ,
  ell,
  rr,
  poly,
  starPoly,
  both,
  shape,
  shapeS,
  fillp,
  strokep,
  clipRun,
  limbs,
  line,
  dot,
  eye,
  cuteFace,
  smoothPts,
} from '../../engine/draw';
import {
  bgChristmas,
  bgWarmRoom,
  bgHalloween,
  bgJunina,
  bgMeadow,
  fxSnow,
  fxTwinkle,
  fxSprinkles,
  fxEmbers,
} from '../../engine/backgrounds';

export const natalDatasModels: ModelDef[] = [
  /* 1. Árvore de Natal */
  {
    id: 'arvore-natal',
    category: 'natal-datas',
    name: 'Árvore de Natal',
    short: 'Árvore de Natal',
    art: 'a',
    title: 'Monte a Árvore de Natal',
    featured: true,
    seasonNote: 'Natal',
    bg: bgChristmas,
    fx: fxSnow,
    guide: '#0f2818',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f4ec',
      ink: '#124029',
      accent: '#1f8f55',
      confetti: ['#1f8f55', '#e8453c', '#ffd23f', '#ffffff', '#4dabf7', '#ff8fb1', '#5ee08a', '#ff9f3c', '#fff3c0'],
    },
    parts: [
      {
        name: 'Tronco',
        x: 480,
        y: 690,
        z: 0,
        draw: (c) => {
          const p = rr(-48, -75, 96, 145, 16);
          shapeS(c, p, '#8a5a2b', '#663f1a', 10);
          clipRun(c, p, () => {
            line(c, [[-18, -60], [-18, 60]], 'rgba(60,30,10,.35)', 6);
            line(c, [[16, -60], [16, 60]], 'rgba(60,30,10,.3)', 5);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Camada inferior',
        x: 480,
        y: 555,
        z: 1,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-210, 75);
            c2.quadraticCurveTo(-110, -25, 0, -105);
            c2.quadraticCurveTo(110, -25, 210, 75);
            c2.quadraticCurveTo(0, 105, -210, 75);
            c2.closePath();
          };
          shapeS(c, p, '#2b9348', '#1b6b33', 13);
          clipRun(c, p, () => {
            line(c, [[-170, 50], [170, 50]], 'rgba(255,255,255,.22)', 8);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Camada do meio',
        x: 480,
        y: 430,
        z: 2,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-165, 65);
            c2.quadraticCurveTo(-85, -25, 0, -98);
            c2.quadraticCurveTo(85, -25, 165, 65);
            c2.quadraticCurveTo(0, 92, -165, 65);
            c2.closePath();
          };
          shapeS(c, p, '#38a856', '#227a3c', 12);
          clipRun(c, p, () => {
            line(c, [[-130, 42], [130, 42]], 'rgba(255,255,255,.24)', 7);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Camada superior',
        x: 480,
        y: 310,
        z: 3,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-118, 56);
            c2.quadraticCurveTo(-60, -28, 0, -96);
            c2.quadraticCurveTo(60, -28, 118, 56);
            c2.quadraticCurveTo(0, 78, -118, 56);
            c2.closePath();
          };
          shapeS(c, p, '#4ac068', '#2a8c45', 10);
          strokep(c, p);
        },
      },
      {
        name: 'Bolinhas coloridas',
        x: 480,
        y: 445,
        z: 4,
        draw: (c) => {
          const balls: [number, number, string, number][] = [
            [-95, 130, '#e8453c', 22],
            [85, 140, '#ffd23f', 22],
            [0, 110, '#4dabf7', 20],
            [-68, 5, '#ff8fb1', 21],
            [72, 12, '#e8453c', 21],
            [0, -108, '#ffd23f', 19],
          ];
          balls.forEach(([x, y, col, r]) => {
            shapeS(c, circ(x, y, r), col, col, 4, 5);
            dot(c, x - r * 0.3, y - r * 0.3, r * 0.25, 'rgba(255,255,255,.85)');
          });
        },
      },
      {
        name: 'Estrela',
        x: 480,
        y: 185,
        z: 5,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.08 }),
        draw: (c) => {
          const p = starPoly(0, 0, 56, 26, 5);
          shapeS(c, p, '#ffd23f', '#e0a400', 8);
          dot(c, -10, -12, 7, 'rgba(255,255,255,.75)');
          strokep(c, p);
        },
      },
    ],
  },

  /* 2. Papai Noel */
  {
    id: 'papai-noel',
    category: 'natal-datas',
    name: 'Papai Noel',
    short: 'Papai Noel',
    art: 'o',
    title: 'Monte o Papai Noel',
    seasonNote: 'Natal',
    bg: bgChristmas,
    fx: fxSnow,
    guide: '#3a1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe7e4',
      ink: '#631818',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffffff', '#1f8f55', '#ffd23f', '#5ee08a', '#2b3446', '#ff8fb1', '#8fd3ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Saco de presentes',
        x: 635,
        y: 575,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          const p = both(ell(0, 22, 95, 112), poly([[-45, -75], [45, -75], [30, -105], [-30, -105]]));
          shapeS(c, p, '#a86a34', '#7a4820', 11);
          shape(c, rr(-42, -82, 84, 22, 10), '#ffd23f', 5);
          strokep(c, p);
        },
      },
      {
        name: 'Corpo',
        x: 465,
        y: 570,
        z: 1,
        draw: (c) => {
          // botas
          shapeS(c, ell(-65, 140, 48, 30), '#2b3446', '#181e2b', 6);
          shapeS(c, ell(65, 140, 48, 30), '#2b3446', '#181e2b', 6);
          // casaco
          const body = ell(0, 10, 145, 140);
          shapeS(c, body, '#e8453c', '#c42b22', 14);
          clipRun(c, body, () => {
            c.fillStyle = '#ffffff';
            c.fillRect(-160, 108, 320, 44);
            c.fillRect(-20, -130, 40, 260);
          });
          strokep(c, body);
          // braços
          limbs(c, [{ pts: [[-115, -30], [-162, 35]], w: 46 }, { pts: [[115, -30], [162, 35]], w: 46 }], '#e8453c');
          shapeS(c, circ(-166, 42, 24), '#1f8f55', '#14693c', 5);
          shapeS(c, circ(166, 42, 24), '#1f8f55', '#14693c', 5);
        },
      },
      {
        name: 'Cinto',
        x: 465,
        y: 605,
        z: 2,
        draw: (c) => {
          shape(c, rr(-142, -24, 284, 48, 14), '#2b3446', 6);
          shape(c, rr(-36, -32, 72, 64, 12), '#ffd23f', 6);
          shape(c, rr(-18, -16, 36, 32, 6), '#2b3446', 5);
        },
      },
      {
        name: 'Cabeça',
        x: 465,
        y: 355,
        z: 3,
        draw: (c) => {
          shapeS(c, circ(0, 0, 96), '#ffcfb3', '#f0af8a', 11);
          eye(c, -34, -14, 11);
          eye(c, 34, -14, 11);
          fillp(c, ell(-58, 12, 16, 10), 'rgba(255,110,120,.55)');
          fillp(c, ell(58, 12, 16, 10), 'rgba(255,110,120,.55)');
          shapeS(c, ell(0, 6, 18, 14), '#ff8a7a', '#e86655', 4);
        },
      },
      {
        name: 'Barba',
        x: 465,
        y: 445,
        z: 4,
        draw: (c) => {
          const p = both(
            ell(0, -10, 105, 76),
            circ(-70, 26, 40),
            circ(70, 26, 40),
            circ(-34, 58, 42),
            circ(34, 58, 42),
            circ(0, 70, 44)
          );
          strokep(c, p, OUT, 14);
          fillp(c, p, '#ffffff');
          // bigode
          shapeS(c, ell(-34, -56, 38, 18, -0.2), '#f2f6fa', '#dce5f0', 5);
          shapeS(c, ell(34, -56, 38, 18, 0.2), '#f2f6fa', '#dce5f0', 5);
        },
      },
      {
        name: 'Gorro',
        x: 465,
        y: 235,
        z: 5,
        idle: (tt) => ({ rot: Math.sin(tt * 2.2) * 0.05 }),
        draw: (c) => {
          const hat = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-98, 34);
            c2.quadraticCurveTo(-72, -88, 22, -96);
            c2.quadraticCurveTo(96, -88, 124, 12);
            c2.quadraticCurveTo(60, 20, -98, 34);
            c2.closePath();
          };
          shapeS(c, hat, '#e8453c', '#c42b22', 10);
          shapeS(c, rr(-106, 16, 212, 42, 20), '#ffffff', '#e2ebf4', 7);
          shapeS(c, circ(128, 14, 28), '#ffffff', '#e2ebf4', 6);
        },
      },
    ],
  },

  /* 3. Rena (chifres, nariz vermelho por último) */
  {
    id: 'rena',
    category: 'natal-datas',
    name: 'Rena',
    short: 'Rena',
    art: 'a',
    title: 'Monte a Rena',
    seasonNote: 'Natal',
    bg: bgChristmas,
    fx: fxSnow,
    guide: '#3a2214',
    guideLine: '#ff5a3c',
    theme: {
      paper: '#f7ece1',
      ink: '#542d18',
      accent: '#d9483b',
      confetti: ['#d9483b', '#a86a34', '#ffd23f', '#1f8f55', '#ffffff', '#e8a87c', '#ff5a3c', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Pernas',
        x: 480,
        y: 660,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-95, -55], [-115, 75]], w: 36 },
              { pts: [[-35, -55], [-45, 75]], w: 36 },
              { pts: [[45, -55], [45, 75]], w: 36 },
              { pts: [[105, -55], [120, 75]], w: 36 },
            ],
            '#a86a34'
          );
          [-115, -45, 45, 120].forEach((x) => {
            shape(c, rr(x - 20, 62, 40, 26, 10), '#2b3446', 5);
          });
        },
      },
      {
        name: 'Corpo',
        x: 495,
        y: 545,
        z: 1,
        draw: (c) => {
          // rabinho
          shapeS(c, circ(155, -30, 30), '#f4e6d4', '#d8c4ac', 6);
          const body = ell(0, 0, 148, 96);
          shapeS(c, body, '#b8763e', '#8f5524', 14);
          clipRun(c, body, () => {
            fillp(c, ell(0, 48, 100, 54), '#ecd8be');
          });
          strokep(c, body);
          // coleira com guizo
          shape(c, rr(-115, -75, 90, 26, 12), '#1f8f55', 5);
          shapeS(c, circ(-96, -42, 18), '#ffd23f', '#e0a400', 5);
        },
      },
      {
        name: 'Cabeça',
        x: 370,
        y: 375,
        z: 2,
        draw: (c) => {
          // orelhas
          shapeS(c, ell(-88, -32, 42, 22, -0.4), '#b8763e', '#8f5524', 7);
          shapeS(c, ell(88, -32, 42, 22, 0.4), '#b8763e', '#8f5524', 7);
          const head = ell(0, 0, 92, 95);
          shapeS(c, head, '#b8763e', '#8f5524', 12);
          // focinho bege
          shapeS(c, ell(0, 32, 62, 44), '#ecd8be', '#d2b898', 8);
          eye(c, -34, -22, 12);
          eye(c, 34, -22, 12);
          c.beginPath();
          c.arc(0, 44, 20, 0.15 * Math.PI, 0.85 * Math.PI);
          c.lineWidth = 6;
          c.strokeStyle = OUT;
          c.lineCap = 'round';
          c.stroke();
        },
      },
      {
        name: 'Chifres',
        x: 370,
        y: 235,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-45, 55], [-68, -20], [-95, -55]], w: 20 },
              { pts: [[-62, 10], [-25, -25]], w: 16 },
              { pts: [[-75, -25], [-45, -58]], w: 16 },
              { pts: [[45, 55], [68, -20], [95, -55]], w: 20 },
              { pts: [[62, 10], [25, -25]], w: 16 },
              { pts: [[75, -25], [45, -58]], w: 16 },
            ],
            '#e3be8a'
          );
        },
      },
      {
        name: 'Nariz vermelho',
        x: 370,
        y: 392,
        z: 4,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 6) * 0.06, sy: 1 + Math.sin(tt * 6) * 0.06 }),
        draw: (c) => {
          shapeS(c, circ(0, 0, 32), '#ff3b30', '#c91f16', 7);
          dot(c, -10, -10, 8, 'rgba(255,255,255,.85)');
        },
      },
    ],
  },

  /* 4. Boneco de Neve */
  {
    id: 'boneco-neve',
    category: 'natal-datas',
    name: 'Boneco de Neve',
    short: 'Boneco de Neve',
    art: 'o',
    title: 'Monte o Boneco de Neve',
    seasonNote: 'Natal',
    bg: bgChristmas,
    fx: fxSnow,
    guide: '#163056',
    guideLine: '#ffffff',
    theme: {
      paper: '#e6f3ff',
      ink: '#173866',
      accent: '#2f8ae6',
      confetti: ['#2f8ae6', '#ffffff', '#ff7b3b', '#e8453c', '#ffd23f', '#7fd3ff', '#5ee08a', '#2b3446', '#c9ddf2'],
    },
    parts: [
      {
        name: 'Bola de baixo',
        x: 480,
        y: 635,
        z: 1,
        draw: (c) => {
          const p = ell(0, 0, 148, 128);
          shapeS(c, p, '#ffffff', '#d8e8f8', 14);
          dot(c, 0, -25, 11, '#2b3446');
          dot(c, 0, 28, 11, '#2b3446');
        },
      },
      {
        name: 'Bola do meio',
        x: 480,
        y: 455,
        z: 2,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-95, 0], [-180, -45]], w: 16 },
              { pts: [[-150, -28], [-175, -68]], w: 12 },
              { pts: [[95, 0], [180, -45]], w: 16 },
              { pts: [[150, -28], [175, -68]], w: 12 },
            ],
            '#8a5a2b'
          );
          shapeS(c, ell(0, 0, 112, 98), '#ffffff', '#d8e8f8', 12);
          dot(c, 0, -18, 10, '#2b3446');
          dot(c, 0, 24, 10, '#2b3446');
        },
      },
      {
        name: 'Cachecol',
        x: 480,
        y: 382,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          shapeS(c, rr(12, 0, 48, 112, 16), '#e8453c', '#c42b22', 8);
          shapeS(c, rr(-95, -24, 190, 44, 20), '#ff5a3c', '#d63a1c', 8);
          line(c, [[16, 40], [56, 40]], '#ffd23f', 8);
          line(c, [[16, 76], [56, 76]], '#ffd23f', 8);
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 285,
        z: 4,
        draw: (c) => {
          shapeS(c, circ(0, 0, 84), '#ffffff', '#d8e8f8', 11);
          eye(c, -28, -16, 11);
          eye(c, 28, -16, 11);
          fillp(c, ell(-48, 8, 14, 9), 'rgba(255,140,160,.6)');
          fillp(c, ell(48, 8, 14, 9), 'rgba(255,140,160,.6)');
          [-26, -13, 0, 13, 26].forEach((x, i) => {
            dot(c, x, 32 + (2 - Math.abs(i - 2)) * 5, 5, OUT);
          });
        },
      },
      {
        name: 'Nariz de cenoura',
        x: 505,
        y: 292,
        z: 5,
        draw: (c) => {
          const p = poly([[-20, -14], [-20, 14], [58, 0]]);
          shapeS(c, p, '#ff8a3c', '#d9661c', 7);
          line(c, [[-6, -6], [-6, 6]], 'rgba(160,60,0,.35)', 4);
          line(c, [[16, -4], [16, 4]], 'rgba(160,60,0,.35)', 4);
        },
      },
      {
        name: 'Cartola',
        x: 480,
        y: 178,
        z: 6,
        draw: (c) => {
          shapeS(c, rr(-58, -55, 116, 86, 12), '#2b3446', '#181e2b', 9);
          shape(c, rr(-58, 6, 116, 22, 4), '#e8453c', 5);
          shapeS(c, rr(-92, 22, 184, 24, 12), '#2b3446', '#181e2b', 6);
        },
      },
    ],
  },

  /* 5. Presente */
  {
    id: 'presente',
    category: 'natal-datas',
    name: 'Presente',
    short: 'Presente',
    art: 'o',
    title: 'Monte o Presente',
    seasonNote: 'Natal',
    bg: bgWarmRoom,
    fx: fxTwinkle,
    guide: '#5a1828',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe9ef',
      ink: '#5e1428',
      accent: '#e84565',
      confetti: ['#e84565', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#ff9f3c', '#b388ff', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Caixa',
        x: 480,
        y: 575,
        z: 1,
        draw: (c) => {
          const p = rr(-165, -140, 330, 280, 26);
          shapeS(c, p, '#ff5a7a', '#d63356', 14);
          clipRun(c, p, () => {
            [[-95, -60], [105, -70], [-85, 65], [95, 70]].forEach(([x, y]) => {
              dot(c, x, y, 22, 'rgba(255,255,255,.22)');
            });
          });
          strokep(c, p);
        },
      },
      {
        name: 'Fita da caixa',
        x: 480,
        y: 575,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-34, -140, 68, 280, 8), '#ffd23f', '#e0a400', 8);
          shapeS(c, rr(-165, -24, 330, 56, 8), '#ffd23f', '#e0a400', 8);
        },
      },
      {
        name: 'Tampa',
        x: 480,
        y: 412,
        z: 3,
        draw: (c) => {
          const p = rr(-185, -45, 370, 90, 22);
          shapeS(c, p, '#ff6e8a', '#dc3b5e', 11);
          shapeS(c, rr(-36, -45, 72, 90, 6), '#ffd23f', '#e0a400', 6);
        },
      },
      {
        name: 'Laço',
        x: 480,
        y: 318,
        z: 4,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.05 }),
        draw: (c) => {
          const left = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-14, 24);
            c2.bezierCurveTo(-150, -90, -165, 55, -14, 38);
            c2.closePath();
          };
          const right = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(14, 24);
            c2.bezierCurveTo(150, -90, 165, 55, 14, 38);
            c2.closePath();
          };
          shapeS(c, left, '#ffd23f', '#e0a400', 9);
          shapeS(c, right, '#ffd23f', '#e0a400', 9);
          shapeS(c, circ(0, 28, 30), '#ffde66', '#e0a400', 6);
        },
      },
    ],
  },

  /* 6. Trenó com presentes */
  {
    id: 'treno-presentes',
    category: 'natal-datas',
    name: 'Trenó com presentes',
    short: 'Trenó',
    art: 'o',
    title: 'Monte o Trenó com Presentes',
    seasonNote: 'Natal',
    bg: bgChristmas,
    fx: fxSnow,
    guide: '#3a1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffece8',
      ink: '#5a1a18',
      accent: '#d6332c',
      confetti: ['#d6332c', '#ffd23f', '#1f8f55', '#4dabf7', '#ffffff', '#ff8fb1', '#5ee08a', '#a86a34', '#fff3c0'],
    },
    parts: [
      {
        name: 'Patins do trenó',
        x: 480,
        y: 678,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: smoothPts([[-245, -30], [-210, 22], [195, 22], [250, -35]], 10), w: 22 },
              { pts: [[-130, -45], [-130, 18]], w: 18 },
              { pts: [[110, -45], [110, 18]], w: 18 },
            ],
            '#ffd23f'
          );
        },
      },
      {
        name: 'Presentes atrás',
        x: 420,
        y: 445,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-95, -55, 110, 120, 14), '#1f8f55', '#15663b', 9);
          shape(c, rr(-52, -55, 24, 120, 4), '#ffd23f', 5);
          shapeS(c, rr(15, -80, 105, 145, 14), '#4dabf7', '#2b7fc4', 9);
          shape(c, rr(56, -80, 24, 145, 4), '#ff5a7a', 5);
        },
      },
      {
        name: 'Saco do Noel',
        x: 565,
        y: 455,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 12, 85, 95), '#a86a34', '#7d4b20', 10);
          shape(c, rr(-36, -82, 72, 22, 10), '#ffd23f', 5);
        },
      },
      {
        name: 'Corpo do trenó',
        x: 480,
        y: 555,
        z: 3,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-225, -85);
            c2.quadraticCurveTo(-185, -85, -145, -20);
            c2.lineTo(115, -20);
            c2.quadraticCurveTo(185, -85, 235, -35);
            c2.quadraticCurveTo(225, 75, 145, 88);
            c2.lineTo(-155, 88);
            c2.quadraticCurveTo(-235, 65, -225, -85);
            c2.closePath();
          };
          shapeS(c, p, '#e8453c', '#b8251e', 14);
          clipRun(c, p, () => {
            line(c, [[-230, -32], [230, -32]], '#ffd23f', 16);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Estrela frontal',
        x: 640,
        y: 555,
        z: 4,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.1 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 40, 18, 5), '#ffd23f', '#e0a400', 6);
        },
      },
    ],
  },

  /* 7. Coelhinho da Páscoa com ovo */
  {
    id: 'coelhinho-pascoa',
    category: 'natal-datas',
    name: 'Coelhinho da Páscoa',
    short: 'Coelhinho da Páscoa',
    art: 'o',
    title: 'Monte o Coelhinho da Páscoa',
    seasonNote: 'Páscoa',
    bg: bgMeadow,
    fx: fxSprinkles,
    guide: '#3a2244',
    guideLine: '#ff8fb1',
    theme: {
      paper: '#fff0f7',
      ink: '#5a1e44',
      accent: '#ec5a96',
      confetti: ['#ec5a96', '#ffd23f', '#7fe0c3', '#a78bfa', '#ffffff', '#ff9f6b', '#8fd3ff', '#5ee08a', '#ffb3c7'],
    },
    parts: [
      {
        name: 'Orelhas',
        x: 480,
        y: 235,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.2) * 0.04 }),
        draw: (c) => {
          [-45, 45].forEach((x, idx) => {
            const r = idx === 0 ? -0.18 : 0.18;
            c.save();
            c.translate(x, 0);
            c.rotate(r);
            shapeS(c, ell(0, 0, 32, 95), '#ffffff', '#e6e2ee', 8);
            fillp(c, ell(0, 6, 17, 62), '#ffb3cb');
            c.restore();
          });
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 590,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(-75, 118, 44, 28), '#ffffff', '#e6e2ee', 6);
          shapeS(c, ell(75, 118, 44, 28), '#ffffff', '#e6e2ee', 6);
          const b = ell(0, 0, 122, 126);
          shapeS(c, b, '#ffffff', '#e6e2ee', 13);
          fillp(c, ell(0, 18, 76, 82), '#ffe6f0');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 382,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 108, 92), '#ffffff', '#e6e2ee', 12);
          eye(c, -36, -12, 12);
          eye(c, 36, -12, 12);
          fillp(c, ell(-62, 16, 16, 10), 'rgba(255,140,170,.6)');
          fillp(c, ell(62, 16, 16, 10), 'rgba(255,140,170,.6)');
          shapeS(c, poly([[-14, 6], [14, 6], [0, 22]]), '#ff7fa8', '#d95782', 4);
          c.beginPath();
          c.arc(-12, 26, 12, 0.1 * Math.PI, 0.9 * Math.PI);
          c.arc(12, 26, 12, 0.1 * Math.PI, 0.9 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
      {
        name: 'Ovo de Páscoa',
        x: 480,
        y: 615,
        z: 3,
        draw: (c) => {
          const egg = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(0, -108);
            c2.bezierCurveTo(95, -105, 100, 95, 0, 105);
            c2.bezierCurveTo(-100, 95, -95, -105, 0, -108);
            c2.closePath();
          };
          shapeS(c, egg, '#a78bfa', '#7c5ce0', 11);
          clipRun(c, egg, () => {
            c.fillStyle = '#ffd23f';
            c.fillRect(-100, -18, 200, 34);
            c.fillStyle = '#7fe0c3';
            c.fillRect(-100, 38, 200, 26);
            [-50, 0, 50].forEach((x) => dot(c, x, -52, 12, '#ff8fb1'));
          });
          strokep(c, egg);
        },
      },
      {
        name: 'Patinhas segurando',
        x: 480,
        y: 595,
        z: 4,
        draw: (c) => {
          shapeS(c, ell(-88, 0, 34, 24, -0.3), '#ffffff', '#e6e2ee', 6);
          shapeS(c, ell(88, 0, 34, 24, 0.3), '#ffffff', '#e6e2ee', 6);
        },
      },
    ],
  },

  /* 8. Abóbora de Halloween sorrindo */
  {
    id: 'abobora-halloween',
    category: 'natal-datas',
    name: 'Abóbora de Halloween',
    short: 'Abóbora de Halloween',
    art: 'a',
    title: 'Monte a Abóbora de Halloween',
    seasonNote: 'Halloween',
    bg: bgHalloween,
    fx: fxTwinkle,
    guide: '#2a120a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff0e0',
      ink: '#4a1b10',
      accent: '#f06a24',
      confetti: ['#f06a24', '#ffd23f', '#7a3ec8', '#2b3446', '#ffffff', '#5ee08a', '#ff9f43', '#b388ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cabo e folha',
        x: 480,
        y: 268,
        z: 0,
        draw: (c) => {
          const stem = poly([[-28, 45], [-18, -55], [32, -62], [22, 45]]);
          shapeS(c, stem, '#4fa04a', '#2f722d', 8);
          shapeS(c, ell(55, 8, 44, 20, -0.4), '#5cb85c', '#3d8a3d', 6);
        },
      },
      {
        name: 'Gomos laterais',
        x: 480,
        y: 515,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(-115, 0, 96, 165), '#e85d1a', '#b8420c', 12);
          shapeS(c, ell(115, 0, 96, 165), '#e85d1a', '#b8420c', 12);
        },
      },
      {
        name: 'Gomo central',
        x: 480,
        y: 515,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 108, 178), '#ff7e2e', '#d95d16', 12);
        },
      },
      {
        name: 'Olhos e nariz',
        x: 480,
        y: 465,
        z: 3,
        draw: (c) => {
          shape(c, poly([[-92, 16], [-52, -46], [-18, 16]]), '#ffe066', 6);
          shape(c, poly([[18, 16], [52, -46], [92, 16]]), '#ffe066', 6);
          shape(c, poly([[-20, 62], [0, 26], [20, 62]]), '#ffe066', 6);
        },
      },
      {
        name: 'Sorriso brilhante',
        x: 480,
        y: 585,
        z: 4,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 4) * 0.03 }),
        draw: (c) => {
          const smile = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-125, -24);
            c2.quadraticCurveTo(0, 56, 125, -24);
            c2.quadraticCurveTo(85, 76, 0, 76);
            c2.quadraticCurveTo(-85, 76, -125, -24);
            c2.closePath();
          };
          shape(c, smile, '#ffe066', 6);
          shape(c, rr(-55, 8, 28, 32, 4), '#ff7e2e', 5);
          shape(c, rr(28, 12, 28, 32, 4), '#ff7e2e', 5);
        },
      },
    ],
  },

  /* 9. Fogueira Junina com bandeirinhas */
  {
    id: 'fogueira-junina',
    category: 'natal-datas',
    name: 'Fogueira Junina',
    short: 'Fogueira Junina',
    art: 'a',
    title: 'Monte a Fogueira Junina',
    seasonNote: 'Festa Junina',
    bg: bgJunina,
    fx: fxEmbers,
    guide: '#3a1a0a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff1e0',
      ink: '#4d2310',
      accent: '#ff6b2b',
      confetti: ['#ff6b2b', '#ffd23f', '#4dabf7', '#5ee08a', '#ff5a7a', '#ffffff', '#a86a34', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Bandeirinhas',
        x: 480,
        y: 235,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.03 }),
        draw: (c) => {
          const rope = smoothPts([[-270, -45], [0, 35], [270, -45]], 10);
          line(c, rope, '#ffffff', 6);
          const cols = ['#ff5a3c', '#ffd23f', '#4dabf7', '#5ee08a', '#ff8fb1'];
          [-200, -100, 0, 100, 200].forEach((x, i) => {
            const y = -45 + (1 - Math.abs(x) / 270) * 68;
            const flag = poly([[x - 32, y], [x + 32, y], [x + 32, y + 66], [x, y + 44], [x - 32, y + 66]]);
            shapeS(c, flag, cols[i % 5], cols[i % 5], 5);
          });
        },
      },
      {
        name: 'Lenha',
        x: 480,
        y: 665,
        z: 1,
        draw: (c) => {
          [-0.28, 0.28].forEach((r) => {
            c.save();
            c.rotate(r);
            shapeS(c, rr(-165, -28, 330, 56, 24), '#8a5a2b', '#5c3816', 9);
            shape(c, circ(145, 0, 22), '#e3be8a', 5);
            c.restore();
          });
          shapeS(c, rr(-155, 8, 310, 54, 24), '#9e6834', '#6b421c', 9);
          shape(c, circ(136, 35, 22), '#e3be8a', 5);
        },
      },
      {
        name: 'Chama externa',
        x: 480,
        y: 495,
        z: 2,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 9) * 0.05 }),
        draw: (c) => {
          const f = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(0, -175);
            c2.bezierCurveTo(65, -90, 155, -25, 130, 95);
            c2.quadraticCurveTo(85, 155, 0, 155);
            c2.quadraticCurveTo(-85, 155, -130, 95);
            c2.bezierCurveTo(-155, -25, -65, -90, 0, -175);
            c2.closePath();
          };
          shapeS(c, f, '#ff6b2b', '#d94816', 12);
        },
      },
      {
        name: 'Chama interna',
        x: 480,
        y: 535,
        z: 3,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 11) * 0.06, sy: 1 + Math.cos(tt * 11) * 0.05 }),
        draw: (c) => {
          const f = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(0, -125);
            c2.bezierCurveTo(45, -65, 95, -15, 78, 70);
            c2.quadraticCurveTo(45, 115, 0, 115);
            c2.quadraticCurveTo(-45, 115, -78, 70);
            c2.bezierCurveTo(-95, -15, -45, -65, 0, -125);
            c2.closePath();
          };
          shapeS(c, f, '#ffd23f', '#f5a600', 8);
          fillp(c, ell(0, 55, 36, 48), '#fff6b8');
        },
      },
    ],
  },

  /* 10. Bolo de Aniversário com velinhas */
  {
    id: 'bolo-aniversario',
    category: 'natal-datas',
    name: 'Bolo de Aniversário',
    short: 'Bolo de Aniversário',
    art: 'o',
    title: 'Monte o Bolo de Aniversário',
    seasonNote: 'Aniversário',
    bg: bgWarmRoom,
    fx: fxSprinkles,
    guide: '#4a1b30',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffeaf3',
      ink: '#5c1838',
      accent: '#ff5c8d',
      confetti: ['#ff5c8d', '#ffd23f', '#7fe0c3', '#4dabf7', '#ffffff', '#b388ff', '#ff9f43', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Prato',
        x: 480,
        y: 720,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-235, -24, 470, 42, 20), '#ffffff', '#d8e2ee', 8);
          shapeS(c, rr(-90, 14, 180, 32, 12), '#e6edf6', '#c2cedf', 6);
        },
      },
      {
        name: 'Andar de baixo',
        x: 480,
        y: 605,
        z: 1,
        draw: (c) => {
          const p = rr(-190, -90, 380, 180, 26);
          shapeS(c, p, '#ff8fb1', '#e0638a', 14);
          clipRun(c, p, () => {
            c.fillStyle = '#fff5cc';
            c.fillRect(-200, -12, 400, 30);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Andar de cima',
        x: 480,
        y: 445,
        z: 2,
        draw: (c) => {
          const p = rr(-135, -80, 270, 160, 24);
          shapeS(c, p, '#7fe0c3', '#4ab897', 12);
          clipRun(c, p, () => {
            c.fillStyle = '#ffffff';
            c.fillRect(-150, -12, 300, 26);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Cobertura de glacê',
        x: 480,
        y: 382,
        z: 3,
        draw: (c) => {
          const p = both(
            rr(-142, -30, 284, 52, 22),
            circ(-105, 22, 22),
            circ(-52, 34, 24),
            circ(0, 26, 22),
            circ(52, 34, 24),
            circ(105, 22, 22)
          );
          strokep(c, p, OUT, 14);
          fillp(c, p, '#fff5e4');
          [[-80, -6, '#ff5c8d'], [-25, 2, '#4dabf7'], [32, -8, '#ffd23f'], [85, 4, '#b388ff']].forEach(([x, y, col]) => {
            dot(c, x as number, y as number, 8, col as string);
          });
        },
      },
      {
        name: 'Velinhas',
        x: 480,
        y: 268,
        z: 4,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 8) * 0.03 }),
        draw: (c) => {
          [-70, 0, 70].forEach((x, idx) => {
            const cols = ['#ffd23f', '#ff5c8d', '#4dabf7'];
            shapeS(c, rr(x - 16, -24, 32, 105, 10), cols[idx], cols[idx], 5);
            // chama
            const f = (c2: CanvasRenderingContext2D) => {
              c2.moveTo(x, -76);
              c2.quadraticCurveTo(x + 22, -45, x, -28);
              c2.quadraticCurveTo(x - 22, -45, x, -76);
              c2.closePath();
            };
            shapeS(c, f, '#ff9f3c', '#ff7b00', 3, 5);
            dot(c, x, -46, 6, '#fff8c4');
          });
        },
      },
    ],
  },
];
