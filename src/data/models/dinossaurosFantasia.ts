import { ModelDef } from '../../engine/types';
import {
  OUT,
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
  txt,
} from '../../engine/draw';
import {
  bgPrehistoric,
  bgFairytale,
  bgHalloween,
  bgCityRoad,
  bgMeadow,
  fxEmbers,
  fxTwinkle,
  fxClouds,
  fxPetals,
} from '../../engine/backgrounds';

export const dinossaurosFantasiaModels: ModelDef[] = [
  /* 1. Tiranossauro Rex */
  {
    id: 'tiranossauro-rex',
    category: 'dinossauros-fantasia',
    name: 'Tiranossauro Rex',
    short: 'T-Rex',
    art: 'o',
    title: 'Monte o Tiranossauro Rex',
    bg: bgPrehistoric,
    fx: fxEmbers,
    guide: '#2a3d1a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffeedd',
      ink: '#4d2810',
      accent: '#4ea854',
      confetti: ['#4ea854', '#ffd23f', '#e86a3c', '#ffffff', '#8fd08a', '#ff9f43', '#2b7a38', '#a86a34', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cauda',
        x: 635,
        y: 590,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.05 }),
        draw: (c) => {
          const tail = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-80, -35);
            c2.quadraticCurveTo(60, -25, 165, -75);
            c2.quadraticCurveTo(105, 55, -75, 65);
            c2.closePath();
          };
          shapeS(c, tail, '#4ea854', '#337a38', 11);
        },
      },
      {
        name: 'Pernas fortes',
        x: 475,
        y: 675,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-95, -55, 76, 130, 30), '#4ea854', '#337a38', 9);
          shapeS(c, rr(18, -55, 76, 130, 30), '#4ea854', '#337a38', 9);
        },
      },
      {
        name: 'Corpo e bracinhos',
        x: 475,
        y: 545,
        z: 1,
        draw: (c) => {
          const body = ell(0, 0, 128, 145, -0.2);
          shapeS(c, body, '#58b85e', '#36873b', 14);
          clipRun(c, body, () => {
            fillp(c, ell(-38, 22, 76, 108, -0.2), '#cde8a8');
          });
          strokep(c, body);
          limbs(c, [{ pts: [[-95, -25], [-145, 5]], w: 22 }], '#58b85e');
        },
      },
      {
        name: 'Cabeça e dentinhos',
        x: 385,
        y: 335,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          const head = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-135, -20);
            c2.quadraticCurveTo(-135, -88, 10, -88);
            c2.quadraticCurveTo(115, -88, 115, 0);
            c2.quadraticCurveTo(115, 75, 10, 75);
            c2.lineTo(-105, 52);
            c2.lineTo(-65, 22);
            c2.lineTo(-135, 18);
            c2.closePath();
          };
          shapeS(c, head, '#58b85e', '#36873b', 12);
          eye(c, -22, -32, 13);
          // dentinhos
          [-115, -88, -62].forEach((x) => {
            shape(c, poly([[x - 8, 18], [x + 8, 18], [x, 34]]), '#ffffff', 4);
          });
        },
      },
    ],
  },

  /* 2. Triceratops */
  {
    id: 'triceratops',
    category: 'dinossauros-fantasia',
    name: 'Triceratops',
    short: 'Triceratops',
    art: 'o',
    title: 'Monte o Triceratops',
    bg: bgPrehistoric,
    fx: fxEmbers,
    guide: '#2a3d4a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e6f5fa',
      ink: '#1a4259',
      accent: '#3996b8',
      confetti: ['#3996b8', '#ffd23f', '#58b368', '#ff8a3c', '#ffffff', '#7fe0c3', '#ff8fb1', '#e86a3c', '#fff3c0'],
    },
    parts: [
      {
        name: 'Pernas e cauda',
        x: 525,
        y: 635,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: [[110, -45], [205, -25]], w: 46 }], '#3996b8');
          limbs(
            c,
            [
              { pts: [[-105, -10], [-115, 85]], w: 42 },
              { pts: [[-30, -10], [-30, 85]], w: 42 },
              { pts: [[55, -10], [55, 85]], w: 42 },
              { pts: [[115, -10], [125, 85]], w: 42 },
            ],
            '#3996b8'
          );
        },
      },
      {
        name: 'Corpo',
        x: 525,
        y: 555,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 165, 112), '#46aad0', '#2b7ea0', 14);
          dot(c, 35, -35, 22, '#2b7ea0');
          dot(c, 92, -10, 16, '#2b7ea0');
        },
      },
      {
        name: 'Escudo da cabeça',
        x: 345,
        y: 445,
        z: 2,
        draw: (c) => {
          const frill = (c2: CanvasRenderingContext2D) => {
            c2.arc(10, -25, 115, -0.75 * Math.PI, 0.35 * Math.PI);
            c2.closePath();
          };
          shapeS(c, frill, '#ffd23f', '#e0a400', 10);
          shapeS(c, ell(-35, 12, 92, 68), '#46aad0', '#2b7ea0', 11);
          eye(c, -45, -8, 12);
        },
      },
      {
        name: 'Três chifres',
        x: 265,
        y: 410,
        z: 3,
        draw: (c) => {
          shapeS(c, poly([[20, -45], [-65, -95], [5, -18]]), '#fff4d6', '#e0cfa0', 6);
          shapeS(c, poly([[45, -35], [-30, -78], [30, -10]]), '#fff4d6', '#e0cfa0', 6);
          shapeS(c, poly([[-42, 24], [-92, -12], [-22, 42]]), '#fff4d6', '#e0cfa0', 6);
        },
      },
    ],
  },

  /* 3. Estegossauro (placas) */
  {
    id: 'estegossauro',
    category: 'dinossauros-fantasia',
    name: 'Estegossauro',
    short: 'Estegossauro',
    art: 'o',
    title: 'Monte o Estegossauro',
    bg: bgPrehistoric,
    fx: fxEmbers,
    guide: '#3a224a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f2ebff',
      ink: '#3d1e66',
      accent: '#7a52c9',
      confetti: ['#7a52c9', '#ff8a3c', '#ffd23f', '#58b368', '#ffffff', '#ff8fb1', '#7fe0c3', '#4dabf7', '#fff3c0'],
    },
    parts: [
      {
        name: 'Placas das costas',
        x: 495,
        y: 385,
        z: 0,
        draw: (c) => {
          [
            [-115, 25, 42],
            [-45, -18, 52],
            [35, -24, 54],
            [110, 12, 44],
          ].forEach(([x, y, s]) => {
            shapeS(c, poly([[x - s * 0.7, y + s], [x, y - s], [x + s * 0.7, y + s]]), '#ff8a3c', '#d9621c', 7);
          });
        },
      },
      {
        name: 'Corpo e pernas',
        x: 495,
        y: 575,
        z: 1,
        draw: (c) => {
          // cauda com espinhos
          limbs(c, [{ pts: [[135, 10], [235, -15]], w: 40 }], '#7a52c9');
          shapeS(c, poly([[195, -15], [218, -68], [230, -15]]), '#ffd23f', '#e0a400', 5);
          shapeS(c, poly([[220, -18], [256, -58], [248, -12]]), '#ffd23f', '#e0a400', 5);
          // pernas
          limbs(
            c,
            [
              { pts: [[-105, 40], [-115, 130]], w: 42 },
              { pts: [[-35, 40], [-35, 130]], w: 42 },
              { pts: [[45, 40], [45, 130]], w: 42 },
              { pts: [[105, 40], [115, 130]], w: 42 },
            ],
            '#7a52c9'
          );
          const body = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-165, 55);
            c2.bezierCurveTo(-165, -125, 165, -125, 165, 55);
            c2.closePath();
          };
          shapeS(c, body, '#8c66db', '#6440b5', 14);
        },
      },
      {
        name: 'Cabeça',
        x: 275,
        y: 555,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 74, 52), '#8c66db', '#6440b5', 10);
          eye(c, -26, -10, 11);
          c.beginPath();
          c.arc(-20, 14, 22, 0.1 * Math.PI, 0.7 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
    ],
  },

  /* 4. Dragãozinho */
  {
    id: 'dragaozinho',
    category: 'dinossauros-fantasia',
    name: 'Dragãozinho',
    short: 'Dragãozinho',
    art: 'o',
    title: 'Monte o Dragãozinho',
    bg: bgFairytale,
    fx: fxTwinkle,
    guide: '#163d28',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f9ec',
      ink: '#144d2e',
      accent: '#2fb86a',
      confetti: ['#2fb86a', '#ff6b35', '#ffd23f', '#ffffff', '#b388ff', '#5ee08a', '#ff8fb1', '#4dabf7', '#fff3c0'],
    },
    parts: [
      {
        name: 'Asinhas',
        x: 480,
        y: 445,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 5) * 0.06 }),
        draw: (c) => {
          shapeS(c, poly([[-60, 0], [-185, -85], [-165, 35], [-60, 45]]), '#ff9f43', '#d97a1c', 9);
          shapeS(c, poly([[60, 0], [185, -85], [165, 35], [60, 45]]), '#ff9f43', '#d97a1c', 9);
        },
      },
      {
        name: 'Corpo e cauda',
        x: 495,
        y: 590,
        z: 1,
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[85, 45], [175, 55], [225, -5]], 8), w: 34 }], '#2fb86a');
          shapeS(c, poly([[212, -16], [255, -28], [235, 16]]), '#ffd23f', '#e0a400', 5);
          shapeS(c, ell(0, 0, 118, 125), '#2fb86a', '#1e8c4c', 13);
          fillp(c, ell(0, 18, 72, 86), '#ffe999');
          shapeS(c, ell(-65, 118, 38, 22), '#2fb86a', '#1e8c4c', 6);
          shapeS(c, ell(65, 118, 38, 22), '#2fb86a', '#1e8c4c', 6);
        },
      },
      {
        name: 'Cabeça',
        x: 455,
        y: 365,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-48, -65], [-64, -118], [-16, -78]]), '#ffd23f', '#e0a400', 6);
          shapeS(c, poly([[48, -65], [64, -118], [16, -78]]), '#ffd23f', '#e0a400', 6);
          shapeS(c, ell(0, 0, 96, 84), '#2fb86a', '#1e8c4c', 11);
          cuteFace(c, { y: 8, eyeX: 34, eyeR: 12, smileR: 22 });
        },
      },
      {
        name: 'Chama fofa',
        x: 315,
        y: 412,
        z: 3,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 9) * 0.08 }),
        draw: (c) => {
          const f = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(45, 0);
            c2.quadraticCurveTo(-15, -45, -62, 0);
            c2.quadraticCurveTo(-15, 45, 45, 0);
            c2.closePath();
          };
          shapeS(c, f, '#ff6b35', '#d94516', 7);
          fillp(c, ell(-12, 0, 22, 16), '#ffd23f');
        },
      },
    ],
  },

  /* 5. Unicórnio (chifre por último) */
  {
    id: 'unicornio',
    category: 'dinossauros-fantasia',
    name: 'Unicórnio',
    short: 'Unicórnio',
    art: 'o',
    title: 'Monte o Unicórnio',
    featured: true,
    bg: bgFairytale,
    fx: fxTwinkle,
    guide: '#4a1e5c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fceeff',
      ink: '#541e6b',
      accent: '#c75ce6',
      confetti: ['#c75ce6', '#ffd23f', '#ff7eb3', '#7fe0ff', '#ffffff', '#7fe0c3', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cauda arco-íris',
        x: 645,
        y: 575,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.06 }),
        draw: (c) => {
          limbs(
            c,
            [
              { pts: smoothPts([[-60, -18], [15, -30], [58, 25]], 8), w: 28, fill: '#ff7eb3' },
              { pts: smoothPts([[-60, 0], [10, 0], [45, 55]], 8), w: 28, fill: '#ffd23f' },
              { pts: smoothPts([[-60, 18], [5, 30], [28, 82]], 8), w: 28, fill: '#7fe0ff' },
            ],
            '#ff7eb3'
          );
        },
      },
      {
        name: 'Corpo e patas',
        x: 505,
        y: 595,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-85, 25], [-92, 125]], w: 34 },
              { pts: [[-25, 25], [-25, 125]], w: 34 },
              { pts: [[45, 25], [45, 125]], w: 34 },
              { pts: [[100, 25], [108, 125]], w: 34 },
            ],
            '#ffffff'
          );
          [-92, -25, 45, 108].forEach((x) => shape(c, rr(x - 18, 112, 36, 22, 8), '#ffd23f', 5));
          shapeS(c, ell(0, 0, 138, 92), '#ffffff', '#e4ddf0', 13);
        },
      },
      {
        name: 'Crina colorida',
        x: 425,
        y: 385,
        z: 2,
        draw: (c) => {
          shapeS(c, circ(18, -58, 36), '#ff7eb3', '#d9538c', 7);
          shapeS(c, circ(34, -12, 38), '#ffd23f', '#e0a400', 7);
          shapeS(c, circ(36, 38, 36), '#7fe0ff', '#48b8e0', 7);
        },
      },
      {
        name: 'Cabeça',
        x: 375,
        y: 395,
        z: 3,
        draw: (c) => {
          shapeS(c, ell(38, -74, 20, 38, 0.2), '#ffffff', '#e4ddf0', 7);
          shapeS(c, ell(0, 0, 88, 72, -0.15), '#ffffff', '#e4ddf0', 11);
          fillp(c, ell(-58, 14, 38, 30), '#ffe0ee');
          eye(c, -18, -14, 12);
          fillp(c, ell(-34, 14, 14, 8), 'rgba(255,130,170,.6)');
        },
      },
      {
        name: 'Chifre mágico',
        x: 350,
        y: 268,
        z: 4,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.06 }),
        draw: (c) => {
          const horn = poly([[-24, 58], [-4, -68], [24, 58]]);
          shapeS(c, horn, '#ffd23f', '#e0a400', 7);
          clipRun(c, horn, () => {
            line(c, [[-20, 20], [20, 4]], '#fff4b8', 8);
            line(c, [[-14, -12], [14, -26]], '#fff4b8', 8);
          });
          strokep(c, horn);
        },
      },
    ],
  },

  /* 6. Fada (asinhas) */
  {
    id: 'fada',
    category: 'dinossauros-fantasia',
    name: 'Fada',
    short: 'Fada',
    art: 'a',
    title: 'Monte a Fada',
    bg: bgFairytale,
    fx: fxTwinkle,
    guide: '#3a1e5c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff0fb',
      ink: '#541e66',
      accent: '#e05cb8',
      confetti: ['#e05cb8', '#7fe0ff', '#ffd23f', '#ffffff', '#b388ff', '#5ee08a', '#ff8fb1', '#c9a6f0', '#fff3c0'],
    },
    parts: [
      {
        name: 'Asinhas mágicas',
        x: 480,
        y: 465,
        z: 0,
        idle: (tt) => ({ sx: 0.94 + Math.sin(tt * 7) * 0.06 }),
        draw: (c) => {
          shapeS(c, ell(-115, -35, 92, 56, -0.45), '#bceeff', '#8ad6f5', 9);
          shapeS(c, ell(115, -35, 92, 56, 0.45), '#bceeff', '#8ad6f5', 9);
          shapeS(c, ell(-92, 48, 68, 42, 0.4), '#d8f4ff', '#9be0fa', 8);
          shapeS(c, ell(92, 48, 68, 42, -0.4), '#d8f4ff', '#9be0fa', 8);
        },
      },
      {
        name: 'Vestido',
        x: 480,
        y: 575,
        z: 1,
        draw: (c) => {
          limbs(c, [{ pts: [[-32, 80], [-36, 145]], w: 22 }, { pts: [[32, 80], [36, 145]], w: 22 }], '#ffcfb3');
          const dress = poly([[-45, -85], [45, -85], [115, 95], [0, 72], [-115, 95]]);
          shapeS(c, dress, '#ff7eb3', '#e04f8d', 12);
        },
      },
      {
        name: 'Cabeça e cabelo',
        x: 480,
        y: 355,
        z: 2,
        draw: (c) => {
          shapeS(c, circ(0, -52, 36), '#ffd23f', '#e0a400', 7);
          shapeS(c, circ(0, 10, 74), '#ffcfb3', '#f0af8a', 10);
          shapeS(c, ell(-36, -34, 42, 22, -0.3), '#ffd23f', '#e0a400', 6);
          shapeS(c, ell(36, -34, 42, 22, 0.3), '#ffd23f', '#e0a400', 6);
          cuteFace(c, { y: 18, eyeX: 28, eyeR: 11, smileR: 18 });
        },
      },
      {
        name: 'Varinha mágica',
        x: 625,
        y: 455,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-45, 75], [25, -45]], w: 12 }], '#8a5a2b');
          shapeS(c, starPoly(32, -55, 38, 17, 5), '#ffd23f', '#e0a400', 6);
        },
      },
    ],
  },

  /* 7. Bruxinha com chapéu */
  {
    id: 'bruxinha',
    category: 'dinossauros-fantasia',
    name: 'Bruxinha com chapéu',
    short: 'Bruxinha',
    art: 'a',
    title: 'Monte a Bruxinha',
    bg: bgHalloween,
    fx: fxTwinkle,
    guide: '#2a1242',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f2e8ff',
      ink: '#42196b',
      accent: '#7c3aed',
      confetti: ['#7c3aed', '#ff8a2b', '#ffd23f', '#5ee08a', '#ffffff', '#2b3446', '#ff8fb1', '#b388ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Vassoura',
        x: 500,
        y: 665,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.03 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-210, 15], [160, -15]], w: 18 }], '#a86a34');
          shapeS(c, poly([[145, -18], [235, -52], [235, 32], [145, 12]]), '#ffd23f', '#e0a400', 8);
        },
      },
      {
        name: 'Vestido e capa',
        x: 480,
        y: 570,
        z: 1,
        draw: (c) => {
          const dress = poly([[-48, -75], [48, -75], [112, 95], [-112, 95]]);
          shapeS(c, dress, '#7c3aed', '#5820b8', 12);
          shape(c, rr(-56, 20, 112, 22, 8), '#ff8a2b', 5);
        },
      },
      {
        name: 'Cabeça e cabelo',
        x: 480,
        y: 388,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 22, 96, 86), '#ff8a2b', '#d9620b', 10);
          shapeS(c, circ(0, 0, 74), '#ffcfb3', '#f0af8a', 10);
          cuteFace(c, { y: 12, eyeX: 28, eyeR: 11, smileR: 18 });
        },
      },
      {
        name: 'Chapéu de bruxa',
        x: 480,
        y: 235,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2.4) * 0.05 }),
        draw: (c) => {
          shapeS(c, ell(0, 62, 138, 28), '#2b3446', '#161b26', 8);
          shapeS(c, poly([[-72, 58], [0, -108], [72, 58]]), '#2b3446', '#161b26', 10);
          shape(c, rr(-64, 24, 128, 22, 6), '#7c3aed', 5);
          shape(c, rr(-18, 20, 36, 30, 5), '#ffd23f', 4);
        },
      },
    ],
  },

  /* 8. Princesa com coroa */
  {
    id: 'princesa',
    category: 'dinossauros-fantasia',
    name: 'Princesa com coroa',
    short: 'Princesa',
    art: 'a',
    title: 'Monte a Princesa',
    bg: bgFairytale,
    fx: fxPetals,
    guide: '#5c1838',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe9f5',
      ink: '#63183d',
      accent: '#ec4899',
      confetti: ['#ec4899', '#ffd23f', '#b388ff', '#7fe0ff', '#ffffff', '#ff8fb1', '#5ee08a', '#f472b6', '#fff3c0'],
    },
    parts: [
      {
        name: 'Vestido rodado',
        x: 480,
        y: 590,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: [[-45, -75], [-115, -15]], w: 24 }, { pts: [[45, -75], [115, -15]], w: 24 }], '#ffcfb3');
          const gown = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-48, -95);
            c2.lineTo(48, -95);
            c2.quadraticCurveTo(135, 35, 145, 135);
            c2.quadraticCurveTo(0, 155, -145, 135);
            c2.quadraticCurveTo(-135, 35, -48, -95);
            c2.closePath();
          };
          shapeS(c, gown, '#ff6ba8', '#db3d7d', 14);
          fillp(c, ell(0, 40, 70, 95), '#ffb3d1');
        },
      },
      {
        name: 'Cabeça e cabelo',
        x: 480,
        y: 375,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 24, 98, 92), '#8a5229', '#613414', 10);
          shapeS(c, circ(0, 0, 76), '#ffcfb3', '#f0af8a', 10);
          shapeS(c, ell(-36, -44, 42, 22, -0.3), '#8a5229', '#613414', 6);
          shapeS(c, ell(36, -44, 42, 22, 0.3), '#8a5229', '#613414', 6);
          cuteFace(c, { y: 10, eyeX: 28, eyeR: 11, smileR: 18 });
        },
      },
      {
        name: 'Coroa dourada',
        x: 480,
        y: 268,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2.5) * 4 }),
        draw: (c) => {
          const crown = poly([[-58, 32], [58, 32], [68, -28], [28, 6], [0, -45], [-28, 6], [-68, -28]]);
          shapeS(c, crown, '#ffd23f', '#e0a400', 7);
          dot(c, 0, 12, 9, '#ec4899');
          dot(c, -36, 14, 7, '#4dabf7');
          dot(c, 36, 14, 7, '#4dabf7');
        },
      },
    ],
  },

  /* 9. Super-Herói com capa */
  {
    id: 'super-heroi',
    category: 'dinossauros-fantasia',
    name: 'Super-Herói com capa',
    short: 'Super-Herói',
    art: 'o',
    title: 'Monte o Super-Herói',
    bg: bgCityRoad,
    fx: fxClouds,
    guide: '#16285a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f0ff',
      ink: '#152c66',
      accent: '#e83b3b',
      confetti: ['#e83b3b', '#2563eb', '#ffd23f', '#ffffff', '#5ee08a', '#ff8a3c', '#7fd3ff', '#2b3446', '#fff3c0'],
    },
    parts: [
      {
        name: 'Capa vermelha',
        x: 480,
        y: 545,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 4) * 0.04 }),
        draw: (c) => {
          const cape = poly([[-65, -95], [65, -95], [155, 145], [-155, 145]]);
          shapeS(c, cape, '#e83b3b', '#b82222', 11);
        },
      },
      {
        name: 'Uniforme',
        x: 480,
        y: 565,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-65, -45], [-135, -105]], w: 32 },
              { pts: [[65, -45], [135, 10]], w: 32 },
              { pts: [[-35, 75], [-45, 165]], w: 36 },
              { pts: [[35, 75], [45, 165]], w: 36 },
            ],
            '#2563eb'
          );
          shapeS(c, rr(-68, -78, 136, 165, 32), '#2563eb', '#1846b0', 12);
          shape(c, rr(-68, 22, 136, 26, 8), '#ffd23f', 5);
          shapeS(c, starPoly(0, -24, 34, 15, 5), '#ffd23f', '#e0a400', 4);
        },
      },
      {
        name: 'Cabeça e máscara',
        x: 480,
        y: 355,
        z: 2,
        draw: (c) => {
          shapeS(c, circ(0, 0, 82), '#ffcfb3', '#f0af8a', 10);
          // cabelo
          shapeS(c, ell(0, -56, 76, 36), '#2b3446', '#161b26', 6);
          // máscara
          shapeS(c, rr(-76, -32, 152, 44, 20), '#e83b3b', '#b82222', 6);
          eye(c, -28, -10, 11, '#fff');
          eye(c, 28, -10, 11, '#fff');
          dot(c, -28, -10, 5, OUT);
          dot(c, 28, -10, 5, OUT);
          c.beginPath();
          c.arc(0, 26, 20, 0.15 * Math.PI, 0.85 * Math.PI);
          c.lineWidth = 6;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
    ],
  },

  /* 10. Monstrinho de um olho */
  {
    id: 'monstrinho',
    category: 'dinossauros-fantasia',
    name: 'Monstrinho de um olho',
    short: 'Monstrinho',
    art: 'o',
    title: 'Monte o Monstrinho',
    bg: bgHalloween,
    fx: fxTwinkle,
    guide: '#163844',
    guideLine: '#7fe0c3',
    theme: {
      paper: '#e3fbf5',
      ink: '#134d44',
      accent: '#20c997',
      confetti: ['#20c997', '#b388ff', '#ffd23f', '#ff6b9d', '#ffffff', '#4dabf7', '#5ee08a', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Braços e pernas',
        x: 480,
        y: 575,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-115, -25], [-190, -65]], w: 34 },
              { pts: [[115, -25], [190, -65]], w: 34 },
              { pts: [[-65, 95], [-75, 168]], w: 42 },
              { pts: [[65, 95], [75, 168]], w: 42 },
            ],
            '#20c997'
          );
        },
      },
      {
        name: 'Corpo peludinho',
        x: 480,
        y: 515,
        z: 1,
        draw: (c) => {
          shapeS(c, poly([[-95, -135], [-125, -205], [-55, -155]]), '#ffd23f', '#e0a400', 7);
          shapeS(c, poly([[95, -135], [125, -205], [55, -155]]), '#ffd23f', '#e0a400', 7);
          const body = ell(0, 0, 155, 172);
          shapeS(c, body, '#20c997', '#139970', 14);
          dot(c, -85, 65, 18, '#139970');
          dot(c, 92, 42, 14, '#139970');
        },
      },
      {
        name: 'Olho gigante',
        x: 480,
        y: 445,
        z: 2,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 3) * 0.04 }),
        draw: (c) => {
          shape(c, circ(0, 0, 74), '#ffffff', 8);
          dot(c, 0, 0, 38, '#7c3aed');
          dot(c, 0, 0, 20, OUT);
          dot(c, -14, -16, 10, '#ffffff');
        },
      },
      {
        name: 'Sorriso com dentinho',
        x: 480,
        y: 575,
        z: 3,
        draw: (c) => {
          const m = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-78, -16);
            c2.quadraticCurveTo(0, 56, 78, -16);
            c2.closePath();
          };
          shape(c, m, '#ff5c8a', 6);
          shape(c, poly([[-24, -14], [-4, -14], [-14, 14]]), '#ffffff', 4);
          shape(c, poly([[12, -14], [32, -14], [22, 14]]), '#ffffff', 4);
        },
      },
    ],
  },
];
