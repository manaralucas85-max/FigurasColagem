import { ModelDef, PartDef } from '../../engine/types';
import {
  OUT,
  TAU,
  circ,
  ell,
  rr,
  poly,
  starPoly,
  heartPath,
  both,
  shape,
  shapeS,
  fillp,
  strokep,
  limbs,
  dot,
  cuteFace,
  txt,
} from '../../engine/draw';
import { bgEduBoard, bgClassroom, fxTwinkle, fxSprinkles } from '../../engine/backgrounds';

/* Helpers para blocos de contagem nos números 1..10 */
function makeCountGems(count: number, col: string): PartDef {
  return {
    name: count === 1 ? '1 estrelinha' : `${count} estrelinhas`,
    x: 480,
    y: 695,
    z: 3,
    idle: (tt) => ({ dy: Math.sin(tt * 2.5) * 4 }),
    draw: (c) => {
      const cols = count > 5 ? Math.ceil(count / 2) : count;
      const rows = count > 5 ? 2 : 1;
      const gapX = 90;
      const gapY = 74;
      for (let i = 0; i < count; i++) {
        const r = Math.floor(i / cols);
        const idxInRow = i % cols;
        const inThisRow = r === 0 ? Math.min(cols, count) : count - cols;
        const x = (idxInRow - (inThisRow - 1) / 2) * gapX;
        const y = rows === 1 ? 0 : (r === 0 ? -gapY / 2 : gapY / 2);
        shapeS(c, starPoly(x, y, 32, 15, 5), col, col, 4, 5);
      }
    },
  };
}

function makeNumberModel(
  num: number,
  color: string,
  dark: string,
  accentName: string,
  partsExtra: PartDef[]
): ModelDef {
  return {
    id: `numero-${num}`,
    category: 'educativo',
    name: `Número ${num}`,
    short: `Número ${num}`,
    art: 'o',
    title: `Monte o Número ${num}`,
    bg: bgEduBoard,
    fx: fxSprinkles,
    guide: '#1a2e52',
    guideLine: color,
    theme: {
      paper: '#eef4ff',
      ink: '#1a2e5a',
      accent: color,
      confetti: [color, '#ffd23f', '#ff5a7a', '#58b368', '#ffffff', '#4dabf7', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      ...partsExtra,
      {
        name: 'Rostinho feliz',
        x: 480,
        y: 410,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 56, 36), '#ffffff', '#e6edf6', 5);
          cuteFace(c, { y: 2, eyeX: 22, eyeR: 7, smileR: 12 });
        },
      },
      makeCountGems(num, accentName),
    ],
  };
}

const numberModels: ModelDef[] = [
  makeNumberModel(1, '#ff5a3c', '#c9331a', '#ffd23f', [
    {
      name: 'Base do 1',
      x: 480,
      y: 525,
      z: 0,
      draw: (c) => {
        shapeS(c, rr(-95, -24, 190, 48, 20), '#ff5a3c', '#c9331a', 10);
      },
    },
    {
      name: 'Corpo e nariz do 1',
      x: 480,
      y: 385,
      z: 1,
      draw: (c) => {
        const body = both(rr(-34, -145, 68, 280, 22), poly([[-95, -80], [-20, -145], [15, -100], [-65, -40]]));
        strokep(c, body, OUT, 14);
        fillp(c, body, '#ff5a3c');
      },
    },
  ]),
  makeNumberModel(2, '#2b8ae2', '#1b64ab', '#ffd23f', [
    {
      name: 'Curva do 2',
      x: 480,
      y: 365,
      z: 0,
      draw: (c) => {
        const arc = (c2: CanvasRenderingContext2D) => {
          c2.arc(0, 0, 105, Math.PI, 0.25 * Math.PI);
          c2.lineTo(-95, 135);
          c2.lineTo(-95, 78);
          c2.lineTo(35, -18);
          c2.arc(0, 0, 46, 0.1 * Math.PI, Math.PI, true);
          c2.closePath();
        };
        shapeS(c, arc, '#2b8ae2', '#1b64ab', 11);
      },
    },
    {
      name: 'Base do 2',
      x: 480,
      y: 515,
      z: 1,
      draw: (c) => {
        shapeS(c, rr(-110, -24, 220, 52, 22), '#4dabf7', '#2b8ae2', 9);
      },
    },
  ]),
  makeNumberModel(3, '#28a866', '#187d48', '#ffd23f', [
    {
      name: 'Arco de cima do 3',
      x: 480,
      y: 335,
      z: 0,
      draw: (c) => {
        const top = (c2: CanvasRenderingContext2D) => {
          c2.arc(0, 0, 92, -0.85 * Math.PI, 0.55 * Math.PI);
          c2.arc(0, 0, 38, 0.55 * Math.PI, -0.85 * Math.PI, true);
          c2.closePath();
        };
        shapeS(c, top, '#28a866', '#187d48', 10);
      },
    },
    {
      name: 'Arco de baixo do 3',
      x: 480,
      y: 472,
      z: 1,
      draw: (c) => {
        const bot = (c2: CanvasRenderingContext2D) => {
          c2.arc(0, 0, 96, -0.55 * Math.PI, 0.85 * Math.PI);
          c2.arc(0, 0, 40, 0.85 * Math.PI, -0.55 * Math.PI, true);
          c2.closePath();
        };
        shapeS(c, bot, '#34c478', '#1e9455', 10);
      },
    },
  ]),
  makeNumberModel(4, '#9b5de5', '#7038b8', '#ffd23f', [
    {
      name: 'Haste vertical',
      x: 525,
      y: 405,
      z: 0,
      draw: (c) => {
        shapeS(c, rr(-32, -145, 64, 290, 24), '#9b5de5', '#7038b8', 11);
      },
    },
    {
      name: 'Ângulo do 4',
      x: 445,
      y: 385,
      z: 1,
      draw: (c) => {
        const angle = both(
          poly([[-65, 55], [45, -125], [85, -95], [-15, 55]]),
          rr(-65, 25, 210, 52, 22)
        );
        strokep(c, angle, OUT, 14);
        fillp(c, angle, '#b388ff');
      },
    },
  ]),
  makeNumberModel(5, '#f06a24', '#c2480c', '#ffd23f', [
    {
      name: 'Topo e haste do 5',
      x: 475,
      y: 325,
      z: 0,
      draw: (c) => {
        const top = both(rr(-90, -78, 195, 52, 22), rr(-90, -78, 56, 155, 22));
        strokep(c, top, OUT, 14);
        fillp(c, top, '#f06a24');
      },
    },
    {
      name: 'Barriga do 5',
      x: 485,
      y: 465,
      z: 1,
      draw: (c) => {
        const belly = (c2: CanvasRenderingContext2D) => {
          c2.arc(0, 0, 96, -0.65 * Math.PI, 0.85 * Math.PI);
          c2.arc(0, 0, 42, 0.85 * Math.PI, -0.65 * Math.PI, true);
          c2.closePath();
        };
        shapeS(c, belly, '#ff8a3c', '#d9621c', 11);
      },
    },
  ]),
  makeNumberModel(6, '#ff5c8d', '#d63366', '#ffd23f', [
    {
      name: 'Cabo do 6',
      x: 465,
      y: 345,
      z: 0,
      draw: (c) => {
        limbs(c, [{ pts: [[55, -85], [-45, -25], [-68, 95]], w: 54 }], '#ff5c8d');
      },
    },
    {
      name: 'Argola do 6',
      x: 480,
      y: 468,
      z: 1,
      draw: (c) => {
        c.beginPath();
        circ(0, 0, 98)(c);
        circ(0, 0, 38)(c);
        c.fillStyle = '#ff7eb3';
        c.fill('evenodd');
        strokep(c, circ(0, 0, 98), OUT, 8);
        strokep(c, circ(0, 0, 38), OUT, 8);
      },
    },
  ]),
  makeNumberModel(7, '#0ea5e9', '#0369a1', '#ffd23f', [
    {
      name: 'Barra de cima',
      x: 480,
      y: 295,
      z: 0,
      draw: (c) => {
        shapeS(c, rr(-115, -28, 230, 56, 24), '#0ea5e9', '#0369a1', 10);
      },
    },
    {
      name: 'Perna inclinada',
      x: 485,
      y: 435,
      z: 1,
      draw: (c) => {
        limbs(c, [{ pts: [[85, -135], [-45, 115]], w: 56 }], '#38bdf8');
      },
    },
  ]),
  makeNumberModel(8, '#ec4899', '#be185d', '#ffd23f', [
    {
      name: 'Círculo de baixo',
      x: 480,
      y: 472,
      z: 0,
      draw: (c) => {
        c.beginPath();
        circ(0, 0, 92)(c);
        circ(0, 0, 34)(c);
        c.fillStyle = '#ec4899';
        c.fill('evenodd');
        strokep(c, circ(0, 0, 92), OUT, 8);
        strokep(c, circ(0, 0, 34), OUT, 8);
      },
    },
    {
      name: 'Círculo de cima',
      x: 480,
      y: 325,
      z: 1,
      draw: (c) => {
        c.beginPath();
        circ(0, 0, 78)(c);
        circ(0, 0, 28)(c);
        c.fillStyle = '#f472b6';
        c.fill('evenodd');
        strokep(c, circ(0, 0, 78), OUT, 8);
        strokep(c, circ(0, 0, 28), OUT, 8);
      },
    },
  ]),
  makeNumberModel(9, '#10b981', '#047857', '#ffd23f', [
    {
      name: 'Perna do 9',
      x: 505,
      y: 465,
      z: 0,
      draw: (c) => {
        limbs(c, [{ pts: [[55, -105], [45, 20], [-45, 88]], w: 54 }], '#10b981');
      },
    },
    {
      name: 'Argola de cima',
      x: 480,
      y: 338,
      z: 1,
      draw: (c) => {
        c.beginPath();
        circ(0, 0, 95)(c);
        circ(0, 0, 36)(c);
        c.fillStyle = '#34d399';
        c.fill('evenodd');
        strokep(c, circ(0, 0, 95), OUT, 8);
        strokep(c, circ(0, 0, 36), OUT, 8);
      },
    },
  ]),
  makeNumberModel(10, '#f59e0b', '#b45309', '#ff5a7a', [
    {
      name: 'Algarismo 1',
      x: 360,
      y: 410,
      z: 0,
      draw: (c) => {
        const one = both(rr(-28, -135, 56, 265, 22), poly([[-78, -75], [-16, -135], [12, -95], [-52, -38]]), rr(-78, 92, 156, 44, 18));
        strokep(c, one, OUT, 14);
        fillp(c, one, '#f59e0b');
      },
    },
    {
      name: 'Algarismo 0',
      x: 560,
      y: 410,
      z: 1,
      draw: (c) => {
        c.beginPath();
        ell(0, 0, 95, 135)(c);
        ell(0, 0, 42, 76)(c);
        c.fillStyle = '#fbbf24';
        c.fill('evenodd');
        strokep(c, ell(0, 0, 95, 135), OUT, 8);
        strokep(c, ell(0, 0, 42, 76), OUT, 8);
      },
    },
  ]),
];

/* Vogais A E I O U montáveis */
const vogaisModels: ModelDef[] = [
  {
    id: 'vogal-a',
    category: 'educativo',
    name: 'Vogal A',
    short: 'Letra A',
    art: 'a',
    title: 'Monte a Vogal A',
    bg: bgClassroom,
    fx: fxTwinkle,
    guide: '#5c1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe9e6',
      ink: '#631814',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#ff8fb1', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Perna esquerda',
        x: 415,
        y: 445,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: [[-68, 155], [62, -165]], w: 58 }], '#e8453c');
        },
      },
      {
        name: 'Perna direita',
        x: 545,
        y: 445,
        z: 1,
        draw: (c) => {
          limbs(c, [{ pts: [[-62, -165], [68, 155]], w: 58 }], '#ff6b57');
        },
      },
      {
        name: 'Travessa do A',
        x: 480,
        y: 495,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-95, -24, 190, 48, 20), '#ffd23f', '#e0a400', 8);
        },
      },
      {
        name: 'Abelha do A',
        x: 685,
        y: 295,
        z: 3,
        idle: (tt) => ({ dy: Math.sin(tt * 4) * 8 }),
        draw: (c) => {
          shapeS(c, ell(-18, -32, 22, 32, -0.3), '#dff4ff', '#a8d8f0', 5);
          shapeS(c, ell(18, -32, 22, 32, 0.3), '#dff4ff', '#a8d8f0', 5);
          shapeS(c, ell(0, 0, 48, 36), '#ffd23f', '#e0a400', 7);
          txt(c, 'A', -105, 0, 38, '#ffffff');
        },
      },
    ],
  },
  {
    id: 'vogal-e',
    category: 'educativo',
    name: 'Vogal E',
    short: 'Letra E',
    art: 'a',
    title: 'Monte a Vogal E',
    bg: bgClassroom,
    fx: fxTwinkle,
    guide: '#16385c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f1ff',
      ink: '#153a66',
      accent: '#2b8ae2',
      confetti: ['#2b8ae2', '#ffd23f', '#58b368', '#ff5a7a', '#ffffff', '#7fd3ff', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Haste vertical',
        x: 385,
        y: 455,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-30, -175, 60, 350, 24), '#2b8ae2', '#1b64ab', 11);
        },
      },
      {
        name: 'Barra de cima',
        x: 495,
        y: 308,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-115, -26, 230, 52, 22), '#4dabf7', '#2b7fc4', 8);
        },
      },
      {
        name: 'Barra do meio',
        x: 475,
        y: 455,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-95, -24, 190, 48, 20), '#ffd23f', '#e0a400', 8);
        },
      },
      {
        name: 'Barra de baixo',
        x: 495,
        y: 602,
        z: 3,
        draw: (c) => {
          shapeS(c, rr(-115, -26, 230, 52, 22), '#4dabf7', '#2b7fc4', 8);
        },
      },
    ],
  },
  {
    id: 'vogal-i',
    category: 'educativo',
    name: 'Vogal I',
    short: 'Letra I',
    art: 'a',
    title: 'Monte a Vogal I',
    bg: bgClassroom,
    fx: fxTwinkle,
    guide: '#164428',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f9ec',
      ink: '#144d2e',
      accent: '#28a866',
      confetti: ['#28a866', '#ffd23f', '#4dabf7', '#ff5a7a', '#ffffff', '#5ee08a', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Base do I',
        x: 480,
        y: 605,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-115, -26, 230, 52, 22), '#28a866', '#187d48', 8);
        },
      },
      {
        name: 'Corpo do I',
        x: 480,
        y: 455,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-34, -155, 68, 310, 22), '#34c478', '#1e9455', 11);
          cuteFace(c, { y: 0, eyeX: 16, eyeR: 6, smileR: 10 });
        },
      },
      {
        name: 'Topo do I',
        x: 480,
        y: 305,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-115, -26, 230, 52, 22), '#28a866', '#187d48', 8);
        },
      },
      {
        name: 'Estrelinha da vogal I',
        x: 480,
        y: 218,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 38, 17, 5), '#ffd23f', '#e0a400', 5);
        },
      },
    ],
  },
  {
    id: 'vogal-o',
    category: 'educativo',
    name: 'Vogal O',
    short: 'Letra O',
    art: 'a',
    title: 'Monte a Vogal O',
    bg: bgClassroom,
    fx: fxTwinkle,
    guide: '#4a1e5c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f4e8ff',
      ink: '#4d1966',
      accent: '#9b5de5',
      confetti: ['#9b5de5', '#ffd23f', '#ff5a7a', '#4dabf7', '#ffffff', '#5ee08a', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Lado esquerdo do O',
        x: 430,
        y: 455,
        z: 0,
        draw: (c) => {
          const left = (c2: CanvasRenderingContext2D) => {
            c2.arc(50, 0, 165, 0.5 * Math.PI, 1.5 * Math.PI);
            c2.lineTo(50, -105);
            c2.arc(50, 0, 105, 1.5 * Math.PI, 0.5 * Math.PI, true);
            c2.closePath();
          };
          shapeS(c, left, '#9b5de5', '#7038b8', 11);
        },
      },
      {
        name: 'Lado direito do O',
        x: 530,
        y: 455,
        z: 1,
        draw: (c) => {
          const right = (c2: CanvasRenderingContext2D) => {
            c2.arc(-50, 0, 165, -0.5 * Math.PI, 0.5 * Math.PI);
            c2.lineTo(-50, 105);
            c2.arc(-50, 0, 105, 0.5 * Math.PI, -0.5 * Math.PI, true);
            c2.closePath();
          };
          shapeS(c, right, '#b388ff', '#8754cc', 11);
        },
      },
      {
        name: 'Rostinho no centro',
        x: 480,
        y: 455,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 5 }),
        draw: (c) => {
          shapeS(c, circ(0, 0, 74), '#ffd23f', '#e0a400', 8);
          cuteFace(c, { y: 4, eyeX: 26, eyeR: 10, smileR: 16 });
        },
      },
    ],
  },
  {
    id: 'vogal-u',
    category: 'educativo',
    name: 'Vogal U',
    short: 'Letra U',
    art: 'a',
    title: 'Monte a Vogal U',
    bg: bgClassroom,
    fx: fxTwinkle,
    guide: '#5c2808',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3e2',
      ink: '#5c2c0e',
      accent: '#ff8a2b',
      confetti: ['#ff8a2b', '#9b5de5', '#ffd23f', '#58b368', '#ffffff', '#4dabf7', '#ff5a7a', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Curva de baixo do U',
        x: 480,
        y: 525,
        z: 0,
        draw: (c) => {
          const u = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, -35, 138, 0, Math.PI);
            c2.lineTo(-78, -35);
            c2.arc(0, -35, 78, Math.PI, 0, true);
            c2.closePath();
          };
          shapeS(c, u, '#ff8a2b', '#d9620b', 11);
        },
      },
      {
        name: 'Perna esquerda do U',
        x: 372,
        y: 375,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-30, -115, 60, 230, 26), '#ff9f43', '#d97a1c', 9);
        },
      },
      {
        name: 'Perna direita do U',
        x: 588,
        y: 375,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-30, -115, 60, 230, 26), '#ff9f43', '#d97a1c', 9);
        },
      },
      {
        name: 'Cacho de uvas do U',
        x: 480,
        y: 385,
        z: 3,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          [
            [-26, -15],
            [26, -15],
            [0, -15],
            [-14, 18],
            [14, 18],
            [0, 50],
          ].forEach(([x, y]) => shapeS(c, circ(x, y, 22), '#9b5de5', '#7038b8', 5));
          shapeS(c, ell(12, -46, 22, 12, -0.4), '#58b368', '#3a8c4a', 4);
        },
      },
    ],
  },
];

/* 5 Formas geométricas montáveis */
const formasModels: ModelDef[] = [
  {
    id: 'circulo-feliz',
    category: 'educativo',
    name: 'Círculo feliz',
    short: 'Círculo',
    art: 'o',
    title: 'Monte o Círculo Feliz',
    featured: true,
    bg: bgEduBoard,
    fx: fxSprinkles,
    guide: '#16385c',
    guideLine: '#4dabf7',
    theme: {
      paper: '#e6f4ff',
      ink: '#153a66',
      accent: '#2b8ae2',
      confetti: ['#2b8ae2', '#ffd23f', '#ff5a7a', '#5ee08a', '#ffffff', '#7fd3ff', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Bracinhos e pezinhos',
        x: 480,
        y: 525,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-155, -20], [-225, -55]], w: 28 },
              { pts: [[155, -20], [225, -55]], w: 28 },
              { pts: [[-65, 135], [-75, 205]], w: 30 },
              { pts: [[65, 135], [75, 205]], w: 30 },
            ],
            '#2b8ae2'
          );
        },
      },
      {
        name: 'Círculo azul',
        x: 480,
        y: 495,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 5 }),
        draw: (c) => {
          shapeS(c, circ(0, 0, 178), '#4dabf7', '#2b82cc', 15);
        },
      },
      {
        name: 'Rostinho feliz',
        x: 480,
        y: 495,
        z: 2,
        draw: (c) => {
          shape(c, ell(0, 0, 108, 72), 'rgba(255,255,255,.25)', 4);
          cuteFace(c, { y: 4, eyeX: 48, eyeR: 15, smileR: 32 });
        },
      },
    ],
  },
  {
    id: 'quadrado',
    category: 'educativo',
    name: 'Quadrado',
    short: 'Quadrado',
    art: 'o',
    title: 'Monte o Quadrado',
    bg: bgEduBoard,
    fx: fxSprinkles,
    guide: '#5c1414',
    guideLine: '#e8453c',
    theme: {
      paper: '#ffe9e6',
      ink: '#5e1414',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#ff8fb1', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Bracinhos e pezinhos',
        x: 480,
        y: 525,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-155, -20], [-225, -45]], w: 28 },
              { pts: [[155, -20], [225, -45]], w: 28 },
              { pts: [[-75, 135], [-75, 205]], w: 30 },
              { pts: [[75, 135], [75, 205]], w: 30 },
            ],
            '#e8453c'
          );
        },
      },
      {
        name: 'Quadrado vermelho',
        x: 480,
        y: 485,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-168, -168, 336, 336, 28), '#ff5a3c', '#d6331a', 15);
          cuteFace(c, { y: 12, eyeX: 52, eyeR: 15, smileR: 30 });
        },
      },
      {
        name: 'Coroa amarela',
        x: 480,
        y: 285,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          shapeS(c, poly([[-68, 35], [68, 35], [68, -22], [28, 6], [0, -45], [-28, 6], [-68, -22]]), '#ffd23f', '#e0a400', 8);
        },
      },
    ],
  },
  {
    id: 'triangulo',
    category: 'educativo',
    name: 'Triângulo',
    short: 'Triângulo',
    art: 'o',
    title: 'Monte o Triângulo',
    bg: bgEduBoard,
    fx: fxSprinkles,
    guide: '#144428',
    guideLine: '#28a866',
    theme: {
      paper: '#e3f9ec',
      ink: '#144d2e',
      accent: '#28a866',
      confetti: ['#28a866', '#ffd23f', '#4dabf7', '#ff5a7a', '#ffffff', '#5ee08a', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Pezinhos',
        x: 480,
        y: 675,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: [[-65, -45], [-75, 35]], w: 30 }, { pts: [[65, -45], [75, 35]], w: 30 }], '#28a866');
          shapeS(c, ell(-85, 45, 34, 18), '#ffd23f', '#e0a400', 5);
          shapeS(c, ell(85, 45, 34, 18), '#ffd23f', '#e0a400', 5);
        },
      },
      {
        name: 'Triângulo verde',
        x: 480,
        y: 465,
        z: 1,
        draw: (c) => {
          shapeS(c, poly([[0, -185], [195, 165], [-195, 165]]), '#34c478', '#1e9455', 15);
          cuteFace(c, { y: 45, eyeX: 44, eyeR: 13, smileR: 24 });
        },
      },
      {
        name: 'Gravata borboleta',
        x: 480,
        y: 590,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.06 }),
        draw: (c) => {
          shapeS(c, poly([[-58, -28], [0, 0], [-58, 28]]), '#ff5a7a', '#d63356', 5);
          shapeS(c, poly([[58, -28], [0, 0], [58, 28]]), '#ff5a7a', '#d63356', 5);
          shapeS(c, circ(0, 0, 16), '#ffd23f', '#e0a400', 4);
        },
      },
    ],
  },
  {
    id: 'estrela-forma',
    category: 'educativo',
    name: 'Estrela',
    short: 'Estrela',
    art: 'a',
    title: 'Monte a Estrela',
    bg: bgEduBoard,
    fx: fxTwinkle,
    guide: '#5c3c08',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff8db',
      ink: '#5c3b08',
      accent: '#f0a600',
      confetti: ['#ffd23f', '#ff9f43', '#4dabf7', '#ff5a7a', '#ffffff', '#5ee08a', '#b388ff', '#f0a600', '#fff3c0'],
    },
    parts: [
      {
        name: 'Estrela dourada',
        x: 480,
        y: 485,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 235, 108, 5), '#ffd23f', '#e0a400', 15);
        },
      },
      {
        name: 'Centro brilhante',
        x: 480,
        y: 492,
        z: 1,
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 118, 58, 5), '#ffe885', '#f0c020', 8);
          cuteFace(c, { y: 8, eyeX: 34, eyeR: 12, smileR: 20 });
        },
      },
    ],
  },
  {
    id: 'coracao',
    category: 'educativo',
    name: 'Coração',
    short: 'Coração',
    art: 'o',
    title: 'Monte o Coração',
    bg: bgEduBoard,
    fx: fxSprinkles,
    guide: '#5c1428',
    guideLine: '#ff4d79',
    theme: {
      paper: '#ffe9ef',
      ink: '#63142c',
      accent: '#ff3b6b',
      confetti: ['#ff3b6b', '#ff8fb1', '#ffd23f', '#b388ff', '#ffffff', '#4dabf7', '#5ee08a', '#ff5a7a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Metade esquerda',
        x: 480,
        y: 525,
        z: 0,
        draw: (c) => {
          const left = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(0, -108);
            c2.bezierCurveTo(-115, -245, -265, -45, 0, 148);
            c2.closePath();
          };
          shapeS(c, left, '#ff3b6b', '#d61e4d', 12);
        },
      },
      {
        name: 'Metade direita',
        x: 480,
        y: 525,
        z: 1,
        draw: (c) => {
          const right = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(0, -108);
            c2.bezierCurveTo(115, -245, 265, -45, 0, 148);
            c2.closePath();
          };
          shapeS(c, right, '#ff5c8a', '#e03163', 12);
        },
      },
      {
        name: 'Rostinho apaixonado',
        x: 480,
        y: 495,
        z: 2,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 5) * 0.04, sy: 1 + Math.sin(tt * 5) * 0.04 }),
        draw: (c) => {
          shape(c, ell(0, 0, 92, 54), 'rgba(255,255,255,.3)', 4);
          cuteFace(c, { y: 4, eyeX: 44, eyeR: 13, smileR: 22 });
        },
      },
    ],
  },
];

export const educativoModels: ModelDef[] = [
  ...formasModels,
  ...numberModels,
  ...vogaisModels,
];
