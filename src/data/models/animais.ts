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
  eye,
  cuteFace,
  smoothPts,
} from '../../engine/draw';
import {
  bgSavanna,
  bgMeadow,
  bgFarm,
  bgJungle,
  bgPond,
  bgLeaf,
  fxClouds,
  fxLeaves,
  fxPetals,
  fxFireflies,
} from '../../engine/backgrounds';

export const animaisModels: ModelDef[] = [
  /* 1. Leão (juba por último!) */
  {
    id: 'leao',
    category: 'animais',
    name: 'Leão',
    short: 'Leão',
    art: 'o',
    title: 'Monte o Leão',
    featured: true,
    bg: bgSavanna,
    fx: fxClouds,
    guide: '#5c3010',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3de',
      ink: '#633312',
      accent: '#e87f24',
      confetti: ['#e87f24', '#ffd23f', '#a85a1c', '#ffffff', '#5ee08a', '#ff5a3c', '#ffbe55', '#8a5a2b', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cauda',
        x: 645,
        y: 625,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.08 }),
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[-60, 20], [10, 40], [58, -15]], 8), w: 20 }], '#f5b841');
          shapeS(c, ell(66, -26, 26, 32, 0.5), '#b85a1a', '#8c3d0b', 6);
        },
      },
      {
        name: 'Corpo e patas',
        x: 480,
        y: 615,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-80, 10], [-95, 115]], w: 42 },
              { pts: [[80, 10], [95, 115]], w: 42 },
            ],
            '#f5b841'
          );
          shapeS(c, ell(0, 0, 128, 108), '#f5b841', '#d69724', 13);
          fillp(c, ell(0, 18, 76, 72), '#ffe6a3');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 385,
        z: 3,
        draw: (c) => {
          shapeS(c, circ(-78, -62, 28), '#f5b841', '#d69724', 6);
          shapeS(c, circ(78, -62, 28), '#f5b841', '#d69724', 6);
          shapeS(c, circ(0, 0, 96), '#f5b841', '#d69724', 11);
          shapeS(c, ell(0, 26, 52, 36), '#ffe6a3', '#e8ca7a', 6);
          eye(c, -34, -14, 12);
          eye(c, 34, -14, 12);
          shapeS(c, poly([[-16, 4], [16, 4], [0, 22]]), '#6b3e1a', '#4a280d', 4);
          c.beginPath();
          c.arc(-12, 28, 12, 0.1 * Math.PI, 0.9 * Math.PI);
          c.arc(12, 28, 12, 0.1 * Math.PI, 0.9 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
      {
        name: 'Juba',
        x: 480,
        y: 385,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 1.8) * 0.04 }),
        draw: (c) => {
          const pts: [number, number][] = [];
          for (let i = 0; i < 24; i++) {
            const a = (i / 24) * TAU;
            const r = i % 2 === 0 ? 156 : 124;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
          }
          const mane = poly(pts);
          shapeS(c, mane, '#c4621a', '#96440b', 12);
          // abertura no centro só visual
          shape(c, circ(0, 0, 92), '#c4621a', 4);
        },
      },
    ],
  },

  /* 2. Elefante (tromba) */
  {
    id: 'elefante',
    category: 'animais',
    name: 'Elefante',
    short: 'Elefante',
    art: 'o',
    title: 'Monte o Elefante',
    bg: bgSavanna,
    fx: fxClouds,
    guide: '#2a3548',
    guideLine: '#ffffff',
    theme: {
      paper: '#eaf2fa',
      ink: '#243a54',
      accent: '#5a8fd6',
      confetti: ['#5a8fd6', '#9ab8db', '#ffd23f', '#ff8fb1', '#ffffff', '#5ee08a', '#7fd3ff', '#a78bfa', '#fff3c0'],
    },
    parts: [
      {
        name: 'Orelhas',
        x: 480,
        y: 375,
        z: 0,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 2.5) * 0.04 }),
        draw: (c) => {
          shapeS(c, ell(-128, 0, 74, 102, -0.2), '#8aa8cc', '#6786ab', 11);
          fillp(c, ell(-128, 8, 46, 68, -0.2), '#ffb3c7');
          shapeS(c, ell(128, 0, 74, 102, 0.2), '#8aa8cc', '#6786ab', 11);
          fillp(c, ell(128, 8, 46, 68, 0.2), '#ffb3c7');
        },
      },
      {
        name: 'Corpo e patas',
        x: 495,
        y: 605,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-90, 20], [-95, 118]], w: 54 },
              { pts: [[80, 20], [85, 118]], w: 54 },
            ],
            '#8aa8cc'
          );
          shapeS(c, ell(0, 0, 152, 115), '#95b4d9', '#6e8fb8', 14);
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 390,
        z: 2,
        draw: (c) => {
          shapeS(c, circ(0, 0, 98), '#95b4d9', '#6e8fb8', 12);
          eye(c, -42, -14, 12);
          eye(c, 42, -14, 12);
          fillp(c, ell(-62, 14, 15, 9), 'rgba(255,140,160,.6)');
          fillp(c, ell(62, 14, 15, 9), 'rgba(255,140,160,.6)');
        },
      },
      {
        name: 'Tromba',
        x: 480,
        y: 472,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2.4) * 0.08 }),
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[0, -55], [0, 15], [22, 65], [64, 52]], 10), w: 46 }], '#95b4d9');
        },
      },
    ],
  },

  /* 3. Girafa (pescoço em peças) */
  {
    id: 'girafa',
    category: 'animais',
    name: 'Girafa',
    short: 'Girafa',
    art: 'a',
    title: 'Monte a Girafa',
    bg: bgSavanna,
    fx: fxClouds,
    guide: '#5c3d10',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff7de',
      ink: '#5c3c12',
      accent: '#f0a629',
      confetti: ['#f0a629', '#a86a34', '#ffd23f', '#5ee08a', '#ffffff', '#ff8a3c', '#8fd3ff', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo e pernas',
        x: 500,
        y: 660,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-75, 10], [-85, 115]], w: 28 },
              { pts: [[-25, 10], [-25, 115]], w: 28 },
              { pts: [[35, 10], [35, 115]], w: 28 },
              { pts: [[85, 10], [95, 115]], w: 28 },
            ],
            '#ffd24d'
          );
          shapeS(c, ell(0, -10, 118, 76), '#ffd24d', '#e0ae24', 12);
          [[-45, -18], [15, -28], [55, 4], [-10, 16]].forEach(([x, y]) => dot(c, x, y, 16, '#a86a34'));
        },
      },
      {
        name: 'Pescoço (parte 1)',
        x: 420,
        y: 515,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-28, -72, 56, 144, 24), '#ffd24d', '#e0ae24', 8);
          dot(c, -6, -24, 13, '#a86a34');
          dot(c, 8, 28, 14, '#a86a34');
        },
      },
      {
        name: 'Pescoço (parte 2)',
        x: 420,
        y: 382,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-26, -72, 52, 144, 22), '#ffd24d', '#e0ae24', 8);
          dot(c, 8, -22, 13, '#a86a34');
          dot(c, -8, 28, 12, '#a86a34');
        },
      },
      {
        name: 'Cabeça',
        x: 420,
        y: 242,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-24, -42], [-34, -85]], w: 12 }, { pts: [[24, -42], [34, -85]], w: 12 }], '#a86a34');
          dot(c, -34, -88, 12, '#8a5020');
          dot(c, 34, -88, 12, '#8a5020');
          shapeS(c, ell(-68, -24, 30, 15, -0.3), '#ffd24d', '#e0ae24', 6);
          shapeS(c, ell(68, -24, 30, 15, 0.3), '#ffd24d', '#e0ae24', 6);
          shapeS(c, ell(0, 0, 62, 58), '#ffd24d', '#e0ae24', 10);
          shapeS(c, ell(0, 26, 48, 30), '#ffe9b3', '#e8ca7a', 6);
          eye(c, -26, -12, 10);
          eye(c, 26, -12, 10);
          dot(c, -12, 18, 4, '#6b3e1a');
          dot(c, 12, 18, 4, '#6b3e1a');
        },
      },
    ],
  },

  /* 4. Zebra (listras) */
  {
    id: 'zebra',
    category: 'animais',
    name: 'Zebra',
    short: 'Zebra',
    art: 'a',
    title: 'Monte a Zebra',
    bg: bgSavanna,
    fx: fxClouds,
    guide: '#2b3446',
    guideLine: '#ffffff',
    theme: {
      paper: '#eef1f6',
      ink: '#222b3d',
      accent: '#3e4a63',
      confetti: ['#3e4a63', '#ffffff', '#ffd23f', '#5ee08a', '#ff8fb1', '#4dabf7', '#ff9f43', '#8d99ae', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo e patas',
        x: 505,
        y: 625,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-90, 15], [-95, 118]], w: 32 },
              { pts: [[-30, 15], [-30, 118]], w: 32 },
              { pts: [[40, 15], [40, 118]], w: 32 },
              { pts: [[95, 15], [105, 118]], w: 32 },
            ],
            '#ffffff'
          );
          shapeS(c, ell(0, 0, 138, 92), '#ffffff', '#dce4f0', 13);
        },
      },
      {
        name: 'Pescoço e cabeça',
        x: 375,
        y: 425,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-36, -30, 72, 165, 28), '#ffffff', '#dce4f0', 10);
          shapeS(c, ell(-20, -68, 74, 54, -0.2), '#ffffff', '#dce4f0', 10);
          shapeS(c, ell(-74, -52, 34, 30), '#4a5568', '#2d3748', 6);
          eye(c, -22, -78, 10);
        },
      },
      {
        name: 'Listras',
        x: 475,
        y: 545,
        z: 2,
        draw: (c) => {
          [
            [[-45, 30], [5, 70]],
            [[-5, 15], [45, 65]],
            [[45, 25], [85, 85]],
            [[95, 35], [135, 95]],
            [[-115, -135], [-75, -110]],
            [[-115, -90], [-75, -65]],
          ].forEach(([a, b]) => {
            line(c, [a as [number, number], b as [number, number]], '#2b3446', 16);
          });
        },
      },
      {
        name: 'Crina moicano',
        x: 420,
        y: 385,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.04 }),
        draw: (c) => {
          for (let i = 0; i < 5; i++) {
            shapeS(c, rr(-16, -90 + i * 36, 40, 26, 8), '#2b3446', '#161b26', 5);
          }
        },
      },
    ],
  },

  /* 5. Macaco */
  {
    id: 'macaco',
    category: 'animais',
    name: 'Macaco',
    short: 'Macaco',
    art: 'o',
    title: 'Monte o Macaco',
    bg: bgJungle,
    fx: fxLeaves,
    guide: '#4a2810',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff2e2',
      ink: '#592e12',
      accent: '#b8622a',
      confetti: ['#b8622a', '#ffd23f', '#58b368', '#f4c794', '#ffffff', '#ff8a3c', '#8fd08a', '#6b3e1a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cauda enrolada',
        x: 635,
        y: 585,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.8) * 0.08 }),
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[-60, 40], [20, 45], [65, -20], [40, -78], [0, -65]], 10), w: 22 }], '#9e5324');
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 590,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-75, -35], [-145, -75]], w: 32 },
              { pts: [[75, -35], [145, -75]], w: 32 },
              { pts: [[-60, 80], [-85, 138]], w: 34 },
              { pts: [[60, 80], [85, 138]], w: 34 },
            ],
            '#9e5324'
          );
          shapeS(c, ell(0, 12, 108, 114), '#9e5324', '#753912', 12);
          fillp(c, ell(0, 18, 68, 76), '#f7d3a6');
        },
      },
      {
        name: 'Orelhas',
        x: 480,
        y: 355,
        z: 2,
        draw: (c) => {
          shapeS(c, circ(-112, 0, 38), '#9e5324', '#753912', 8);
          fillp(c, circ(-112, 0, 22), '#f7d3a6');
          shapeS(c, circ(112, 0, 38), '#9e5324', '#753912', 8);
          fillp(c, circ(112, 0, 22), '#f7d3a6');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 365,
        z: 3,
        draw: (c) => {
          shapeS(c, circ(0, 0, 96), '#9e5324', '#753912', 11);
          fillp(c, ell(-32, -20, 42, 42), '#f7d3a6');
          fillp(c, ell(32, -20, 42, 42), '#f7d3a6');
          fillp(c, ell(0, 26, 72, 52), '#f7d3a6');
          cuteFace(c, { y: 4, eyeX: 34, eyeR: 12, smileR: 26 });
          dot(c, -10, 6, 4, '#5c2d10');
          dot(c, 10, 6, 4, '#5c2d10');
        },
      },
      {
        name: 'Banana',
        x: 330,
        y: 485,
        z: 4,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          const ban = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-45, -35);
            c2.quadraticCurveTo(10, 50, 55, -20);
            c2.quadraticCurveTo(5, 18, -45, -35);
            c2.closePath();
          };
          shapeS(c, ban, '#ffd23f', '#e0a400', 6);
        },
      },
    ],
  },

  /* 6. Raposa */
  {
    id: 'raposa',
    category: 'animais',
    name: 'Raposa',
    short: 'Raposa',
    art: 'a',
    title: 'Monte a Raposa',
    bg: bgMeadow,
    fx: fxLeaves,
    guide: '#5c2410',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffede0',
      ink: '#632710',
      accent: '#eb6424',
      confetti: ['#eb6424', '#ffffff', '#2b3446', '#ffd23f', '#58b368', '#ff9f43', '#ff8fb1', '#8fd08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cauda fofa',
        x: 625,
        y: 625,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.06 }),
        draw: (c) => {
          const tail = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-75, 45);
            c2.quadraticCurveTo(-15, -80, 95, -55);
            c2.quadraticCurveTo(125, 25, 35, 75);
            c2.closePath();
          };
          shapeS(c, tail, '#eb6424', '#bf4510', 11);
          clipRun(c, tail, () => {
            fillp(c, circ(78, -22, 42), '#ffffff');
          });
          strokep(c, tail);
        },
      },
      {
        name: 'Corpo',
        x: 475,
        y: 595,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 108, 122), '#eb6424', '#bf4510', 13);
          fillp(c, ell(0, 14, 62, 92), '#ffffff');
          limbs(c, [{ pts: [[-50, 95], [-55, 132]], w: 30 }, { pts: [[50, 95], [55, 132]], w: 30 }], '#2b3446');
        },
      },
      {
        name: 'Orelhas',
        x: 475,
        y: 285,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-92, 55], [-85, -55], [-20, 20]]), '#eb6424', '#bf4510', 8);
          fillp(c, poly([[-78, 35], [-74, -26], [-35, 14]]), '#2b3446');
          shapeS(c, poly([[92, 55], [85, -55], [20, 20]]), '#eb6424', '#bf4510', 8);
          fillp(c, poly([[78, 35], [74, -26], [35, 14]]), '#2b3446');
        },
      },
      {
        name: 'Cabeça',
        x: 475,
        y: 382,
        z: 3,
        draw: (c) => {
          const head = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-110, 0);
            c2.quadraticCurveTo(-90, -82, 0, -82);
            c2.quadraticCurveTo(90, -82, 110, 0);
            c2.quadraticCurveTo(75, 78, 0, 84);
            c2.quadraticCurveTo(-75, 78, -110, 0);
            c2.closePath();
          };
          shapeS(c, head, '#eb6424', '#bf4510', 11);
          clipRun(c, head, () => {
            fillp(c, ell(-64, 48, 60, 44), '#ffffff');
            fillp(c, ell(64, 48, 60, 44), '#ffffff');
          });
          strokep(c, head);
          eye(c, -42, -8, 12);
          eye(c, 42, -8, 12);
          shape(c, circ(0, 42, 15), '#2b3446', 4);
        },
      },
    ],
  },

  /* 7. Coruja */
  {
    id: 'coruja',
    category: 'animais',
    name: 'Coruja',
    short: 'Coruja',
    art: 'a',
    title: 'Monte a Coruja',
    bg: bgJungle,
    fx: fxFireflies,
    guide: '#361f4a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f1e8ff',
      ink: '#422266',
      accent: '#7a4bc9',
      confetti: ['#7a4bc9', '#ffd23f', '#ff8fb1', '#ffffff', '#5ee08a', '#b388ff', '#ff9f43', '#4dabf7', '#fff3c0'],
    },
    parts: [
      {
        name: 'Galho',
        x: 480,
        y: 715,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-255, -20, 510, 42, 18), '#8a5a2b', '#633d19', 8);
          shapeS(c, ell(210, -34, 34, 16, -0.5), '#5cb85c', '#3d8a3d', 5);
        },
      },
      {
        name: 'Asas',
        x: 480,
        y: 525,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.04 }),
        draw: (c) => {
          shapeS(c, ell(-145, 0, 55, 110, 0.25), '#683db5', '#4c288c', 10);
          shapeS(c, ell(145, 0, 55, 110, -0.25), '#683db5', '#4c288c', 10);
        },
      },
      {
        name: 'Corpo e barriga',
        x: 480,
        y: 500,
        z: 2,
        draw: (c) => {
          // orelhinhas
          shapeS(c, poly([[-125, -110], [-95, -185], [-45, -125]]), '#7a4bc9', '#562f9c', 7);
          shapeS(c, poly([[125, -110], [95, -185], [45, -125]]), '#7a4bc9', '#562f9c', 7);
          shapeS(c, ell(0, 0, 145, 175), '#7a4bc9', '#562f9c', 14);
          shapeS(c, ell(0, 62, 95, 92), '#f2e8ff', '#d5c2f0', 8);
          [-35, 0, 35].forEach((x) => {
            c.beginPath();
            c.arc(x, 55, 16, 0.1 * Math.PI, 0.9 * Math.PI);
            c.lineWidth = 5;
            c.strokeStyle = '#7a4bc9';
            c.stroke();
          });
          // patinhas
          shape(c, ell(-55, 185, 28, 16), '#ff9f43', 5);
          shape(c, ell(55, 185, 28, 16), '#ff9f43', 5);
        },
      },
      {
        name: 'Olhos e bico',
        x: 480,
        y: 425,
        z: 3,
        draw: (c) => {
          shape(c, circ(-55, 0, 52), '#ffffff', 7);
          shape(c, circ(55, 0, 52), '#ffffff', 7);
          eye(c, -52, 0, 24);
          eye(c, 52, 0, 24);
          shapeS(c, poly([[-22, 16], [22, 16], [0, 54]]), '#ff9f43', '#d97a1c', 6);
        },
      },
    ],
  },

  /* 8. Gatinho */
  {
    id: 'gatinho',
    category: 'animais',
    name: 'Gatinho',
    short: 'Gatinho',
    art: 'o',
    title: 'Monte o Gatinho',
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#4a2810',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3e6',
      ink: '#5c2f14',
      accent: '#ff9642',
      confetti: ['#ff9642', '#ff6b8a', '#ffd23f', '#ffffff', '#7fe0c3', '#4dabf7', '#5ee08a', '#b388ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Rabinho',
        x: 615,
        y: 625,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.08 }),
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[-55, 45], [20, 45], [58, -10], [32, -65]], 10), w: 28 }], '#ff9642');
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 590,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 108, 122), '#ff9642', '#d97222', 13);
          fillp(c, ell(0, 16, 65, 84), '#fff3e0');
          shapeS(c, rr(-78, -95, 156, 28, 12), '#ff5c8a', '#d63366', 5);
          shapeS(c, circ(0, -64, 16), '#ffd23f', '#e0a400', 4);
        },
      },
      {
        name: 'Orelhas',
        x: 480,
        y: 280,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-102, 58], [-86, -54], [-18, 18]]), '#ff9642', '#d97222', 8);
          fillp(c, poly([[-84, 38], [-74, -28], [-32, 16]]), '#ff9ec0');
          shapeS(c, poly([[102, 58], [86, -54], [18, 18]]), '#ff9642', '#d97222', 8);
          fillp(c, poly([[84, 38], [74, -28], [32, 16]]), '#ff9ec0');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 382,
        z: 3,
        draw: (c) => {
          shapeS(c, ell(0, 0, 112, 92), '#ff9642', '#d97222', 12);
          eye(c, -40, -10, 13);
          eye(c, 40, -10, 13);
          shape(c, poly([[-12, 10], [12, 10], [0, 24]]), '#ff6b9d', 4);
          // bigodes
          line(c, [[-65, 14], [-125, 6]], OUT, 5);
          line(c, [[-65, 30], [-125, 36]], OUT, 5);
          line(c, [[65, 14], [125, 6]], OUT, 5);
          line(c, [[65, 30], [125, 36]], OUT, 5);
        },
      },
    ],
  },

  /* 9. Cachorrinho */
  {
    id: 'cachorrinho',
    category: 'animais',
    name: 'Cachorrinho',
    short: 'Cachorrinho',
    art: 'o',
    title: 'Monte o Cachorrinho',
    bg: bgFarm,
    fx: fxClouds,
    guide: '#4a2810',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff4e6',
      ink: '#593112',
      accent: '#c97b3e',
      confetti: ['#c97b3e', '#4dabf7', '#ffd23f', '#ff5a3c', '#ffffff', '#5ee08a', '#f2c185', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Rabinho',
        x: 610,
        y: 620,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 8) * 0.14 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-45, 25], [45, -35]], w: 28 }], '#c97b3e');
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 590,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 110, 122), '#e3a568', '#bd7c3e', 13);
          fillp(c, ell(0, 18, 64, 82), '#fff2dc');
          shapeS(c, rr(-78, -94, 156, 28, 12), '#4dabf7', '#2b7fc4', 5);
          shapeS(c, circ(0, -64, 15), '#ffd23f', '#e0a400', 4);
        },
      },
      {
        name: 'Orelhas caídas',
        x: 480,
        y: 385,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.04 }),
        draw: (c) => {
          shapeS(c, ell(-118, 10, 38, 78, 0.25), '#9e5624', '#753c14', 9);
          shapeS(c, ell(118, 10, 38, 78, -0.25), '#9e5624', '#753c14', 9);
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 375,
        z: 3,
        draw: (c) => {
          shapeS(c, ell(0, 0, 104, 94), '#e3a568', '#bd7c3e', 11);
          fillp(c, circ(-42, -14, 34), '#9e5624');
          shapeS(c, ell(0, 28, 56, 42), '#fff2dc', '#e8d4b4', 6);
          eye(c, -40, -14, 12);
          eye(c, 40, -14, 12);
          shape(c, ell(0, 14, 18, 13), '#2b3446', 4);
          // linguinha
          shape(c, rr(-12, 34, 24, 28, 12), '#ff6b8a', 4);
        },
      },
    ],
  },

  /* 10. Coelhinho */
  {
    id: 'coelhinho',
    category: 'animais',
    name: 'Coelhinho',
    short: 'Coelhinho',
    art: 'o',
    title: 'Monte o Coelhinho',
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#3a2448',
    guideLine: '#ff8fb1',
    theme: {
      paper: '#fff2f7',
      ink: '#542040',
      accent: '#ff70a6',
      confetti: ['#ff70a6', '#ffd23f', '#ff8a3c', '#5ee08a', '#ffffff', '#b388ff', '#8fd3ff', '#ff9ec0', '#fff3c0'],
    },
    parts: [
      {
        name: 'Orelhas',
        x: 480,
        y: 235,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.2) * 0.05 }),
        draw: (c) => {
          shapeS(c, ell(-48, 0, 32, 95, -0.15), '#f7f4fb', '#dcd6e8', 8);
          fillp(c, ell(-48, 6, 16, 62, -0.15), '#ffb3cb');
          shapeS(c, ell(48, 0, 32, 95, 0.15), '#f7f4fb', '#dcd6e8', 8);
          fillp(c, ell(48, 6, 16, 62, 0.15), '#ffb3cb');
        },
      },
      {
        name: 'Corpo e patas',
        x: 480,
        y: 595,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(-70, 110, 44, 28), '#f7f4fb', '#dcd6e8', 6);
          shapeS(c, ell(70, 110, 44, 28), '#f7f4fb', '#dcd6e8', 6);
          shapeS(c, ell(0, 0, 112, 120), '#f7f4fb', '#dcd6e8', 13);
          fillp(c, ell(0, 16, 66, 80), '#ffe6f0');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 385,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 102, 88), '#f7f4fb', '#dcd6e8', 11);
          cuteFace(c, { y: 8, eyeX: 34, eyeR: 12, smileR: 18 });
          shape(c, poly([[-12, 2], [12, 2], [0, 16]]), '#ff70a6', 4);
        },
      },
      {
        name: 'Cenoura',
        x: 615,
        y: 590,
        z: 3,
        rot: 0.35,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.06 }),
        draw: (c) => {
          shapeS(c, poly([[-26, -55], [26, -55], [0, 72]]), '#ff8a3c', '#d9661c', 7);
          shapeS(c, ell(-12, -74, 16, 26, -0.3), '#5cb85c', '#3d8a3d', 5);
          shapeS(c, ell(12, -74, 16, 26, 0.3), '#5cb85c', '#3d8a3d', 5);
        },
      },
    ],
  },

  /* 11. Ursinho */
  {
    id: 'ursinho',
    category: 'animais',
    name: 'Ursinho',
    short: 'Ursinho',
    art: 'o',
    title: 'Monte o Ursinho',
    bg: bgJungle,
    fx: fxLeaves,
    guide: '#4a2810',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3e4',
      ink: '#542c12',
      accent: '#b87339',
      confetti: ['#b87339', '#ffd23f', '#ff6b8a', '#5ee08a', '#ffffff', '#e8ba8a', '#4dabf7', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Orelhas',
        x: 480,
        y: 280,
        z: 0,
        draw: (c) => {
          shapeS(c, circ(-85, 0, 42), '#b87339', '#8c5020', 8);
          fillp(c, circ(-85, 0, 22), '#f2cca0');
          shapeS(c, circ(85, 0, 42), '#b87339', '#8c5020', 8);
          fillp(c, circ(85, 0, 22), '#f2cca0');
        },
      },
      {
        name: 'Corpo e patas',
        x: 480,
        y: 590,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-85, -35], [-150, 20]], w: 46 },
              { pts: [[85, -35], [150, 20]], w: 46 },
              { pts: [[-65, 85], [-80, 145]], w: 50 },
              { pts: [[65, 85], [80, 145]], w: 50 },
            ],
            '#b87339'
          );
          shapeS(c, ell(0, 0, 128, 132), '#b87339', '#8c5020', 14);
          fillp(c, ell(0, 18, 76, 86), '#f2cca0');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 375,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 112, 98), '#b87339', '#8c5020', 12);
          shapeS(c, ell(0, 26, 54, 40), '#f2cca0', '#d6ab7a', 7);
          eye(c, -40, -14, 12);
          eye(c, 40, -14, 12);
          shape(c, ell(0, 14, 18, 12), '#2b3446', 4);
          c.beginPath();
          c.arc(0, 26, 18, 0.15 * Math.PI, 0.85 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
      {
        name: 'Pote de mel',
        x: 480,
        y: 595,
        z: 3,
        draw: (c) => {
          shapeS(c, ell(0, 8, 56, 52), '#ff9f43', '#d97a1c', 8);
          shapeS(c, rr(-48, -48, 96, 26, 12), '#ffd23f', '#e0a400', 5);
          fillp(c, rr(-36, -6, 72, 24, 6), '#fff6d6');
        },
      },
    ],
  },

  /* 12. Porquinho */
  {
    id: 'porquinho',
    category: 'animais',
    name: 'Porquinho',
    short: 'Porquinho',
    art: 'o',
    title: 'Monte o Porquinho',
    bg: bgFarm,
    fx: fxClouds,
    guide: '#5c1830',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffeaf2',
      ink: '#661a38',
      accent: '#ff70a6',
      confetti: ['#ff70a6', '#ffb3cb', '#ffd23f', '#5ee08a', '#ffffff', '#ff8fb1', '#8fd3ff', '#b388ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Orelhas e rabinho',
        x: 480,
        y: 445,
        z: 0,
        draw: (c) => {
          shapeS(c, poly([[-102, -110], [-95, -195], [-25, -145]]), '#ff8fb1', '#de5f88', 8);
          shapeS(c, poly([[102, -110], [95, -195], [25, -145]]), '#ff8fb1', '#de5f88', 8);
          limbs(c, [{ pts: smoothPts([[125, 130], [168, 108], [154, 72], [188, 65]], 8), w: 14 }], '#ff8fb1');
        },
      },
      {
        name: 'Corpo e patas',
        x: 480,
        y: 565,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-75, 60], [-82, 135]], w: 40 },
              { pts: [[75, 60], [82, 135]], w: 40 },
            ],
            '#ff9ec0'
          );
          shapeS(c, ell(0, 0, 148, 145), '#ff9ec0', '#e06e96', 15);
          eye(c, -48, -68, 12);
          eye(c, 48, -68, 12);
        },
      },
      {
        name: 'Focinho',
        x: 480,
        y: 535,
        z: 2,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 4) * 0.04 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 56, 40), '#ff6b9d', '#d94579', 8);
          dot(c, -18, 0, 9, '#5e142f');
          dot(c, 18, 0, 9, '#5e142f');
        },
      },
    ],
  },

  /* 13. Vaquinha */
  {
    id: 'vaquinha',
    category: 'animais',
    name: 'Vaquinha',
    short: 'Vaquinha',
    art: 'a',
    title: 'Monte a Vaquinha',
    bg: bgFarm,
    fx: fxClouds,
    guide: '#2b3446',
    guideLine: '#ffffff',
    theme: {
      paper: '#f0f4fa',
      ink: '#222b3d',
      accent: '#4a5d80',
      confetti: ['#4a5d80', '#ffffff', '#ff8fb1', '#ffd23f', '#5ee08a', '#2b3446', '#7fd3ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo e manchinhas',
        x: 495,
        y: 605,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-90, 20], [-95, 120]], w: 36 },
              { pts: [[85, 20], [90, 120]], w: 36 },
            ],
            '#ffffff'
          );
          const body = ell(0, 0, 140, 108);
          shapeS(c, body, '#ffffff', '#dce4f0', 14);
          clipRun(c, body, () => {
            fillp(c, ell(-60, -35, 48, 36), '#2b3446');
            fillp(c, ell(75, 22, 54, 42), '#2b3446');
          });
          strokep(c, body);
        },
      },
      {
        name: 'Orelhas e chifres',
        x: 465,
        y: 315,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(-108, 22, 42, 22, -0.4), '#ffffff', '#dce4f0', 7);
          shapeS(c, ell(108, 22, 42, 22, 0.4), '#ffffff', '#dce4f0', 7);
          shapeS(c, poly([[-65, -20], [-85, -72], [-36, -42]]), '#ffe0a3', '#d9b262', 6);
          shapeS(c, poly([[65, -20], [85, -72], [36, -42]]), '#ffe0a3', '#d9b262', 6);
        },
      },
      {
        name: 'Cabeça',
        x: 465,
        y: 385,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 96, 92), '#ffffff', '#dce4f0', 11);
          fillp(c, ell(-44, -36, 36, 30), '#2b3446');
          eye(c, -36, -18, 12);
          eye(c, 36, -18, 12);
        },
      },
      {
        name: 'Focinho e sino',
        x: 465,
        y: 455,
        z: 3,
        draw: (c) => {
          shapeS(c, ell(0, -18, 76, 46), '#ffb3cb', '#e07ea0', 8);
          dot(c, -24, -22, 8, '#661a38');
          dot(c, 24, -22, 8, '#661a38');
          shapeS(c, poly([[-24, 58], [24, 58], [32, 96], [-32, 96]]), '#ffd23f', '#e0a400', 6);
        },
      },
    ],
  },

  /* 14. Galinha com pintinhos */
  {
    id: 'galinha-pintinhos',
    category: 'animais',
    name: 'Galinha com pintinhos',
    short: 'Galinha e Pintinhos',
    art: 'a',
    title: 'Monte a Galinha com Pintinhos',
    bg: bgFarm,
    fx: fxClouds,
    guide: '#5c2810',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff7e0',
      ink: '#5c3310',
      accent: '#e85d3c',
      confetti: ['#e85d3c', '#ffd23f', '#ffffff', '#ff9f43', '#5ee08a', '#7fd3ff', '#ff8fb1', '#e0a400', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo da galinha',
        x: 450,
        y: 550,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: [[-35, 95], [-35, 148]], w: 16 }, { pts: [[35, 95], [35, 148]], w: 16 }], '#ff9f43');
          const body = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-145, 0);
            c2.bezierCurveTo(-150, -145, -10, -155, 25, -45);
            c2.quadraticCurveTo(105, -55, 155, -85);
            c2.quadraticCurveTo(160, 110, 0, 110);
            c2.quadraticCurveTo(-140, 110, -145, 0);
            c2.closePath();
          };
          shapeS(c, body, '#ffffff', '#e6e0d4', 14);
          shapeS(c, ell(18, 22, 68, 46, 0.2), '#f4ead5', '#d9ceb4', 8);
          eye(c, -86, -55, 11);
        },
      },
      {
        name: 'Crista e bico',
        x: 350,
        y: 445,
        z: 1,
        draw: (c) => {
          const comb = both(circ(-20, -45, 24), circ(8, -55, 26), circ(36, -42, 22));
          strokep(c, comb, OUT, 12);
          fillp(c, comb, '#e8453c');
          shapeS(c, poly([[-42, 42], [-96, 58], [-42, 74]]), '#ff9f43', '#d97a1c', 6);
        },
      },
      {
        name: 'Pintinho 1',
        x: 680,
        y: 655,
        z: 2,
        idle: (tt) => ({ dy: Math.abs(Math.sin(tt * 4)) * -10 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-16, 42], [-16, 66]], w: 10 }, { pts: [[16, 42], [16, 66]], w: 10 }], '#ff9f43');
          shapeS(c, circ(0, 0, 52), '#ffd23f', '#e0a400', 9);
          eye(c, -18, -10, 8);
          shape(c, poly([[-58, 0], [-36, -8], [-36, 8]]), '#ff9f43', 4);
        },
      },
      {
        name: 'Pintinho 2',
        x: 785,
        y: 670,
        z: 3,
        idle: (tt) => ({ dy: Math.abs(Math.sin(tt * 4 + 1.5)) * -10 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-14, 38], [-14, 58]], w: 9 }, { pts: [[14, 38], [14, 58]], w: 9 }], '#ff9f43');
          shapeS(c, circ(0, 0, 44), '#ffe066', '#e0a400', 8);
          eye(c, -14, -8, 7);
          shape(c, poly([[-50, 0], [-30, -7], [-30, 7]]), '#ff9f43', 4);
        },
      },
    ],
  },

  /* 15. Pato */
  {
    id: 'pato',
    category: 'animais',
    name: 'Pato',
    short: 'Pato',
    art: 'o',
    title: 'Monte o Pato',
    bg: bgPond,
    fx: fxFireflies,
    guide: '#4a3208',
    guideLine: '#ffffff',
    theme: {
      paper: '#fff9db',
      ink: '#543c08',
      accent: '#f0b400',
      confetti: ['#f0b400', '#ff8a3c', '#58b368', '#7fd3ff', '#ffffff', '#ffd23f', '#ff8fb1', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo',
        x: 495,
        y: 590,
        z: 0,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 5 }),
        draw: (c) => {
          const body = ell(0, 0, 155, 105);
          shapeS(c, body, '#ffd23f', '#e0a400', 14);
          shapeS(c, ell(25, 0, 88, 52, -0.15), '#ffe680', '#e0b820', 8);
        },
      },
      {
        name: 'Cabeça',
        x: 400,
        y: 395,
        z: 1,
        draw: (c) => {
          shapeS(c, circ(0, 0, 84), '#ffd23f', '#e0a400', 11);
          eye(c, -26, -14, 13);
          fillp(c, ell(-44, 12, 14, 9), 'rgba(255,120,140,.5)');
        },
      },
      {
        name: 'Bico',
        x: 292,
        y: 412,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 56, 26), '#ff8a3c', '#d9661c', 7);
          line(c, [[-48, 4], [24, 4]], 'rgba(120,40,0,.35)', 5);
        },
      },
    ],
  },

  /* 16. Borboleta (asas simétricas) */
  {
    id: 'borboleta',
    category: 'animais',
    name: 'Borboleta',
    short: 'Borboleta',
    art: 'a',
    title: 'Monte a Borboleta',
    featured: true,
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#4a1848',
    guideLine: '#ffffff',
    theme: {
      paper: '#f6e8ff',
      ink: '#4d1966',
      accent: '#b04ce6',
      confetti: ['#b04ce6', '#ff6b9d', '#ffd23f', '#4dabf7', '#ffffff', '#7fe0c3', '#ff9f43', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Asa esquerda',
        x: 345,
        y: 475,
        z: 0,
        idle: (tt) => ({ sx: 0.92 + Math.sin(tt * 5) * 0.08 }),
        draw: (c) => {
          const top = ell(-10, -70, 125, 95, -0.35);
          const bot = ell(12, 72, 95, 78, 0.35);
          const w = both(top, bot);
          strokep(c, w, OUT, 14);
          fillp(c, w, '#ff6b9d');
          dot(c, -30, -82, 42, '#ffd23f');
          dot(c, 10, 74, 32, '#7fe0c3');
        },
      },
      {
        name: 'Asa direita',
        x: 615,
        y: 475,
        z: 0,
        idle: (tt) => ({ sx: 0.92 + Math.sin(tt * 5) * 0.08 }),
        draw: (c) => {
          c.scale(-1, 1);
          const top = ell(-10, -70, 125, 95, -0.35);
          const bot = ell(12, 72, 95, 78, 0.35);
          const w = both(top, bot);
          strokep(c, w, OUT, 14);
          fillp(c, w, '#ff6b9d');
          dot(c, -30, -82, 42, '#ffd23f');
          dot(c, 10, 74, 32, '#7fe0c3');
        },
      },
      {
        name: 'Corpo e antenas',
        x: 480,
        y: 475,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: smoothPts([[-12, -110], [-45, -185], [-75, -195]], 6), w: 10 },
              { pts: smoothPts([[12, -110], [45, -185], [75, -195]], 6), w: 10 },
            ],
            '#2b3446'
          );
          dot(c, -78, -196, 12, '#ffd23f');
          dot(c, 78, -196, 12, '#ffd23f');
          shapeS(c, ell(0, 30, 34, 130), '#4d2b66', '#2c163d', 9);
          shapeS(c, circ(0, -102, 44), '#4d2b66', '#2c163d', 8);
          eye(c, -16, -108, 8, '#fff');
          eye(c, 16, -108, 8, '#fff');
        },
      },
    ],
  },

  /* 17. Abelhinha */
  {
    id: 'abelhinha',
    category: 'animais',
    name: 'Abelhinha',
    short: 'Abelhinha',
    art: 'a',
    title: 'Monte a Abelhinha',
    bg: bgMeadow,
    fx: fxPetals,
    guide: '#4a3208',
    guideLine: '#ffffff',
    theme: {
      paper: '#fff8db',
      ink: '#543b08',
      accent: '#f0b400',
      confetti: ['#f0b400', '#2b3446', '#a8e4ff', '#ffffff', '#ff8fb1', '#5ee08a', '#ffd23f', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Asinhas',
        x: 480,
        y: 355,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 14) * 0.08 }),
        draw: (c) => {
          shapeS(c, ell(-62, 0, 56, 84, -0.35), '#dff4ff', '#b3e0fa', 9);
          shapeS(c, ell(62, 0, 56, 84, 0.35), '#dff4ff', '#b3e0fa', 9);
        },
      },
      {
        name: 'Corpo listrado',
        x: 495,
        y: 525,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 3) * 6 }),
        draw: (c) => {
          shapeS(c, poly([[145, -18], [195, 0], [145, 18]]), '#2b3446', '#161b26', 6);
          const body = ell(0, 0, 155, 118);
          shapeS(c, body, '#ffd23f', '#e0a400', 14);
          clipRun(c, body, () => {
            c.fillStyle = '#2b3446';
            c.fillRect(-55, -125, 38, 250);
            c.fillRect(28, -125, 38, 250);
          });
          strokep(c, body);
        },
      },
      {
        name: 'Cabeça e antenas',
        x: 345,
        y: 485,
        z: 2,
        draw: (c) => {
          limbs(c, [{ pts: [[-18, -55], [-42, -112]], w: 10 }, { pts: [[18, -55], [42, -112]], w: 10 }], '#2b3446');
          dot(c, -45, -115, 12, '#ffd23f');
          dot(c, 45, -115, 12, '#ffd23f');
          shapeS(c, circ(0, 0, 78), '#ffd23f', '#e0a400', 10);
          cuteFace(c, { y: 8, eyeX: 28, eyeR: 12, smileR: 20 });
        },
      },
    ],
  },

  /* 18. Caracol (casca espiral) */
  {
    id: 'caracol',
    category: 'animais',
    name: 'Caracol',
    short: 'Caracol',
    art: 'o',
    title: 'Monte o Caracol',
    bg: bgLeaf,
    fx: fxPetals,
    guide: '#3a2210',
    guideLine: '#ffd23f',
    theme: {
      paper: '#eef9e6',
      ink: '#2d4d1a',
      accent: '#e87f3c',
      confetti: ['#e87f3c', '#7fe0c3', '#ffd23f', '#58b368', '#ffffff', '#ff8fb1', '#a86a34', '#4dabf7', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo do caracol',
        x: 475,
        y: 625,
        z: 0,
        draw: (c) => {
          const body = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-185, 65);
            c2.quadraticCurveTo(-200, -45, -125, -45);
            c2.quadraticCurveTo(-55, -45, -20, 15);
            c2.lineTo(155, 15);
            c2.quadraticCurveTo(235, 35, 225, 65);
            c2.closePath();
          };
          shapeS(c, body, '#7fe0c3', '#4eb89a', 12);
          eye(c, -135, -8, 11);
          c.beginPath();
          c.arc(-118, 16, 20, 0.1 * Math.PI, 0.75 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
      {
        name: 'Anteninhas',
        x: 345,
        y: 525,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.06 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-18, 45], [-36, -24]], w: 12 }, { pts: [[18, 45], [32, -24]], w: 12 }], '#7fe0c3');
          shape(c, circ(-38, -32, 16), '#ffd23f', 5);
          shape(c, circ(34, -32, 16), '#ffd23f', 5);
        },
      },
      {
        name: 'Casca espiral',
        x: 525,
        y: 495,
        z: 2,
        draw: (c) => {
          shapeS(c, circ(0, 0, 145), '#ff9f43', '#d97a1c', 14);
          c.beginPath();
          for (let a = 0; a < Math.PI * 5.2; a += 0.15) {
            const r = a * 7.2;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (a === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
          }
          c.lineWidth = 10;
          c.strokeStyle = OUT;
          c.lineCap = 'round';
          c.stroke();
        },
      },
    ],
  },

  /* 19. Capivara ⭐ */
  {
    id: 'capivara',
    category: 'animais',
    name: 'Capivara',
    short: 'Capivara',
    art: 'a',
    title: 'Monte a Capivara',
    featured: true,
    bg: bgPond,
    fx: fxFireflies,
    guide: '#3a2210',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f7eee2',
      ink: '#543318',
      accent: '#b8763e',
      confetti: ['#b8763e', '#ff8a2b', '#58b368', '#ffd23f', '#ffffff', '#7fd3ff', '#e3b278', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo e patas',
        x: 505,
        y: 595,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-95, 25], [-95, 118]], w: 42 },
              { pts: [[-30, 25], [-30, 118]], w: 42 },
              { pts: [[45, 25], [45, 118]], w: 42 },
              { pts: [[100, 25], [100, 118]], w: 42 },
            ],
            '#a86a34'
          );
          shapeS(c, ell(0, 0, 158, 108), '#b8763e', '#8c5322', 14);
        },
      },
      {
        name: 'Cabeça tranquila',
        x: 365,
        y: 415,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(55, -62, 24, 28), '#a86a34', '#7a481c', 7);
          const head = rr(-108, -70, 198, 134, 56);
          shapeS(c, head, '#b8763e', '#8c5322', 12);
          // olhinho zen
          line(c, [[-34, -18], [-2, -18]], OUT, 7);
          // focinho
          dot(c, -66, -12, 8, '#543318');
          c.beginPath();
          c.arc(-62, 16, 20, 0.1 * Math.PI, 0.65 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
      {
        name: 'Laranja na cabeça',
        x: 368,
        y: 302,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          shapeS(c, circ(0, 0, 42), '#ff8a2b', '#d9660b', 7);
          shapeS(c, ell(16, -42, 22, 10, -0.4), '#58b368', '#3a8c4a', 4);
        },
      },
    ],
  },

  /* 20. Tucano */
  {
    id: 'tucano',
    category: 'animais',
    name: 'Tucano',
    short: 'Tucano',
    art: 'o',
    title: 'Monte o Tucano',
    bg: bgJungle,
    fx: fxLeaves,
    guide: '#161b26',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e8f8e8',
      ink: '#1a3824',
      accent: '#ff7a29',
      confetti: ['#ff7a29', '#ffd23f', '#2b3446', '#58b368', '#ffffff', '#e8453c', '#4dabf7', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Galho',
        x: 480,
        y: 715,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-250, -18, 500, 38, 16), '#8a5a2b', '#633d19', 8);
        },
      },
      {
        name: 'Corpo',
        x: 435,
        y: 525,
        z: 1,
        draw: (c) => {
          // cauda
          shapeS(c, poly([[40, 85], [140, 195], [75, 220], [0, 105]]), '#2b3446', '#161b26', 8);
          // corpo
          shapeS(c, ell(0, 0, 102, 168), '#2b3446', '#161b26', 13);
          // peito amarelo
          shapeS(c, ell(26, -42, 62, 76), '#ffd23f', '#e0a400', 8);
          eye(c, 34, -95, 11);
          // patinhas
          shape(c, rr(-42, 155, 26, 36, 10), '#5a8fd6', 5);
          shape(c, rr(16, 155, 26, 36, 10), '#5a8fd6', 5);
        },
      },
      {
        name: 'Asa',
        x: 390,
        y: 545,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.05 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 56, 108, 0.15), '#3e4a63', '#222b3d', 9);
        },
      },
      {
        name: 'Bico colorido',
        x: 595,
        y: 425,
        z: 3,
        draw: (c) => {
          const beak = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-95, -45);
            c2.quadraticCurveTo(85, -62, 118, 22);
            c2.quadraticCurveTo(10, 48, -95, 36);
            c2.closePath();
          };
          shapeS(c, beak, '#ff8a2b', '#d9620b', 11);
          clipRun(c, beak, () => {
            fillp(c, circ(102, 4, 34), '#e8453c');
            fillp(c, ell(-55, 0, 42, 45), '#ffd23f');
          });
          strokep(c, beak);
        },
      },
    ],
  },
];
