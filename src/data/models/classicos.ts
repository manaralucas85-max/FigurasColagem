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
  star4,
  smoothPts,
  txt,
} from '../../engine/draw';
import { getCurK } from '../../engine/renderer';
import {
  bgSpace,
  bgPrehistoric,
  bgDeepSea,
  bgWorkshop,
  bgIce,
  bgStand,
  bgSunsetSea,
  bgBamboo,
  bgPond,
  bgTrack,
  bgFairytale,
  bgLeaf,
  fxTwinkle,
  fxEmbers,
  fxBubbles,
  fxLeds,
  fxSnow,
  fxSprinkles,
  fxSunset,
  fxLeaves,
  fxFireflies,
  fxClouds,
  fxPetals,
} from '../../engine/backgrounds';

const rocketFin = (c: CanvasRenderingContext2D) => {
  const p = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(48, -95);
    c2.quadraticCurveTo(-60, -10, -88, 105);
    c2.quadraticCurveTo(-20, 72, 48, 60);
    c2.closePath();
  };
  shapeS(c, p, '#ff5a3c', '#d63a1c', 9);
  clipRun(c, p, () => {
    line(c, [[20, -40], [-50, 70]], 'rgba(255,255,255,.35)', 7);
  });
  strokep(c, p);
};

const dinoLeg = (c: CanvasRenderingContext2D) => {
  const p = rr(-46, -75, 92, 150, 34);
  shapeS(c, p, '#58b368', '#3c8f4a', 9);
  clipRun(c, p, () => {
    [-24, 0, 24].forEach((x) => {
      c.beginPath();
      c.arc(x, 74, 13, Math.PI, 0);
      c.closePath();
      c.fillStyle = '#f4e9c8';
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = '#3c8f4a';
      c.stroke();
    });
  });
  strokep(c, p);
};

const octoArm = (c: CanvasRenderingContext2D, pts: [number, number][], w: number, col: string) => {
  const sp = smoothPts(pts, 10);
  limbs(c, [{ pts: sp, w }], col);
  for (let i = 5; i < sp.length - 2; i += 5) {
    dot(c, sp[i][0], sp[i][1] + w * 0.16, w * 0.15, 'rgba(255,255,255,.5)');
  }
};

const octoSideArms = (c: CanvasRenderingContext2D) => {
  octoArm(c, [[55, -70], [-10, 10], [-60, 100], [-20, 160], [30, 140]], 48, '#9b6bd6');
  octoArm(c, [[85, -50], [40, 40], [22, 130], [70, 175], [112, 148]], 44, '#9b6bd6');
};

const robotLeg = (c: CanvasRenderingContext2D) => {
  const leg = rr(-32, -70, 64, 120, 20);
  const foot = rr(-48, 34, 96, 48, 18);
  const p = both(leg, foot);
  strokep(c, p, OUT, 14);
  fillp(c, leg, '#8d99ae');
  fillp(c, foot, '#ff8a3c');
  strokep(c, p);
  dot(c, 0, -10, 9, '#55617a');
  strokep(c, circ(0, -10, 9), OUT, 4);
};

const robotArm = (c: CanvasRenderingContext2D) => {
  limbs(c, [{ pts: [[46, -72], [6, -6], [-8, 72]], w: 32 }], '#8d99ae');
  shapeS(c, circ(46, -72, 26), '#4cc9b8', '#22907f', 6);
  shapeS(c, circ(-12, 92, 27), '#ff8a3c', '#d66a1c', 6);
};

const pengFoot = (c: CanvasRenderingContext2D) => {
  const p = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(-46, -10);
    c2.quadraticCurveTo(-6, -34, 44, -12);
    c2.quadraticCurveTo(56, 8, 34, 16);
    c2.lineTo(-38, 16);
    c2.quadraticCurveTo(-52, 8, -46, -10);
    c2.closePath();
  };
  shapeS(c, p, '#ff9f3c', '#e07f1c', 7);
};

const pengWing = (c: CanvasRenderingContext2D) => {
  const p = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(38, -115);
    c2.quadraticCurveTo(-60, -40, -52, 95);
    c2.quadraticCurveTo(-30, 150, 10, 120);
    c2.quadraticCurveTo(48, 20, 38, -115);
    c2.closePath();
  };
  shapeS(c, p, '#2b3446', '#1d2534', 10);
};

const scoop = (
  c: CanvasRenderingContext2D,
  r: number,
  base: string,
  dark: string,
  deco: (cc: CanvasRenderingContext2D, k: number) => void
) => {
  const k = r / 104;
  const p = both(
    circ(0, -12 * k, r),
    ell(-66 * k, 34 * k, 52 * k, 44 * k),
    ell(66 * k, 34 * k, 52 * k, 44 * k),
    circ(-84 * k, 58 * k, 20 * k),
    circ(-32 * k, 72 * k, 22 * k),
    circ(32 * k, 72 * k, 22 * k),
    circ(84 * k, 58 * k, 20 * k)
  );
  strokep(c, p, OUT, 14);
  fillp(c, p, base);
  clipRun(c, p, () => {
    fillp(c, ell(-34 * k, -52 * k, 36 * k, 20 * k, -0.4), 'rgba(255,255,255,.55)');
    deco(c, k);
  });
  strokep(c, p);
};

const pandaEar = (c: CanvasRenderingContext2D) => {
  shapeS(c, circ(0, 0, 40), '#2b3446', '#1d2534', 7);
  dot(c, 4, 4, 19, '#55617a');
};

const pandaArm = (c: CanvasRenderingContext2D) => {
  shapeS(c, ell(0, 0, 54, 88, 0.35), '#2b3446', '#1d2534', 10);
};

const pandaLeg = (c: CanvasRenderingContext2D) => {
  shapeS(c, ell(0, 0, 60, 47), '#2b3446', '#1d2534', 9);
  fillp(c, ell(6, 4, 34, 26), '#55617a');
};

const frogBackLeg = (c: CanvasRenderingContext2D) => {
  const thigh = ell(0, 0, 86, 72);
  const foot = both(circ(-72, 58, 17), circ(-44, 66, 17), circ(-16, 60, 17), ell(-44, 48, 52, 24));
  const p = both(thigh, foot);
  strokep(c, p, OUT, 14);
  fillp(c, p, '#58b368');
  strokep(c, p);
};

const frogArm = (c: CanvasRenderingContext2D) => {
  limbs(c, [{ pts: [[6, -48], [0, 16]], w: 26 }], '#58b368');
  const toes = both(circ(-24, 36, 14), circ(0, 42, 14), circ(24, 36, 14));
  strokep(c, toes, OUT, 14);
  fillp(c, toes, '#58b368');
  strokep(c, toes);
};

const frogEye = (c: CanvasRenderingContext2D) => {
  shapeS(c, circ(0, 0, 54), '#58b368', '#3c8f4a', 9);
  shape(c, circ(0, -4, 36), '#ffffff', 5);
  dot(c, 4, 0, 17, OUT);
  dot(c, -2, -8, 6, '#fff');
  strokep(c, circ(0, 0, 54));
};

const raceWheel = (rad: number) => (c: CanvasRenderingContext2D) => {
  shapeS(c, circ(0, 0, rad), '#2b3446', '#1d2534', rad * 0.12);
  shape(c, circ(0, 0, rad * 0.55), '#ffd23f', 5);
  for (let i = 0; i < 5; i++) {
    c.save();
    c.rotate((i / 5) * TAU);
    line(c, [[0, 8], [0, rad * 0.5]], '#8a5a2b', 7);
    c.restore();
  }
  dot(c, 0, 0, rad * 0.14, '#e8453c');
};

const castleTower = (c: CanvasRenderingContext2D) => {
  shapeS(c, rr(-72, -160, 144, 330, 12), '#dfe4ee', '#b9c3d4', 11);
  const win = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(-22, 10);
    c2.lineTo(-22, -52);
    c2.arc(0, -52, 22, Math.PI, 0);
    c2.lineTo(22, 10);
    c2.closePath();
  };
  shape(c, win, '#5a6acf', 5);
  shape(c, rr(-84, 140, 168, 34, 10), '#cfd6e4', 5);
};

const castleRoof = (base: string, dark: string) => (c: CanvasRenderingContext2D) => {
  const p = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(-88, 58);
    c2.quadraticCurveTo(-40, -30, 0, -112);
    c2.quadraticCurveTo(40, -30, 88, 58);
    c2.quadraticCurveTo(0, 36, -88, 58);
    c2.closePath();
  };
  shapeS(c, p, base, dark, 10);
  shapeS(c, circ(0, -116, 12), '#ffd23f', '#e8a800', 4);
};

const castleFlag = (col: string) => (c: CanvasRenderingContext2D) => {
  limbs(c, [{ pts: [[0, 52], [0, -40]], w: 8 }], '#8a5a2b');
  shapeS(c, poly([[2, -40], [66, -22], [2, -4]]), col, col === '#ffd23f' ? '#e8a800' : '#d64a7a', 5);
};

const ladyLegs = (c: CanvasRenderingContext2D) => {
  limbs(
    c,
    [
      { pts: [[70, -30], [10, -6], [-34, 26]], w: 13 },
      { pts: [[74, -6], [16, 26], [-20, 64]], w: 13 },
      { pts: [[70, 18], [24, 58], [0, 96]], w: 13 },
    ],
    '#2b3446'
  );
};

const ladyShell = (c: CanvasRenderingContext2D) => {
  const p = (c2: CanvasRenderingContext2D) => {
    c2.moveTo(0, -122);
    c2.quadraticCurveTo(-186, -112, -184, 36);
    c2.quadraticCurveTo(-180, 76, -136, 82);
    c2.lineTo(0, 86);
    c2.closePath();
  };
  shapeS(c, p, '#e8453c', '#c43229', 12);
  clipRun(c, p, () => {
    [[-118, -42, 26], [-58, 22, 20], [-138, 34, 15], [-52, -74, 14], [-100, 64, 12]].forEach((a) =>
      dot(c, a[0], a[1], a[2], '#2b3446')
    );
  });
  strokep(c, p);
};

const ladyAntenna = (c: CanvasRenderingContext2D) => {
  limbs(c, [{ pts: smoothPts([[18, 44], [2, 4], [-20, -26]], 8), w: 10 }], '#2b3446');
  shapeS(c, circ(-26, -32, 13), '#2b3446', '#1d2534', 4);
};

export const classicosModels: ModelDef[] = [
  {
    id: 'foguete',
    category: 'classicos',
    name: 'Foguete',
    short: 'Foguete',
    title: 'Monte o Foguete',
    bg: bgSpace,
    fx: fxTwinkle,
    guide: '#1a2348',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3e9ff',
      ink: '#232a54',
      accent: '#ff5a3c',
      confetti: ['#ff5a3c', '#ffd23f', '#7fd3ff', '#b28dff', '#ffffff', '#5ee08a', '#ff7fa8', '#8d99ae', '#fff3c0'],
    },
    parts: [
      {
        name: 'Chama',
        x: 480,
        y: 705,
        z: 0,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 13) * 0.1, sx: 1 + Math.sin(tt * 9) * 0.05 }),
        draw: (c) => {
          const outer = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-52, -70);
            c2.quadraticCurveTo(-70, 20, 0, 115);
            c2.quadraticCurveTo(70, 20, 52, -70);
            c2.closePath();
          };
          shapeS(c, outer, '#ff8a3c', '#e86a1c', 8);
          fillp(
            c,
            (c2) => {
              c2.moveTo(-32, -64);
              c2.quadraticCurveTo(-40, 10, 0, 82);
              c2.quadraticCurveTo(40, 10, 32, -64);
              c2.closePath();
            },
            '#ffd23f'
          );
        },
      },
      { name: 'Asa esquerda', x: 390, y: 585, z: 1, draw: rocketFin },
      { name: 'Asa direita', x: 570, y: 585, z: 1, draw: (c) => { c.scale(-1, 1); rocketFin(c); } },
      {
        name: 'Corpo',
        x: 480,
        y: 460,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-58, 180], [58, 180], [76, 242], [-76, 242]]), '#8d99ae', '#6a7590', 8);
          const p = rr(-92, -195, 184, 390, 64);
          shapeS(c, p, '#f2f5fa', '#c9d2e2', 13);
          clipRun(c, p, () => {
            c.fillStyle = '#ff5a3c';
            c.fillRect(-100, 52, 200, 52);
          });
          strokep(c, p);
        },
      },
      {
        name: 'Janela',
        x: 480,
        y: 395,
        z: 3,
        draw: (c) => {
          shapeS(c, circ(0, 0, 66), '#8d99ae', '#6a7590', 8);
          shape(c, circ(0, 0, 48), '#7fd3ff', 6);
          star4(c, 18, 14, 9, '#fff');
        },
      },
      {
        name: 'Ponta',
        x: 480,
        y: 245,
        z: 3,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-92, 62);
            c2.quadraticCurveTo(-70, -60, 0, -112);
            c2.quadraticCurveTo(70, -60, 92, 62);
            c2.quadraticCurveTo(0, 38, -92, 62);
            c2.closePath();
          };
          shapeS(c, p, '#ff5a3c', '#d63a1c', 10);
        },
      },
      {
        name: 'Antena',
        x: 480,
        y: 118,
        z: 4,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.08 }),
        draw: (c) => {
          limbs(c, [{ pts: [[0, 58], [0, -18]], w: 10 }], '#8d99ae');
          c.save();
          c.shadowColor = '#ffd23f';
          c.shadowBlur = 14 * getCurK();
          shapeS(c, circ(0, -34, 17), '#ffd23f', '#e8a800', 5);
          c.restore();
        },
      },
    ],
  },
  {
    id: 'dinossauro',
    category: 'classicos',
    name: 'Dinossauro Pescoçudo',
    short: 'Dinossauro',
    title: 'Monte o Dinossauro',
    bg: bgPrehistoric,
    fx: fxEmbers,
    guide: '#3a2a14',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffe8d1',
      ink: '#5a2f14',
      accent: '#e8703a',
      confetti: ['#e8703a', '#58b368', '#ffd23f', '#ff8a5c', '#ffffff', '#8a5a4a', '#5ee08a', '#ffb347', '#ffe2ae'],
    },
    parts: [
      {
        name: 'Cauda',
        x: 655,
        y: 585,
        z: 0,
        idle: (tt) => ({ rot: Math.sin(tt * 1.8) * 0.05 }),
        draw: (c) => {
          shapeS(
            c,
            (c2) => {
              c2.moveTo(-70, -55);
              c2.quadraticCurveTo(90, -60, 175, -135);
              c2.quadraticCurveTo(120, 10, -70, 65);
              c2.closePath();
            },
            '#58b368',
            '#3c8f4a',
            10
          );
        },
      },
      { name: 'Perna traseira', x: 565, y: 705, z: 0, draw: dinoLeg },
      { name: 'Perna dianteira', x: 395, y: 705, z: 0, draw: dinoLeg },
      {
        name: 'Espinhas',
        x: 500,
        y: 438,
        z: 0,
        draw: (c) => {
          [[-105, 26, 44], [-15, -6, 54], [80, 16, 46]].forEach((a) => {
            shapeS(c, poly([[a[0] - a[2], a[1] + 30], [a[0] + a[2], a[1] + 30], [a[0], a[1] - a[2]]]), '#ffc83d', '#e0a41c', 7);
          });
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 580,
        z: 1,
        draw: (c) => {
          const p = ell(0, 0, 200, 148);
          shapeS(c, p, '#58b368', '#3c8f4a', 15);
          clipRun(c, p, () => { fillp(c, ell(10, 62, 140, 86), '#a8d9a0'); });
          strokep(c, p);
        },
      },
      {
        name: 'Pescoço',
        x: 330,
        y: 445,
        z: 1,
        draw: (c) => {
          limbs(c, [{ pts: smoothPts([[62, 150], [18, 55], [-12, -45], [-34, -135]], 10), w: 86 }], '#58b368');
        },
      },
      {
        name: 'Cabeça',
        x: 298,
        y: 282,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 5, rot: Math.sin(tt * 1.3) * 0.03 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 86, 72), '#58b368', '#3c8f4a', 11);
          eye(c, -30, -12, 13);
          eye(c, 30, -12, 13);
          c.beginPath();
          c.arc(0, 26, 26, 0.2 * Math.PI, 0.8 * Math.PI);
          c.lineWidth = 6;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
    ],
  },
  {
    id: 'polvo',
    category: 'classicos',
    name: 'Polvo Clássico',
    short: 'Polvo',
    title: 'Monte o Polvo',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#1a1040',
    guideLine: '#7fe0ff',
    theme: {
      paper: '#e6e0ff',
      ink: '#2e1a5a',
      accent: '#8a5cd6',
      confetti: ['#8a5cd6', '#ff8fb1', '#7fe0ff', '#ffd23f', '#ffffff', '#b98ce8', '#5ee08a', '#ff9f6b', '#c9a6f0'],
    },
    parts: [
      {
        name: 'Tentáculos de trás',
        x: 480,
        y: 600,
        z: -1,
        draw: (c) => {
          octoArm(c, [[-60, -40], [-170, 20], [-250, 110], [-210, 180], [-150, 160]], 46, '#7a4ab8');
          octoArm(c, [[60, -40], [170, 20], [250, 110], [210, 180], [150, 160]], 46, '#7a4ab8');
        },
      },
      { name: 'Tentáculos esquerdos', x: 375, y: 640, z: 0, draw: octoSideArms },
      { name: 'Tentáculos direitos', x: 585, y: 640, z: 0, draw: (c) => { c.scale(-1, 1); octoSideArms(c); } },
      {
        name: 'Cabeça',
        x: 480,
        y: 420,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 1.6) * 6 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 175, 158), '#a879e0', '#8457c4', 15);
        },
      },
      {
        name: 'Tentáculos da frente',
        x: 480,
        y: 650,
        z: 2,
        draw: (c) => {
          octoArm(c, [[-30, -80], [-70, 10], [-40, 110], [20, 150], [60, 120]], 50, '#b98ce8');
          octoArm(c, [[30, -80], [70, 10], [40, 110], [-20, 150], [-60, 120]], 50, '#b98ce8');
        },
      },
      {
        name: 'Olhos e boca',
        x: 480,
        y: 455,
        z: 3,
        draw: (c) => {
          shape(c, circ(-68, -25, 42), '#ffffff', 6);
          dot(c, -62, -21, 20, '#2e1a4a');
          shape(c, circ(68, -25, 42), '#ffffff', 6);
          dot(c, 62, -21, 20, '#2e1a4a');
          c.beginPath();
          c.arc(0, 44, 30, 0.15 * Math.PI, 0.85 * Math.PI);
          c.lineWidth = 7;
          c.strokeStyle = OUT;
          c.stroke();
        },
      },
    ],
  },
  {
    id: 'robo',
    category: 'classicos',
    name: 'Robô',
    short: 'Robô',
    title: 'Monte o Robô',
    bg: bgWorkshop,
    fx: fxLeds,
    guide: '#0f2e2a',
    guideLine: '#7ff3e0',
    theme: {
      paper: '#dff2ef',
      ink: '#123a36',
      accent: '#1fa896',
      confetti: ['#1fa896', '#ff8a3c', '#ffd23f', '#8d99ae', '#ffffff', '#5ee08a', '#4dabf7', '#7ff3e0', '#e8453c'],
    },
    parts: [
      {
        name: 'Chave de corda',
        x: 620,
        y: 470,
        z: -1,
        idle: (tt) => ({ rot: Math.sin(tt * 1.5) * 0.12 }),
        draw: (c) => {
          limbs(c, [{ pts: [[-50, 0], [18, 0]], w: 14 }], '#8d99ae');
          c.beginPath();
          c.arc(52, 0, 32, 0, TAU);
          c.lineWidth = 26;
          c.strokeStyle = OUT;
          c.stroke();
          c.lineWidth = 14;
          c.strokeStyle = '#b9c3d4';
          c.stroke();
        },
      },
      { name: 'Perna esquerda', x: 420, y: 700, z: 0, draw: robotLeg },
      { name: 'Perna direita', x: 540, y: 700, z: 0, draw: robotLeg },
      { name: 'Braço esquerdo', x: 300, y: 505, z: 0, idle: (tt) => ({ rot: Math.sin(tt * 2.2) * 0.09 }), draw: robotArm },
      { name: 'Braço direito', x: 660, y: 505, z: 0, idle: (tt) => ({ rot: -Math.sin(tt * 2.2) * 0.09 }), draw: (c) => { c.scale(-1, 1); robotArm(c); } },
      {
        name: 'Corpo',
        x: 480,
        y: 545,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-130, -115, 260, 235, 30), '#35b8a8', '#22907f', 13);
          shape(c, rr(-78, -68, 156, 116, 16), '#e8f4f2', 6);
          dot(c, -44, 26, 11, '#e8453c');
          dot(c, 0, 26, 11, '#ffc83d');
          dot(c, 44, 26, 11, '#5ee08a');
        },
      },
      {
        name: 'Cabeça',
        x: 480,
        y: 330,
        z: 2,
        draw: (c) => {
          shape(c, rr(-28, 78, 56, 34, 10), '#8d99ae', 5);
          shapeS(c, rr(-105, -88, 210, 176, 36), '#4cc9b8', '#2fa08f', 12);
          shape(c, rr(-76, -54, 152, 108, 20), '#1d2a3a', 6);
          dot(c, -34, -8, 15, '#7ff3e0');
          dot(c, 34, -8, 15, '#7ff3e0');
        },
      },
      {
        name: 'Antena',
        x: 480,
        y: 205,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 2.6) * 0.1 }),
        draw: (c) => {
          limbs(c, [{ pts: [[0, 52], [0, -16]], w: 11 }], '#8d99ae');
          shapeS(c, circ(0, -34, 20), '#ff5a3c', '#d63a1c', 5);
        },
      },
    ],
  },
  {
    id: 'pinguim',
    category: 'classicos',
    name: 'Pinguim',
    short: 'Pinguim',
    title: 'Monte o Pinguim',
    bg: bgIce,
    fx: fxSnow,
    guide: '#12203f',
    guideLine: '#ffffff',
    theme: {
      paper: '#e3f2ff',
      ink: '#12305a',
      accent: '#3aa8e0',
      confetti: ['#3aa8e0', '#5af0b4', '#ffd23f', '#ff9f3c', '#ffffff', '#b28dff', '#8fd3ff', '#e8453c', '#c9ddf2'],
    },
    parts: [
      { name: 'Pé esquerdo', x: 425, y: 762, z: 0, draw: pengFoot },
      { name: 'Pé direito', x: 535, y: 762, z: 0, draw: (c) => { c.scale(-1, 1); pengFoot(c); } },
      {
        name: 'Corpo',
        x: 480,
        y: 540,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 168, 215), '#2b3446', '#1d2534', 15);
        },
      },
      { name: 'Asa esquerda', x: 312, y: 545, z: 1, idle: (tt) => ({ rot: Math.sin(tt * 2.4) * 0.08 }), draw: pengWing },
      { name: 'Asa direita', x: 648, y: 545, z: 1, idle: (tt) => ({ rot: -Math.sin(tt * 2.4) * 0.08 }), draw: (c) => { c.scale(-1, 1); pengWing(c); } },
      {
        name: 'Barriga',
        x: 480,
        y: 592,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(0, 0, 118, 152), '#fbfdff', '#dce8f4', 12);
        },
      },
      {
        name: 'Rosto e bico',
        x: 480,
        y: 405,
        z: 3,
        draw: (c) => {
          const p = both(ell(-44, -12, 50, 46), ell(44, -12, 50, 46));
          strokep(c, p, OUT, 14);
          fillp(c, p, '#fbfdff');
          eye(c, -42, -18, 12);
          eye(c, 42, -18, 12);
          shapeS(c, poly([[-26, 18], [26, 18], [0, 58]]), '#ff9f3c', '#e07f1c', 6);
        },
      },
      {
        name: 'Gorro',
        x: 480,
        y: 302,
        z: 4,
        draw: (c) => {
          const dome = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-80, 14);
            c2.quadraticCurveTo(-70, -72, 0, -80);
            c2.quadraticCurveTo(70, -72, 80, 14);
            c2.closePath();
          };
          shapeS(c, dome, '#e8453c', '#c43229', 9);
          shape(c, rr(-88, 6, 176, 34, 16), '#ffd23f', 6);
          shapeS(c, circ(0, -88, 24), '#fbfdff', '#dce8f4', 6);
        },
      },
    ],
  },
  {
    id: 'sorvete',
    category: 'classicos',
    name: 'Sorvete',
    short: 'Sorvete',
    title: 'Monte o Sorvete',
    bg: bgStand,
    fx: fxSprinkles,
    guide: '#4a1f30',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffe9f2',
      ink: '#5a1f3a',
      accent: '#ff5a8a',
      confetti: ['#ff5a8a', '#7fe0c3', '#ffd23f', '#e8a24c', '#ffffff', '#b388ff', '#ff8fb1', '#6b4226', '#8fd3ff'],
    },
    parts: [
      {
        name: 'Casquinha',
        x: 480,
        y: 665,
        z: 1,
        draw: (c) => {
          shapeS(c, poly([[-112, -102], [112, -102], [0, 132]]), '#e8a24c', '#c47f2e', 11);
          shape(c, rr(-122, -116, 244, 28, 13), '#f2b96a', 6);
        },
      },
      { name: 'Bola de morango', x: 480, y: 505, z: 2, draw: (c) => scoop(c, 104, '#ff8fb1', '#e86d95', () => {}) },
      { name: 'Bola de menta', x: 480, y: 392, z: 2, draw: (c) => scoop(c, 92, '#7fe0c3', '#4cc9a4', () => {}) },
      { name: 'Bola de baunilha', x: 480, y: 292, z: 2, draw: (c) => scoop(c, 78, '#fdf3d9', '#e8d8b0', () => {}) },
      {
        name: 'Biscoito',
        x: 575,
        y: 318,
        z: 2,
        rot: 0.45,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.04 }),
        draw: (c) => {
          shapeS(c, rr(-17, -95, 34, 190, 15), '#f4d9a8', '#d9b478', 7);
        },
      },
      {
        name: 'Calda de chocolate',
        x: 480,
        y: 248,
        z: 3,
        draw: (c) => {
          const p = both(ell(0, -10, 82, 42), circ(-58, 22, 15), circ(0, 34, 16), circ(58, 18, 13));
          strokep(c, p, OUT, 14);
          fillp(c, p, '#6b4226');
        },
      },
      {
        name: 'Cereja',
        x: 480,
        y: 182,
        z: 4,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4 }),
        draw: (c) => {
          line(c, smoothPts([[0, -4], [10, -32], [30, -50]], 6), '#3f9a5a', 5);
          shapeS(c, circ(0, 22, 34), '#e8283c', '#b81c2d', 7);
        },
      },
    ],
  },
  {
    id: 'barquinho',
    category: 'classicos',
    name: 'Barquinho',
    short: 'Barquinho',
    title: 'Monte o Barquinho',
    bg: bgSunsetSea,
    fx: fxSunset,
    guide: '#3a1f3a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe4d6',
      ink: '#5a2440',
      accent: '#e85a7a',
      confetti: ['#e85a7a', '#ffd23f', '#35b8a8', '#ff9e7a', '#ffffff', '#9a5a9e', '#7fd3ff', '#ffb37e', '#fdf6ec'],
    },
    parts: [
      {
        name: 'Mastro',
        x: 480,
        y: 430,
        z: 1,
        draw: (c) => {
          limbs(c, [{ pts: [[0, -192], [0, 192]], w: 16 }], '#8a5a2b');
          shapeS(c, circ(0, -198, 12), '#ffd23f', '#e8a800', 4);
        },
      },
      {
        name: 'Vela grande',
        x: 556,
        y: 400,
        z: 2,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-72, -168);
            c2.quadraticCurveTo(118, -52, 108, 148);
            c2.lineTo(-72, 148);
            c2.closePath();
          };
          shapeS(c, p, '#fdf6ec', '#e0d4c0', 11);
        },
      },
      {
        name: 'Vela pequena',
        x: 410,
        y: 382,
        z: 2,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(62, -142);
            c2.quadraticCurveTo(-92, -24, -82, 128);
            c2.lineTo(62, 128);
            c2.closePath();
          };
          shapeS(c, p, '#fdf6ec', '#e0d4c0', 10);
        },
      },
      {
        name: 'Casco',
        x: 480,
        y: 660,
        z: 2,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-232, -42);
            c2.lineTo(232, -42);
            c2.quadraticCurveTo(214, 52, 148, 68);
            c2.lineTo(-148, 68);
            c2.quadraticCurveTo(-214, 52, -232, -42);
            c2.closePath();
          };
          shapeS(c, p, '#c98a4b', '#a86a34', 12);
          shape(c, rr(-242, -56, 484, 24, 11), '#8a5a2b', 6);
        },
      },
      {
        name: 'Bandeirinha',
        x: 480,
        y: 232,
        z: 3,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.1 }),
        draw: (c) => {
          limbs(c, [{ pts: [[0, 16], [0, -26]], w: 8 }], '#8a5a2b');
          shapeS(c, poly([[2, -26], [74, -8], [2, 10]]), '#ff5a3c', '#d63a1c', 5);
        },
      },
    ],
  },
  {
    id: 'panda',
    category: 'classicos',
    name: 'Panda',
    short: 'Panda',
    title: 'Monte o Panda',
    bg: bgBamboo,
    fx: fxLeaves,
    guide: '#1f3a24',
    guideLine: '#ffffff',
    theme: {
      paper: '#e8f6e3',
      ink: '#1f3a24',
      accent: '#3f9a4a',
      confetti: ['#3f9a4a', '#2b3446', '#ffd23f', '#8fd08a', '#ffffff', '#ff8fb1', '#5cb85c', '#b2e2a8', '#ff9f6b'],
    },
    parts: [
      { name: 'Orelha esquerda', x: 382, y: 272, z: 0, draw: pandaEar },
      { name: 'Orelha direita', x: 578, y: 272, z: 0, draw: (c) => { c.scale(-1, 1); pandaEar(c); } },
      {
        name: 'Corpo',
        x: 480,
        y: 580,
        z: 1,
        draw: (c) => {
          shapeS(c, ell(0, 0, 165, 150), '#fbfdff', '#dce8f4', 14);
        },
      },
      { name: 'Perna esquerda', x: 405, y: 705, z: 2, draw: pandaLeg },
      { name: 'Perna direita', x: 555, y: 705, z: 2, draw: (c) => { c.scale(-1, 1); pandaLeg(c); } },
      { name: 'Braço esquerdo', x: 335, y: 565, z: 2, idle: (tt) => ({ rot: Math.sin(tt * 1.8) * 0.05 }), draw: pandaArm },
      { name: 'Braço direito', x: 625, y: 565, z: 2, idle: (tt) => ({ rot: -Math.sin(tt * 1.8) * 0.05 }), draw: (c) => { c.scale(-1, 1); pandaArm(c); } },
      {
        name: 'Cabeça',
        x: 480,
        y: 360,
        z: 3,
        idle: (tt) => ({ dy: Math.sin(tt * 1.7) * 5 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 125, 110), '#fbfdff', '#dce8f4', 13);
          [-1, 1].forEach((s) => {
            shapeS(c, ell(s * 48, -6, 32, 42), '#2b3446', '#1d2534', 6);
            dot(c, s * 44, -12, 10, '#fff');
            dot(c, s * 46, -10, 5.5, OUT);
          });
          shapeS(c, poly([[-14, 26], [14, 26], [0, 42]]), '#2b3446', '#1d2534', 4);
        },
      },
      {
        name: 'Bambu',
        x: 652,
        y: 520,
        z: 4,
        rot: -0.18,
        idle: (tt) => ({ rot: Math.sin(tt * 2) * 0.05 }),
        draw: (c) => {
          shapeS(c, rr(-13, -115, 26, 230, 11), '#5cb85c', '#3f9a4a', 6);
        },
      },
    ],
  },
  {
    id: 'sapo',
    category: 'classicos',
    name: 'Sapo',
    short: 'Sapo',
    title: 'Monte o Sapo',
    bg: bgPond,
    fx: fxFireflies,
    guide: '#143a2a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f4e8',
      ink: '#1f4a3a',
      accent: '#2fa86a',
      confetti: ['#2fa86a', '#ffd23f', '#8fd0d9', '#ff9ec0', '#ffffff', '#58b368', '#b28dff', '#ffe2b0', '#5ee08a'],
    },
    parts: [
      { name: 'Perna esquerda', x: 330, y: 645, z: 0, draw: frogBackLeg },
      { name: 'Perna direita', x: 630, y: 645, z: 0, draw: (c) => { c.scale(-1, 1); frogBackLeg(c); } },
      {
        name: 'Corpo',
        x: 480,
        y: 585,
        z: 1,
        draw: (c) => {
          const p = ell(0, 0, 175, 148);
          shapeS(c, p, '#58b368', '#3c8f4a', 14);
          clipRun(c, p, () => { fillp(c, ell(0, 62, 122, 84), '#f4e9c8'); });
          strokep(c, p);
        },
      },
      { name: 'Braço esquerdo', x: 415, y: 705, z: 2, draw: frogArm },
      { name: 'Braço direito', x: 545, y: 705, z: 2, draw: (c) => { c.scale(-1, 1); frogArm(c); } },
      { name: 'Olho esquerdo', x: 408, y: 420, z: 2, draw: frogEye },
      { name: 'Olho direito', x: 552, y: 420, z: 2, draw: (c) => { c.scale(-1, 1); frogEye(c); } },
      {
        name: 'Coroa',
        x: 480,
        y: 392,
        z: 4,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 4, rot: Math.sin(tt * 1.4) * 0.04 }),
        draw: (c) => {
          shapeS(c, poly([[-62, 36], [62, 36], [62, -14], [32, 8], [0, -48], [-32, 8], [-62, -14]]), '#ffd23f', '#e8a800', 7);
        },
      },
    ],
  },
  {
    id: 'carrinho',
    category: 'classicos',
    name: 'Carrinho de Corrida',
    short: 'Carrinho',
    title: 'Monte o Carrinho',
    bg: bgTrack,
    fx: fxClouds,
    guide: '#2a1414',
    guideLine: '#ffffff',
    theme: {
      paper: '#ffe3d6',
      ink: '#3a1d14',
      accent: '#d6283a',
      confetti: ['#d6283a', '#ffd23f', '#4dabf7', '#3a3f52', '#ffffff', '#5ee08a', '#ff9f6b', '#b9c3d4', '#7fd3ff'],
    },
    parts: [
      {
        name: 'Asa traseira',
        x: 240,
        y: 488,
        z: 1,
        draw: (c) => {
          shape(c, rr(-14, 8, 28, 78, 9), '#3a3f52', 5);
          shapeS(c, rr(-78, -16, 156, 30, 12), '#e8453c', '#c43229', 6);
        },
      },
      {
        name: 'Cockpit',
        x: 440,
        y: 512,
        z: 1,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-74, 66);
            c2.quadraticCurveTo(-70, -58, 0, -62);
            c2.quadraticCurveTo(70, -58, 74, 66);
            c2.closePath();
          };
          shapeS(c, p, '#7fd3ff', '#4da8d6', 9);
        },
      },
      {
        name: 'Corpo',
        x: 480,
        y: 590,
        z: 2,
        draw: (c) => {
          const p = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-312, 58);
            c2.lineTo(-312, -2);
            c2.quadraticCurveTo(-302, -36, -238, -42);
            c2.lineTo(52, -54);
            c2.quadraticCurveTo(150, -54, 224, -22);
            c2.lineTo(306, 4);
            c2.quadraticCurveTo(322, 10, 322, 34);
            c2.lineTo(322, 58);
            c2.closePath();
          };
          shapeS(c, p, '#e8453c', '#c43229', 13);
        },
      },
      {
        name: 'Número',
        x: 560,
        y: 585,
        z: 3,
        draw: (c) => {
          shapeS(c, circ(0, 0, 40), '#fdf6ec', '#e0d4c0', 6);
          txt(c, '7', 0, 3, 52, OUT, { weight: 800 });
        },
      },
      { name: 'Roda traseira', x: 300, y: 655, z: 3, idle: (tt) => ({ rot: tt * 6 }), draw: raceWheel(70) },
      { name: 'Roda dianteira', x: 660, y: 655, z: 3, idle: (tt) => ({ rot: tt * 6 }), draw: raceWheel(70) },
    ],
  },
  {
    id: 'castelo',
    category: 'classicos',
    name: 'Castelo',
    short: 'Castelo',
    title: 'Monte o Castelo',
    bg: bgFairytale,
    fx: fxTwinkle,
    guide: '#2a2050',
    guideLine: '#ffd23f',
    theme: {
      paper: '#f6e8ff',
      ink: '#3a2a5a',
      accent: '#7a5ae8',
      confetti: ['#7a5ae8', '#ff7fa8', '#ffd23f', '#5a6acf', '#ffffff', '#8fd07a', '#ffb3c7', '#b28dff', '#fff3c0'],
    },
    parts: [
      { name: 'Torre esquerda', x: 290, y: 560, z: 0, draw: castleTower },
      { name: 'Torre direita', x: 670, y: 560, z: 0, draw: castleTower },
      {
        name: 'Muralha',
        x: 480,
        y: 640,
        z: 1,
        draw: (c) => {
          const teeth = [-170, -95, -21, 53, 128].map((x) => rr(x, -142, 42, 40, 6));
          const p = both(rr(-170, -110, 340, 230, 8), ...teeth);
          strokep(c, p, OUT, 14);
          fillp(c, p, '#cfd6e4');
        },
      },
      { name: 'Telhado esquerdo', x: 290, y: 352, z: 2, draw: castleRoof('#5a6acf', '#3f4fae') },
      { name: 'Telhado direito', x: 670, y: 352, z: 2, draw: castleRoof('#e85a8a', '#c43a6a') },
      {
        name: 'Porta',
        x: 480,
        y: 700,
        z: 2,
        draw: (c) => {
          shape(
            c,
            (c2) => {
              c2.moveTo(-64, 84);
              c2.lineTo(-64, -16);
              c2.arc(0, -16, 64, Math.PI, 0);
              c2.lineTo(64, 84);
              c2.closePath();
            },
            '#aab4c8',
            6
          );
          shapeS(
            c,
            (c2) => {
              c2.moveTo(-48, 80);
              c2.lineTo(-48, -14);
              c2.arc(0, -14, 48, Math.PI, 0);
              c2.lineTo(48, 80);
              c2.closePath();
            },
            '#8a5a2b',
            '#6b4423',
            8
          );
        },
      },
      { name: 'Bandeira esquerda', x: 290, y: 212, z: 3, idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.08 }), draw: castleFlag('#ffd23f') },
      { name: 'Bandeira direita', x: 670, y: 212, z: 3, idle: (tt) => ({ rot: -Math.sin(tt * 3) * 0.08 }), draw: castleFlag('#ff7fa8') },
    ],
  },
  {
    id: 'joaninha',
    category: 'classicos',
    name: 'Joaninha',
    short: 'Joaninha',
    art: 'a',
    title: 'Monte a Joaninha',
    bg: bgLeaf,
    fx: fxPetals,
    guide: '#2a3a1a',
    guideLine: '#ffffff',
    theme: {
      paper: '#eaf6dc',
      ink: '#2a3a1a',
      accent: '#d63a2f',
      confetti: ['#d63a2f', '#2b3446', '#5cb85c', '#ffd23f', '#ffffff', '#ff8fb1', '#8fd06a', '#ff9f6b', '#b2e28a'],
    },
    parts: [
      { name: 'Patas esquerdas', x: 350, y: 655, z: 0, draw: ladyLegs },
      { name: 'Patas direitas', x: 610, y: 655, z: 0, draw: (c) => { c.scale(-1, 1); ladyLegs(c); } },
      {
        name: 'Corpo',
        x: 480,
        y: 610,
        z: 0,
        draw: (c) => {
          shapeS(c, ell(0, 0, 168, 92), '#2b3446', '#1d2534', 10);
        },
      },
      { name: 'Casco esquerdo', x: 480, y: 560, z: 1, draw: ladyShell },
      { name: 'Casco direito', x: 480, y: 560, z: 1, draw: (c) => { c.scale(-1, 1); ladyShell(c); } },
      {
        name: 'Cabeça',
        x: 480,
        y: 452,
        z: 2,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 3 }),
        draw: (c) => {
          shapeS(c, ell(0, 0, 76, 58), '#2b3446', '#1d2534', 9);
          [-1, 1].forEach((s) => {
            dot(c, s * 30, -8, 14, '#fff');
            dot(c, s * 33, -6, 7, OUT);
          });
        },
      },
      { name: 'Antena esquerda', x: 442, y: 388, z: 3, idle: (tt) => ({ rot: Math.sin(tt * 2.6) * 0.08 }), draw: ladyAntenna },
      { name: 'Antena direita', x: 518, y: 388, z: 3, idle: (tt) => ({ rot: -Math.sin(tt * 2.6) * 0.08 }), draw: (c) => { c.scale(-1, 1); ladyAntenna(c); } },
    ],
  },
];
