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
} from '../../engine/draw';
import { bgDeepSea, bgBeach, bgPirateSea, fxBubbles, fxClouds } from '../../engine/backgrounds';

export const fundoDoMarModels: ModelDef[] = [
  /* 1. Polvo Confeiteiro ⭐ */
  {
    id: 'polvo-confeiteiro',
    category: 'fundo-do-mar',
    name: 'Polvo Confeiteiro',
    short: 'Polvo Confeiteiro',
    art: 'o',
    title: 'Monte o Polvo Confeiteiro',
    featured: true,
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#1d103c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f0e6ff',
      ink: '#3a1a6b',
      accent: '#9b5de5',
      confetti: ['#9b5de5', '#ff8fb1', '#ffd23f', '#ffffff', '#7fe0c3', '#4dabf7', '#ff6b9d', '#5ee08a', '#fff3c0'],
    },
    parts: [
      {
        name: 'Tentáculos',
        x: 480,
        y: 630,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.03 }),
        draw: (c) => {
          const arms: [number, number][][] = [
            smoothPts([[-50, -60], [-145, -10], [-200, 75], [-160, 125]], 8),
            smoothPts([[-25, -45], [-80, 40], [-75, 130], [-30, 140]], 8),
            smoothPts([[25, -45], [80, 40], [75, 130], [30, 140]], 8),
            smoothPts([[50, -60], [145, -10], [200, 75], [160, 125]], 8),
          ];
          limbs(
            c,
            arms.map((pts) => ({ pts, w: 46 })),
            '#b07ff0'
          );
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 455,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 155, 138), '#b07ff0', '#8754cc', 14);
          cuteFace(c, { y: 12, eyeX: 52, eyeR: 15, smileR: 28 });
        },
      },
      {
        name: 'Chapéu de chef',
        x: 480,
        y: 258,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2.2) * 4 }),
        draw: (c) => {
          const puff = both(
            circ(-64, -36, 52),
            circ(0, -56, 62),
            circ(64, -36, 52),
            rr(-92, -35, 184, 70, 18)
          );
          strokep(c, puff, OUT, 14);
          fillp(c, puff, '#ffffff');
          shapeS(c, rr(-95, 18, 190, 48, 14), '#f2f5fa', '#d8e0ee', 6);
        },
      },
      {
        name: 'Cupcake na mão',
        x: 680,
        y: 560,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.08 }),
        draw: (c) => {
          shapeS(c, poly([[-48, 0], [48, 0], [34, 66], [-34, 66]]), '#ffd23f', '#e0a400', 7);
          const frost = both(ell(0, -22, 54, 34), ell(0, -48, 36, 26));
          strokep(c, frost, OUT, 12);
          fillp(c, frost, '#ff8fb1');
          shapeS(c, circ(0, -76, 16), '#e8453c', '#b8251e', 4);
        },
      },
    ],
  },

  /* 2. Baleia com jato */
  {
    id: 'baleia',
    category: 'fundo-do-mar',
    name: 'Baleia com jato',
    short: 'Baleia',
    art: 'a',
    title: 'Monte a Baleia com Jato',
    bg: bgPirateSea,
    fx: fxBubbles,
    guide: '#10355a',
    guideLine: '#ffffff',
    theme: {
      paper: '#e3f4ff',
      ink: '#103b66',
      accent: '#2b8ae2',
      confetti: ['#2b8ae2', '#7fd3ff', '#ffffff', '#ffd23f', '#5ee08a', '#ff8fb1', '#1b5f9e', '#a8e4ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cauda',
        x: 660,
        y: 550,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.08 }),
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-75, 25);
            c2.quadraticCurveTo(20, 0, 52, -78);
            c2.quadraticCurveTo(105, -55, 85, 0);
            c2.quadraticCurveTo(115, 42, 65, 76);
            c2.quadraticCurveTo(15, 25, -75, 50);
            c2.closePath();
          };
          shapeS(c, p, '#3b9ae8', '#2272b8', 11);
        },
      },
      {
        name: 'Corpo',
        x: 455,
        y: 535,
        z: 1,
        draw: (c) => {
          const body = ell(0, 0, 200, 145);
          shapeS(c, body, '#4dabf7', '#2b82cc', 15);
          clipRun(c, body, () => {
            fillp(c, ell(-20, 96, 175, 75), '#e8f5ff');
            for (let x = -130; x < 90; x += 30) {
              line(c, [[x, 45], [x, 145]], 'rgba(70,130,180,.25)', 5);
            }
          });
          strokep(c, body);
          eye(c, -108, -14, 15);
          fillp(c, ell(-132, 16, 16, 10), 'rgba(255,130,160,.6)');
          c.beginPath();
          c.arc(-95, 28, 38, 0.1 * Math.PI, 0.7 * Math.PI);
          c.lineWidth = 7;
          c.strokeStyle = OUT;
          c.lineCap = 'round';
          c.stroke();
        },
      },
      {
        name: 'Nadadeira',
        x: 425,
        y: 625,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-40, -20);
            c2.quadraticCurveTo(35, -35, 72, 22);
            c2.quadraticCurveTo(18, 52, -40, 18);
            c2.closePath();
          };
          shapeS(c, p, '#3b9ae8', '#2272b8', 8);
        },
      },
      {
        name: 'Jato de água',
        x: 455,
        y: 285,
        z: 3,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 5) * 0.07 }),
        draw: (c) => {
          const jet = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-14, 110);
            c2.quadraticCurveTo(-22, -40, -110, -68);
            c2.quadraticCurveTo(-80, -115, -24, -76);
            c2.quadraticCurveTo(0, -118, 24, -76);
            c2.quadraticCurveTo(80, -115, 110, -68);
            c2.quadraticCurveTo(22, -40, 14, 110);
            c2.closePath();
          };
          shapeS(c, jet, '#a8e4ff', '#6ec4f2', 8);
          dot(c, -115, -45, 12, '#d8f3ff');
          dot(c, 115, -45, 12, '#d8f3ff');
        },
      },
    ],
  },

  /* 3. Tubarão fofinho */
  {
    id: 'tubarao',
    category: 'fundo-do-mar',
    name: 'Tubarão fofinho',
    short: 'Tubarão',
    art: 'o',
    title: 'Monte o Tubarão Fofinho',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#162844',
    guideLine: '#7fd3ff',
    theme: {
      paper: '#e3f1fc',
      ink: '#1a385c',
      accent: '#3e84c9',
      confetti: ['#3e84c9', '#7fd3ff', '#ffffff', '#ffd23f', '#ff8fb1', '#5ee08a', '#8d99ae', '#2b3446', '#fff3c0'],
    },
    parts: [
      {
        name: 'Barbatana dorsal',
        x: 475,
        y: 350,
        z: 0,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-55, 65);
            c2.quadraticCurveTo(-20, -65, 48, -82);
            c2.quadraticCurveTo(32, 10, 58, 65);
            c2.closePath();
          };
          shapeS(c, p, '#5f9bd8', '#3c73ad', 9);
        },
      },
      {
        name: 'Cauda',
        x: 685,
        y: 515,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.08 }),
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-70, 0);
            c2.quadraticCurveTo(35, -35, 78, -92);
            c2.quadraticCurveTo(55, 0, 78, 86);
            c2.quadraticCurveTo(35, 35, -70, 22);
            c2.closePath();
          };
          shapeS(c, p, '#5f9bd8', '#3c73ad', 9);
        },
      },
      {
        name: 'Corpo',
        x: 460,
        y: 525,
        z: 1,
        draw: (c) => {
          const b = ell(0, 0, 210, 130);
          shapeS(c, b, '#6da9e6', '#467ebb', 14);
          clipRun(c, b, () => {
            fillp(c, ell(-10, 82, 195, 75), '#f5f9ff');
          });
          strokep(c, b);
          eye(c, -115, -18, 15);
          // guelras
          for (let i = 0; i < 3; i++) {
            line(c, [[-38 + i * 20, -25], [-32 + i * 20, 20]], OUT, 5);
          }
        },
      },
      {
        name: 'Sorriso com dentinhos',
        x: 345,
        y: 562,
        z: 2,
        draw: (c) => {
          const m = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-62, -16);
            c2.quadraticCurveTo(0, 52, 62, -16);
            c2.closePath();
          };
          shape(c, m, '#e85a7a', 6);
          [-32, 0, 32].forEach((x) => {
            shape(c, poly([[x - 10, -14], [x + 10, -14], [x, 8]]), '#ffffff', 4);
          });
        },
      },
      {
        name: 'Nadadeira',
        x: 470,
        y: 625,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.08 }),
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-45, -22);
            c2.quadraticCurveTo(25, -28, 72, 34);
            c2.quadraticCurveTo(0, 55, -45, 18);
            c2.closePath();
          };
          shapeS(c, p, '#5f9bd8', '#3c73ad', 8);
        },
      },
    ],
  },

  /* 4. Cavalo-Marinho */
  {
    id: 'cavalo-marinho',
    category: 'fundo-do-mar',
    name: 'Cavalo-Marinho',
    short: 'Cavalo-Marinho',
    art: 'o',
    title: 'Monte o Cavalo-Marinho',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#4a240e',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff2e2',
      ink: '#663010',
      accent: '#ff8a3c',
      confetti: ['#ff8a3c', '#ffd23f', '#7fe0c3', '#ff8fb1', '#ffffff', '#4dabf7', '#5ee08a', '#ffa96b', '#fff3c0'],
    },
    parts: [
      {
        name: 'Crina e nadadeira',
        x: 545,
        y: 445,
        z: 0,
        idle: (tt) => ({ sx: 1 + Math.sin(tt * 7) * 0.08 }),
        draw: (c) => {
          const fin = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-22, -45);
            c2.quadraticCurveTo(65, -70, 52, 5);
            c2.quadraticCurveTo(65, 65, -22, 45);
            c2.closePath();
          };
          shapeS(c, fin, '#ffd23f', '#e0a400', 8);
          for (let y = -135; y < -45; y += 34) {
            shapeS(c, poly([[-25, y], [32, y - 14], [16, y + 18]]), '#ff5a7a', '#d63356', 5);
          }
        },
      },
      {
        name: 'Cauda enrolada',
        x: 475,
        y: 660,
        z: 1,
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[0, -85], [16, 10], [-20, 82], [-85, 76], [-95, 25], [-52, 16]], 10), w: 54 }], '#ff9f43');
        },
      },
      {
        name: 'Corpo e barriga',
        x: 475,
        y: 500,
        z: 2,
        draw: (c) => {
          const body = ell(0, 0, 96, 128);
          shapeS(c, body, '#ff9f43', '#df7b1c', 12);
          clipRun(c, body, () => {
            fillp(c, ell(-36, 10, 58, 102), '#ffe699');
            for (let y = -65; y <= 75; y += 34) line(c, [[-82, y], [-2, y]], 'rgba(200,110,10,.35)', 6);
          });
          strokep(c, body);
        },
      },
      {
        name: 'Cabeça e focinho',
        x: 450,
        y: 300,
        z: 3,
        idle: (tt) => ({ dy: Math.sin(tt * 2.2) * 5 }),
        draw: (c) => {
          // focinho tubular
          shapeS(c, rr(-138, 10, 92, 34, 16), '#ff9f43', '#df7b1c', 7);
          shapeS(c, ell(0, 0, 82, 76), '#ff9f43', '#df7b1c', 11);
          eye(c, -22, -14, 13);
          fillp(c, ell(-40, 12, 14, 9), 'rgba(255,110,130,.55)');
        },
      },
    ],
  },

  /* 5. Estrela-do-Mar */
  {
    id: 'estrela-do-mar',
    category: 'fundo-do-mar',
    name: 'Estrela-do-Mar',
    short: 'Estrela-do-Mar',
    art: 'a',
    title: 'Monte a Estrela-do-Mar',
    bg: bgBeach,
    fx: fxClouds,
    guide: '#5c2018',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffece8',
      ink: '#6e2218',
      accent: '#ff6b57',
      confetti: ['#ff6b57', '#ffd23f', '#2ea4e0', '#ffffff', '#7fe0c3', '#ff8fb1', '#5ee08a', '#e6be6c', '#fff3c0'],
    },
    parts: [
      {
        name: 'Braços da estrela',
        x: 480,
        y: 520,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 1.8) * 0.04 }),
        draw: (c) => {
          const p = starPoly(0, 0, 235, 110, 5);
          shapeS(c, p, '#ff7866', '#e04f3d', 15);
          // bolinhas texturizadas
          for (let i = 0; i < 5; i++) {
            const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
            dot(c, Math.cos(a) * 145, Math.sin(a) * 145, 12, '#ffbea6');
            dot(c, Math.cos(a) * 105, Math.sin(a) * 105, 8, '#ffbea6');
          }
          strokep(c, p);
        },
      },
      {
        name: 'Rosto sorridente',
        x: 480,
        y: 525,
        z: 2,
        draw: (c) => {
          shape(c, ell(0, 0, 74, 52), 'rgba(255,255,255,.2)', 4);
          cuteFace(c, { y: 4, eyeX: 34, eyeR: 13, smileR: 22 });
        },
      },
      {
        name: 'Óculos de sol',
        x: 480,
        y: 495,
        z: 3,
        draw: (c) => {
          line(c, [[-62, -6], [62, -6]], OUT, 9);
          shapeS(c, rr(-62, -22, 52, 36, 12), '#2b3446', '#181e2b', 5);
          shapeS(c, rr(10, -22, 52, 36, 12), '#2b3446', '#181e2b', 5);
          line(c, [[-50, -10], [-36, 4]], 'rgba(255,255,255,.65)', 5);
          line(c, [[22, -10], [36, 4]], 'rgba(255,255,255,.65)', 5);
        },
      },
    ],
  },

  /* 6. Caranguejo */
  {
    id: 'caranguejo',
    category: 'fundo-do-mar',
    name: 'Caranguejo',
    short: 'Caranguejo',
    art: 'o',
    title: 'Monte o Caranguejo',
    bg: bgBeach,
    fx: fxClouds,
    guide: '#5c1414',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe8e6',
      ink: '#661a18',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ff8a3c', '#ffd23f', '#2ea4e0', '#ffffff', '#e6be6c', '#5ee08a', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Patinhas',
        x: 480,
        y: 625,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-110, -20], [-175, 25], [-195, 75]], w: 22 },
              { pts: [[-95, 10], [-155, 65], [-165, 108]], w: 22 },
              { pts: [[110, -20], [175, 25], [195, 75]], w: 22 },
              { pts: [[95, 10], [155, 65], [165, 108]], w: 22 },
            ],
            '#e8453c'
          );
        },
      },
      {
        name: 'Garra esquerda',
        x: 315,
        y: 410,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          limbs(c, [{ pts: [[55, 95], [10, 40]], w: 24 }], '#e8453c');
          const claw = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, 0, 56, 0.35 * Math.PI, 1.85 * Math.PI);
            c2.lineTo(0, 0);
            c2.closePath();
          };
          shapeS(c, claw, '#ff5a3c', '#c92d18', 9);
        },
      },
      {
        name: 'Garra direita',
        x: 645,
        y: 410,
        z: 1,
        idle: (tt) => ({ rot: -Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          c.scale(-1, 1);
          limbs(c, [{ pts: [[55, 95], [10, 40]], w: 24 }], '#e8453c');
          const claw = (c2: CanvasRenderingContext2D) => {
            c2.arc(0, 0, 56, 0.35 * Math.PI, 1.85 * Math.PI);
            c2.lineTo(0, 0);
            c2.closePath();
          };
          shapeS(c, claw, '#ff5a3c', '#c92d18', 9);
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 575,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 155, 102), '#ff5a3c', '#d63322', 14);
          cuteFace(c, { y: 12, eyeX: 52, eyeR: 12, smileR: 30 });
        },
      },
      {
        name: 'Olhos no topo',
        x: 480,
        y: 452,
        z: 3,
        draw: (c) => {
          limbs(c, [{ pts: [[-55, 45], [-55, -8]], w: 18 }, { pts: [[55, 45], [55, -8]], w: 18 }], '#ff5a3c');
          shape(c, circ(-55, -22, 26), '#ffffff', 6);
          shape(c, circ(55, -22, 26), '#ffffff', 6);
          dot(c, -55, -22, 12, OUT);
          dot(c, 55, -22, 12, OUT);
          dot(c, -59, -26, 4, '#fff');
          dot(c, 51, -26, 4, '#fff');
        },
      },
    ],
  },

  /* 7. Água-Viva */
  {
    id: 'agua-viva',
    category: 'fundo-do-mar',
    name: 'Água-Viva',
    short: 'Água-Viva',
    art: 'a',
    title: 'Monte a Água-Viva',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#3a1444',
    guideLine: '#ff8fb1',
    theme: {
      paper: '#ffe9f7',
      ink: '#5a1848',
      accent: '#ff66a3',
      confetti: ['#ff66a3', '#b388ff', '#7fe0ff', '#ffffff', '#ffd23f', '#ff9ec0', '#5ee08a', '#c9a6f0', '#fff3c0'],
    },
    parts: [
      {
        name: 'Tentáculos longos',
        x: 480,
        y: 590,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.05 }),
        draw: (c) => {
          [-90, -30, 30, 90].forEach((x, i) => {
            const pts = smoothPts(
              [
                [x, -95],
                [x + (i % 2 ? 22 : -22), -20],
                [x + (i % 2 ? -22 : 22), 55],
                [x, 125],
              ],
              8
            );
            limbs(c, [{ pts, w: 22 }], i % 2 ? '#ff8fb1' : '#b388ff');
          });
        },
      },
      {
        name: 'Cúpula',
        x: 480,
        y: 390,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2.2) * 6, sx: 1 + Math.sin(tt * 2.2) * 0.03 }),
        draw: (c) => {
          const dome = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-160, 75);
            c2.bezierCurveTo(-170, -125, 170, -125, 160, 75);
            c2.closePath();
          };
          shapeS(c, dome, '#ff7eb3', '#e04f8d', 13);
          dot(c, -75, -25, 16, 'rgba(255,255,255,.35)');
          dot(c, 65, -40, 12, 'rgba(255,255,255,.3)');
          cuteFace(c, { y: 12, eyeX: 44, eyeR: 13, smileR: 22 });
        },
      },
      {
        name: 'Babado inferior',
        x: 480,
        y: 472,
        z: 2,
        draw: (c) => {
          const frill = both(
            circ(-118, 0, 36),
            circ(-58, 12, 38),
            circ(0, 16, 40),
            circ(58, 12, 38),
            circ(118, 0, 36)
          );
          strokep(c, frill, OUT, 14);
          fillp(c, frill, '#ffb3d1');
        },
      },
    ],
  },

  /* 8. Tartaruga Marinha */
  {
    id: 'tartaruga-marinha',
    category: 'fundo-do-mar',
    name: 'Tartaruga Marinha',
    short: 'Tartaruga Marinha',
    art: 'a',
    title: 'Monte a Tartaruga Marinha',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#103c2a',
    guideLine: '#7fe0c3',
    theme: {
      paper: '#e3f9f0',
      ink: '#124a34',
      accent: '#28a87a',
      confetti: ['#28a87a', '#7fe0c3', '#ffd23f', '#4dabf7', '#ffffff', '#58b368', '#ff8fb1', '#8fd3ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Nadadeiras',
        x: 480,
        y: 575,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.04 }),
        draw: (c) => {
          shapeS(c, ell(-155, -28, 72, 32, -0.5), '#58c98a', '#359c63', 8);
          shapeS(c, ell(135, 36, 56, 26, 0.5), '#58c98a', '#359c63', 8);
          shapeS(c, ell(-120, 62, 56, 26, 0.4), '#58c98a', '#359c63', 8);
        },
      },
      {
        name: 'Cabeça',
        x: 280,
        y: 475,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 74, 62), '#66d99a', '#3ea86e', 10);
          eye(c, -24, -12, 12);
          fillp(c, ell(-38, 12, 13, 8), 'rgba(255,140,160,.55)');
          c.beginPath();
          c.arc(-18, 16, 22, 0.1 * Math.PI, 0.75 * Math.PI);
          c.lineWidth = 5;
          c.strokeStyle = OUT;
          c.lineCap = 'round';
          c.stroke();
        },
      },
      {
        name: 'Casco',
        x: 495,
        y: 515,
        z: 2,
        draw: (c) => {
          const shell = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-165, 55);
            c2.bezierCurveTo(-165, -125, 165, -125, 165, 55);
            c2.closePath();
          };
          shapeS(c, shell, '#2c9665', '#1b6e47', 14);
          shapeS(c, rr(-175, 42, 350, 32, 16), '#ffd23f', '#e0a400', 7);
        },
      },
      {
        name: 'Placas do casco',
        x: 495,
        y: 485,
        z: 3,
        draw: (c) => {
          shapeS(c, ell(0, -18, 58, 42), '#4ec98c', '#359c63', 6);
          shapeS(c, ell(-92, 6, 42, 34, -0.3), '#4ec98c', '#359c63', 6);
          shapeS(c, ell(92, 6, 42, 34, 0.3), '#4ec98c', '#359c63', 6);
        },
      },
    ],
  },

  /* 9. Sereia */
  {
    id: 'sereia',
    category: 'fundo-do-mar',
    name: 'Sereia',
    short: 'Sereia',
    art: 'a',
    title: 'Monte a Sereia',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#163844',
    guideLine: '#ff8fb1',
    theme: {
      paper: '#e3f9fa',
      ink: '#164d5c',
      accent: '#23b5c4',
      confetti: ['#23b5c4', '#ff7fa8', '#ffd23f', '#b388ff', '#ffffff', '#7fe0c3', '#4dabf7', '#ff9f6b', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cabelo atrás',
        x: 480,
        y: 350,
        z: 0,
        draw: (c) => {
          shapeS(c, ell(0, 20, 128, 138), '#ff6b9d', '#d63e75', 12);
        },
      },
      {
        name: 'Cauda',
        x: 495,
        y: 635,
        z: 1,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.05 }),
        draw: (c) => {
          const tail = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-66, -105);
            c2.quadraticCurveTo(-72, 35, 25, 95);
            c2.quadraticCurveTo(95, 115, 125, 65);
            c2.quadraticCurveTo(60, 35, 58, -105);
            c2.closePath();
          };
          shapeS(c, tail, '#26c4b0', '#189685', 11);
          // barbatana
          shapeS(c, ell(125, 52, 48, 22, -0.5), '#7fe0d0', '#48b8a8', 6);
          shapeS(c, ell(135, 86, 48, 22, 0.4), '#7fe0d0', '#48b8a8', 6);
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 465,
        z: 2,
        draw: (c) => {
          limbs(c, [{ pts: [[-50, -35], [-108, 25]], w: 28 }, { pts: [[50, -35], [108, 25]], w: 28 }], '#ffcfb3');
          shapeS(c, rr(-52, -45, 104, 112, 34), '#ffcfb3', '#f0af8a', 9);
          // top conchinhas
          shapeS(c, circ(-26, -8, 24), '#b388ff', '#8a5cf0', 5);
          shapeS(c, circ(26, -8, 24), '#b388ff', '#8a5cf0', 5);
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 335,
        z: 3,
        draw: (c) => {
          shapeS(c, circ(0, 0, 76), '#ffcfb3', '#f0af8a', 10);
          // franja
          shapeS(c, ell(-34, -52, 46, 26, -0.3), '#ff6b9d', '#d63e75', 6);
          shapeS(c, ell(34, -52, 46, 26, 0.3), '#ff6b9d', '#d63e75', 6);
          cuteFace(c, { y: 10, eyeX: 28, eyeR: 11, smileR: 18 });
        },
      },
      {
        name: 'Coroa de estrela',
        x: 480,
        y: 238,
        z: 4,
        idle: (tt) => ({ rot: Math.sin(tt * 2.5) * 0.08 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 34, 16, 5), '#ffd23f', '#e0a400', 6);
        },
      },
    ],
  },

  /* 10. Navio Pirata */
  {
    id: 'navio-pirata',
    category: 'fundo-do-mar',
    name: 'Navio Pirata',
    short: 'Navio Pirata',
    art: 'o',
    title: 'Monte o Navio Pirata',
    bg: bgPirateSea,
    fx: fxClouds,
    guide: '#2a1a10',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff1e0',
      ink: '#4d2a16',
      accent: '#b83227',
      confetti: ['#b83227', '#2b3446', '#ffd23f', '#8a5a2b', '#ffffff', '#2ea4e0', '#5ee08a', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Mastro',
        x: 480,
        y: 430,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-14, -200, 28, 390, 10), '#7a4b22', '#543012', 8);
          shapeS(c, rr(-115, -110, 230, 18, 8), '#7a4b22', '#543012', 5);
        },
      },
      {
        name: 'Vela pirata',
        x: 480,
        y: 410,
        z: 1,
        draw: (c) => {
          const sail = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-125, -105);
            c2.quadraticCurveTo(0, -85, 125, -105);
            c2.quadraticCurveTo(155, 0, 125, 105);
            c2.quadraticCurveTo(0, 85, -125, 105);
            c2.quadraticCurveTo(-95, 0, -125, -105);
            c2.closePath();
          };
          shapeS(c, sail, '#fdf8ee', '#e0d6c2', 11);
          // caveirinha fofa
          dot(c, 0, -6, 32, '#2b3446');
          shape(c, rr(-18, 16, 36, 18, 6), '#2b3446', 4);
          dot(c, -12, -8, 7, '#fff');
          dot(c, 12, -8, 7, '#fff');
        },
      },
      {
        name: 'Casco do navio',
        x: 480,
        y: 635,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.025 }),
        draw: (c) => {
          const hull = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-245, -55);
            c2.lineTo(245, -55);
            c2.quadraticCurveTo(220, 65, 145, 85);
            c2.lineTo(-145, 85);
            c2.quadraticCurveTo(-220, 65, -245, -55);
            c2.closePath();
          };
          shapeS(c, hull, '#a86a34', '#7a4820', 14);
          shapeS(c, rr(-255, -72, 510, 28, 12), '#5c3816', '#3d220a', 7);
          [-130, 0, 130].forEach((x) => {
            shape(c, circ(x, 10, 18), '#ffd23f', 5);
          });
        },
      },
      {
        name: 'Bandeira no topo',
        x: 525,
        y: 215,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 3.5) * 0.08 }),
        draw: (c) => {
          shapeS(c, poly([[-45, -30], [55, -22], [35, 0], [55, 22], [-45, 30]]), '#2b3446', '#161b26', 7);
          dot(c, -2, 0, 11, '#ffffff');
        },
      },
    ],
  },
];
