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
  cuteFace,
  smoothPts,
  txt,
} from '../../engine/draw';
import {
  bgMeadow,
  bgClassroom,
  bgSky,
  bgStage,
  bgRainbowSky,
  bgNightWindow,
  fxClouds,
  fxNotes,
  fxTwinkle,
} from '../../engine/backgrounds';

export const objetosLugaresModels: ModelDef[] = [
  /* 1. Casinha (telhado, porta, janelas, chaminé) */
  {
    id: 'casinha',
    category: 'objetos-lugares',
    name: 'Casinha',
    short: 'Casinha',
    art: 'a',
    title: 'Monte a Casinha',
    featured: true,
    bg: bgMeadow,
    fx: fxClouds,
    guide: '#5c2818',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3e4',
      ink: '#5c2a18',
      accent: '#e85d3c',
      confetti: ['#e85d3c', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#8a5a2b', '#ff8fb1', '#b388ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Chaminé',
        x: 615,
        y: 280,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-36, -65, 72, 130, 8), '#c94c38', '#993222', 8);
          shapeS(c, rr(-46, -72, 92, 24, 8), '#e0624c', '#b3402c', 6);
        },
      },
      {
        name: 'Paredes',
        x: 480,
        y: 575,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-185, -135, 370, 265, 16), '#fff3d6', '#e6d2a8', 14);
        },
      },
      {
        name: 'Telhado',
        x: 480,
        y: 355,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-235, 95], [0, -110], [235, 95]]), '#e85d3c', '#b83c20', 14);
        },
      },
      {
        name: 'Porta',
        x: 415,
        y: 615,
        z: 3,
        draw: (c) => {
          const door = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-48, 92);
            c2.lineTo(-48, -32);
            c2.arc(0, -32, 48, Math.PI, 0);
            c2.lineTo(48, 92);
            c2.closePath();
          };
          shapeS(c, door, '#8a5a2b', '#633d19', 9);
          dot(c, 26, 18, 9, '#ffd23f');
        },
      },
      {
        name: 'Janelas',
        x: 575,
        y: 575,
        z: 4,
        draw: (c) => {
          shapeS(c, rr(-55, -55, 110, 110, 14), '#8fe0ff', '#5cbce0', 7);
          line(c, [[0, -55], [0, 55]], OUT, 6);
          line(c, [[-55, 0], [55, 0]], OUT, 6);
        },
      },
    ],
  },

  /* 2. Mochila Escolar (janeiro) */
  {
    id: 'mochila',
    category: 'objetos-lugares',
    name: 'Mochila Escolar',
    short: 'Mochila',
    art: 'a',
    title: 'Monte a Mochila Escolar',
    seasonNote: 'Volta às aulas',
    bg: bgClassroom,
    fx: fxClouds,
    guide: '#16385c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f1ff',
      ink: '#153a66',
      accent: '#2b8ae2',
      confetti: ['#2b8ae2', '#ffd23f', '#e8453c', '#5ee08a', '#ffffff', '#ff8fb1', '#b388ff', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Alça de cima',
        x: 480,
        y: 265,
        z: 0,
        draw: (c) => {
          c.beginPath();
          c.arc(0, 35, 58, Math.PI, 0);
          c.lineWidth = 34;
          c.strokeStyle = OUT;
          c.stroke();
          c.lineWidth = 20;
          c.strokeStyle = '#ff5a3c';
          c.stroke();
        },
      },
      {
        name: 'Corpo da mochila',
        x: 480,
        y: 495,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-165, -185, 330, 380, 72), '#2b8ae2', '#1b64ab', 15);
          shapeS(c, rr(-165, -45, 330, 48, 12), '#1b64ab', '#114880', 6);
        },
      },
      {
        name: 'Bolso da frente',
        x: 480,
        y: 595,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-122, -75, 244, 155, 34), '#ffd23f', '#e0a400', 10);
          line(c, [[-95, -25], [95, -25]], OUT, 6);
          shape(c, rr(-12, -32, 24, 34, 8), '#e8453c', 5);
        },
      },
      {
        name: 'Lápis e estrela',
        x: 480,
        y: 410,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.05 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 42, 18, 5), '#ff5a3c', '#c9331a', 6);
        },
      },
    ],
  },

  /* 3. Lápis Gigante */
  {
    id: 'lapis-gigante',
    category: 'objetos-lugares',
    name: 'Lápis Gigante',
    short: 'Lápis Gigante',
    art: 'o',
    title: 'Monte o Lápis Gigante',
    bg: bgClassroom,
    fx: fxClouds,
    guide: '#4a3208',
    guideLine: '#ffffff',
    theme: {
      paper: '#fff7db',
      ink: '#543c08',
      accent: '#f0b400',
      confetti: ['#f0b400', '#ff8fb1', '#8d99ae', '#2b3446', '#ffffff', '#ffd23f', '#4dabf7', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Borracha e anel',
        x: 480,
        y: 235,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-65, -75, 130, 82, 28), '#ff8fb1', '#e0638a', 9);
          shapeS(c, rr(-68, -8, 136, 44, 10), '#cfd6e4', '#9aa6b8', 7);
        },
      },
      {
        name: 'Corpo amarelo',
        x: 480,
        y: 445,
        z: 1,
        draw: (c) => {
          const body = rr(-66, -185, 132, 370, 8);
          shapeS(c, body, '#ffd23f', '#e0a400', 12);
          line(c, [[-22, -180], [-22, 180]], 'rgba(180,120,0,.35)', 6);
          line(c, [[22, -180], [22, 180]], 'rgba(180,120,0,.35)', 6);
          cuteFace(c, { y: 12, eyeX: 28, eyeR: 10, smileR: 18 });
        },
      },
      {
        name: 'Ponta de madeira e grafite',
        x: 480,
        y: 685,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 3 }),
        draw: (c) => {
          const cone = poly([[-66, -58], [66, -58], [0, 88]]);
          shapeS(c, cone, '#f4d1a0', '#d6ab72', 9);
          clipRun(c, cone, () => {
            fillp(c, poly([[-30, 32], [30, 32], [0, 88]]), '#2b3446');
          });
          strokep(c, cone);
        },
      },
    ],
  },

  /* 4. Guarda-Chuva colorido */
  {
    id: 'guarda-chuva',
    category: 'objetos-lugares',
    name: 'Guarda-Chuva colorido',
    short: 'Guarda-Chuva',
    art: 'o',
    title: 'Monte o Guarda-Chuva',
    bg: bgSky,
    fx: fxClouds,
    guide: '#16385c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e6f5ff',
      ink: '#1a3d66',
      accent: '#4dabf7',
      confetti: ['#4dabf7', '#ff5a7a', '#ffd23f', '#5ee08a', '#ffffff', '#b388ff', '#ff9f43', '#7fe0c3', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cabo',
        x: 480,
        y: 555,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[0, -240], [0, 125], [22, 165], [62, 160], [72, 128]], 8), w: 22 }], '#8a5a2b');
        },
      },
      {
        name: 'Cúpula arco-íris',
        x: 480,
        y: 365,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          const dome = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-225, 55);
            c2.bezierCurveTo(-225, -155, 225, -155, 225, 55);
            c2.quadraticCurveTo(150, 22, 75, 55);
            c2.quadraticCurveTo(0, 22, -75, 55);
            c2.quadraticCurveTo(-150, 22, -225, 55);
            c2.closePath();
          };
          shapeS(c, dome, '#ff5a7a', '#d63356', 14);
          clipRun(c, dome, () => {
            fillp(c, ell(0, -40, 130, 170), '#ffd23f');
            fillp(c, ell(0, -40, 60, 170), '#4dabf7');
          });
          strokep(c, dome);
          shapeS(c, rr(-12, -135, 24, 38, 10), '#ffd23f', '#e0a400', 5);
        },
      },
    ],
  },

  /* 5. Relógio despertador */
  {
    id: 'relogio-despertador',
    category: 'objetos-lugares',
    name: 'Relógio despertador',
    short: 'Despertador',
    art: 'o',
    title: 'Monte o Relógio Despertador',
    bg: bgClassroom,
    fx: fxTwinkle,
    guide: '#5c1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffece8',
      ink: '#5e1414',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#ffffff', '#2b3446', '#4dabf7', '#5ee08a', '#ff8fb1', '#8d99ae', '#fff3c0'],
    },
    parts: [
      {
        name: 'Sinos e pezinhos',
        x: 480,
        y: 495,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 14) * 0.03 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-95, 135], [-125, 195]], w: 24 }, { pts: [[95, 135], [125, 195]], w: 24 }], '#ffd23f');
          shapeS(c, circ(-132, -148, 54), '#ffd23f', '#e0a400', 8);
          shapeS(c, circ(132, -148, 54), '#ffd23f', '#e0a400', 8);
          shapeS(c, rr(-16, -215, 32, 42, 10), '#8d99ae', '#55617a', 5);
        },
      },
      {
        name: 'Caixa vermelha',
        x: 480,
        y: 505,
        z: 1,
        draw: (c) => {
          shapeS(c, circ(0, 0, 172), '#e8453c', '#b8251e', 15);
          shape(c, circ(0, 0, 135), '#ffffff', 7);
        },
      },
      {
        name: 'Ponteiros',
        x: 480,
        y: 505,
        z: 2,
        idle: (tt) => ({ rot: tt * 0.7 }),
        draw: (c) => {
          limbs(c, [{ pts: [[0, 0], [0, -88]], w: 14 }, { pts: [[0, 0], [64, 34]], w: 14 }], '#2b3446');
          shapeS(c, circ(0, 0, 18), '#ffd23f', '#e0a400', 4);
        },
      },
    ],
  },

  /* 6. Guitarra */
  {
    id: 'guitarra',
    category: 'objetos-lugares',
    name: 'Guitarra',
    short: 'Guitarra',
    art: 'a',
    title: 'Monte a Guitarra',
    bg: bgStage,
    fx: fxNotes,
    guide: '#5c1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe9ec',
      ink: '#5e1424',
      accent: '#e83b55',
      confetti: ['#e83b55', '#ffd23f', '#4dabf7', '#ffffff', '#b388ff', '#5ee08a', '#ff9f43', '#2b3446', '#fff3c0'],
    },
    parts: [
      {
        name: 'Braço da guitarra',
        x: 480,
        y: 335,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-26, -110, 52, 260, 12), '#c98a4b', '#9e652e', 9);
          shapeS(c, rr(-40, -185, 80, 92, 18), '#e83b55', '#b82239', 8);
          [-165, -135, -105].forEach((y) => {
            dot(c, -48, y, 8, '#ffd23f');
            dot(c, 48, y, 8, '#ffd23f');
          });
        },
      },
      {
        name: 'Corpo da guitarra',
        x: 480,
        y: 595,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.03 }),
        draw: (c) => {
          const body = both(ell(0, -45, 96, 84), ell(0, 48, 138, 102));
          strokep(c, body, OUT, 14);
          fillp(c, body, '#e83b55');
          shapeS(c, ell(26, 48, 56, 44), '#ffffff', '#dce4f0', 6);
          shape(c, rr(-42, 42, 84, 24, 6), '#2b3446', 5);
        },
      },
      {
        name: 'Cordas',
        x: 480,
        y: 455,
        z: 2,
        draw: (c) => {
          [-14, -4, 6, 16].forEach((x) => {
            line(c, [[x, -265], [x, 175]], '#ffd23f', 4);
          });
        },
      },
    ],
  },

  /* 7. Tambor */
  {
    id: 'tambor',
    category: 'objetos-lugares',
    name: 'Tambor',
    short: 'Tambor',
    art: 'o',
    title: 'Monte o Tambor',
    bg: bgStage,
    fx: fxNotes,
    guide: '#4a1818',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff3e0',
      ink: '#5c2018',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#ff8fb1', '#b388ff', '#a86a34', '#fff3c0'],
    },
    parts: [
      {
        name: 'Corpo do tambor',
        x: 480,
        y: 545,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-175, -105, 350, 215, 28), '#e8453c', '#b8251e', 14);
          line(c, [[-155, -80], [-75, 95], [0, -80], [75, 95], [155, -80]], '#ffd23f', 12);
          shapeS(c, ell(0, -102, 185, 54), '#fff7dc', '#e6d8ad', 10);
          shapeS(c, rr(-185, 86, 370, 34, 16), '#4dabf7', '#2b7fc4', 7);
        },
      },
      {
        name: 'Baquetas',
        x: 480,
        y: 355,
        z: 1,
        idle: (tt) => ({ dy: Math.abs(Math.sin(tt * 6)) * -14 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-155, -65], [-38, 45]], w: 18 }, { pts: [[155, -65], [38, 45]], w: 18 }], '#d9a46c');
          shapeS(c, circ(-34, 48, 22), '#ffffff', '#dce4f0', 5);
          shapeS(c, circ(34, 48, 22), '#ffffff', '#dce4f0', 5);
        },
      },
    ],
  },

  /* 8. Arco-Íris com nuvens */
  {
    id: 'arco-iris',
    category: 'objetos-lugares',
    name: 'Arco-Íris com nuvens',
    short: 'Arco-Íris',
    art: 'o',
    title: 'Monte o Arco-Íris',
    bg: bgRainbowSky,
    fx: fxClouds,
    guide: '#3a225c',
    guideLine: '#ffffff',
    theme: {
      paper: '#eef6ff',
      ink: '#243a66',
      accent: '#ff5a7a',
      confetti: ['#ff5a3c', '#ff9f43', '#ffd23f', '#58c958', '#4dabf7', '#b388ff', '#ffffff', '#ff8fb1', '#7fe0c3'],
    },
    parts: [
      {
        name: 'Arco-Íris',
        x: 480,
        y: 545,
        z: 0,
        draw: (c) => {
          const bands: [number, string][] = [
            [275, '#ff5a5a'],
            [240, '#ff9f43'],
            [205, '#ffd23f'],
            [170, '#58c958'],
            [135, '#4dabf7'],
            [100, '#9b6bd6'],
          ];
          bands.forEach(([r, col]) => {
            c.beginPath();
            c.arc(0, 65, r, Math.PI, 0);
            c.lineWidth = 38;
            c.strokeStyle = col;
            c.stroke();
          });
          strokep(c, (c2) => c2.arc(0, 65, 294, Math.PI, 0), OUT, 8);
          strokep(c, (c2) => c2.arc(0, 65, 82, Math.PI, 0), OUT, 8);
        },
      },
      {
        name: 'Nuvem esquerda',
        x: 245,
        y: 625,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 5 }),
        draw: (c) => {
          const cl = both(circ(-58, 12, 46), circ(0, -14, 56), circ(58, 12, 46), rr(-86, 12, 172, 46, 22));
          strokep(c, cl, OUT, 14);
          fillp(c, cl, '#ffffff');
          cuteFace(c, { y: 12, eyeX: 28, eyeR: 9, smileR: 15 });
        },
      },
      {
        name: 'Nuvem direita',
        x: 715,
        y: 625,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2 + 1) * 5 }),
        draw: (c) => {
          const cl = both(circ(-58, 12, 46), circ(0, -14, 56), circ(58, 12, 46), rr(-86, 12, 172, 46, 22));
          strokep(c, cl, OUT, 14);
          fillp(c, cl, '#ffffff');
          cuteFace(c, { y: 12, eyeX: 28, eyeR: 9, smileR: 15 });
        },
      },
    ],
  },

  /* 9. Sol sorridente */
  {
    id: 'sol-sorridente',
    category: 'objetos-lugares',
    name: 'Sol sorridente',
    short: 'Sol Sorridente',
    art: 'o',
    title: 'Monte o Sol Sorridente',
    bg: bgSky,
    fx: fxClouds,
    guide: '#5c3a08',
    guideLine: '#ffffff',
    theme: {
      paper: '#fff9dc',
      ink: '#5c3b08',
      accent: '#ff9f1c',
      confetti: ['#ff9f1c', '#ffd23f', '#ff5a3c', '#ffffff', '#7fd3ff', '#5ee08a', '#ff8fb1', '#fff3c0', '#ffe066'],
    },
    parts: [
      {
        name: 'Raios do sol',
        x: 480,
        y: 480,
        z: 0,
        idle: (tt) => ({ rot: tt * 0.4 }),
        draw: (c) => {
          for (let i = 0; i < 12; i++) {
            c.save();
            c.rotate((i / 12) * TAU);
            shapeS(c, poly([[-26, -155], [0, -235], [26, -155]]), i % 2 ? '#ff9f1c' : '#ffd23f', '#d97a00', 6);
            c.restore();
          }
        },
      },
      {
        name: 'Centro sorridente',
        x: 480,
        y: 480,
        z: 1,
        draw: (c) => {
          shapeS(c, circ(0, 0, 148), '#ffd23f', '#e8a800', 14);
          cuteFace(c, { y: 8, eyeX: 48, eyeR: 15, smileR: 32 });
        },
      },
    ],
  },

  /* 10. Lua com estrela */
  {
    id: 'lua-estrela',
    category: 'objetos-lugares',
    name: 'Lua com estrela',
    short: 'Lua e Estrela',
    art: 'a',
    title: 'Monte a Lua com Estrela',
    bg: bgNightWindow,
    fx: fxTwinkle,
    guide: '#162044',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e6ecff',
      ink: '#1a2759',
      accent: '#4a6cf7',
      confetti: ['#ffd23f', '#4a6cf7', '#ffffff', '#b388ff', '#7fe0ff', '#ff8fb1', '#5ee08a', '#ffe066', '#fff3c0'],
    },
    parts: [
      {
        name: 'Lua crescente',
        x: 455,
        y: 485,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 1.6) * 0.04 }),
        draw: (c) => {
          const moon = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, 0, 185, 0.35 * Math.PI, 1.65 * Math.PI);
            c2.bezierCurveTo(-18, -110, -18, 110, Math.cos(0.35 * Math.PI) * 185, Math.sin(0.35 * Math.PI) * 185);
            c2.closePath();
          };
          shapeS(c, moon, '#ffe066', '#e0b420', 14);
          dot(c, -82, -58, 16, '#e6be2e');
          dot(c, -108, 34, 22, '#e6be2e');
          cuteFace(c, { y: 6, eyeX: -62, eyeR: 10, smileR: 16, blush: false });
        },
      },
      {
        name: 'Estrelinha',
        x: 615,
        y: 385,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2.5) * 6, rot: Math.sin(tt * 2) * 0.08 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 82, 38, 5), '#ffd23f', '#e0a400', 9);
          cuteFace(c, { y: 4, eyeX: 20, eyeR: 8, smileR: 12 });
        },
      },
    ],
  },
];
