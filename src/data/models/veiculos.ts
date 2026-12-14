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
  txt,
} from '../../engine/draw';
import {
  bgSky,
  bgCityRoad,
  bgMeadow,
  bgDeepSea,
  bgTrack,
  fxClouds,
  fxBubbles,
} from '../../engine/backgrounds';

const simpleWheel = (rad: number, rim = '#ffd23f') => (c: CanvasRenderingContext2D) => {
  shapeS(c, circ(0, 0, rad), '#2b3446', '#161b26', 8);
  shape(c, circ(0, 0, rad * 0.56), rim, 5);
  dot(c, 0, 0, rad * 0.18, '#ffffff');
};

export const veiculosModels: ModelDef[] = [
  /* 1. Avião */
  {
    id: 'aviao',
    category: 'veiculos',
    name: 'Avião',
    short: 'Avião',
    art: 'o',
    title: 'Monte o Avião',
    bg: bgSky,
    fx: fxClouds,
    guide: '#16385c',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f3ff',
      ink: '#153a66',
      accent: '#2b8ae2',
      confetti: ['#2b8ae2', '#ff5a3c', '#ffd23f', '#ffffff', '#7fd3ff', '#5ee08a', '#ff8fb1', '#8d99ae', '#fff3c0'],
    },
    parts: [
      {
        name: 'Asa superior',
        x: 495,
        y: 425,
        z: 0,
        draw: (c) => {
          shapeS(c, poly([[-60, 45], [20, -95], [105, -95], [55, 45]]), '#e8453c', '#b8251e', 10);
        },
      },
      {
        name: 'Fuselagem e cauda',
        x: 475,
        y: 505,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2.5) * 6 }),
        draw: (c) => {
          shapeS(c, poly([[145, -18], [215, -108], [245, -108], [225, 18]]), '#e8453c', '#b8251e', 9);
          const body = ell(0, 0, 225, 76);
          shapeS(c, body, '#ffffff', '#dce4f0', 14);
          clipRun(c, body, () => {
            c.fillStyle = '#2b8ae2';
            c.fillRect(-230, 12, 460, 24);
          });
          strokep(c, body);
          // janela cabine
          shape(c, ell(-135, -18, 48, 28), '#7fd3ff', 6);
          [-45, 15, 75].forEach((x) => shape(c, circ(x, -12, 20), '#7fd3ff', 5));
        },
      },
      {
        name: 'Asa inferior',
        x: 475,
        y: 565,
        z: 2,
        draw: (c) => {
          shapeS(c, poly([[-75, -25], [75, -25], [125, 75], [-15, 75]]), '#ff5a3c', '#c9331a', 10);
        },
      },
      {
        name: 'Hélice',
        x: 245,
        y: 505,
        z: 3,
        idle: (tt) => ({ rot: tt * 14 }),
        draw: (c) => {
          shapeS(c, ell(0, -55, 16, 52), '#ffd23f', '#e0a400', 5);
          shapeS(c, ell(0, 55, 16, 52), '#ffd23f', '#e0a400', 5);
          shapeS(c, circ(0, 0, 24), '#e8453c', '#b8251e', 5);
        },
      },
    ],
  },

  /* 2. Helicóptero */
  {
    id: 'helicoptero',
    category: 'veiculos',
    name: 'Helicóptero',
    short: 'Helicóptero',
    art: 'o',
    title: 'Monte o Helicóptero',
    bg: bgSky,
    fx: fxClouds,
    guide: '#144428',
    guideLine: '#ffd23f',
    theme: {
      paper: '#e3f9ec',
      ink: '#144d2e',
      accent: '#28a866',
      confetti: ['#28a866', '#ffd23f', '#7fd3ff', '#ff5a3c', '#ffffff', '#5ee08a', '#8d99ae', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Esquis de pouso',
        x: 455,
        y: 665,
        z: 0,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-75, -45], [-75, 15]], w: 18 },
              { pts: [[65, -45], [65, 15]], w: 18 },
              { pts: [[-155, 18], [135, 18]], w: 20 },
            ],
            '#55617a'
          );
        },
      },
      {
        name: 'Cauda',
        x: 645,
        y: 515,
        z: 0,
        draw: (c) => {
          shapeS(c, poly([[-95, -18], [85, -10], [85, 14], [-95, 28]]), '#28a866', '#187d48', 8);
          shapeS(c, ell(95, 0, 16, 46), '#ffd23f', '#e0a400', 5);
        },
      },
      {
        name: 'Cabine',
        x: 445,
        y: 515,
        z: 1,
        draw: (c) => {
          const body = ell(0, 0, 148, 108);
          shapeS(c, body, '#34c478', '#1e9455', 14);
          clipRun(c, body, () => {
            shape(c, ell(-48, -18, 92, 68), '#8fe0ff', 6);
            c.fillStyle = '#ffd23f';
            c.fillRect(-160, 48, 320, 22);
          });
          strokep(c, body);
        },
      },
      {
        name: 'Hélice principal',
        x: 445,
        y: 375,
        z: 2,
        idle: (tt) => ({ sx: Math.cos(tt * 14) }),
        draw: (c) => {
          shape(c, rr(-16, -24, 32, 62, 8), '#55617a', 5);
          shapeS(c, rr(-215, -36, 430, 24, 12), '#ffd23f', '#e0a400', 7);
          shapeS(c, circ(0, -24, 20), '#e8453c', '#b8251e', 5);
        },
      },
    ],
  },

  /* 3. Trem (vagões em sequência = contagem!) */
  {
    id: 'trem',
    category: 'veiculos',
    name: 'Trem com vagões',
    short: 'Trem',
    art: 'o',
    title: 'Monte o Trem (1, 2, 3!)',
    featured: true,
    bg: bgMeadow,
    fx: fxClouds,
    guide: '#3a1a1a',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffece6',
      ink: '#541e18',
      accent: '#e8453c',
      confetti: ['#e8453c', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#ff8fb1', '#2b3446', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Trilhos',
        x: 480,
        y: 718,
        z: 0,
        draw: (c) => {
          for (let x = -380; x <= 380; x += 65) shape(c, rr(x - 14, -8, 28, 36, 6), '#8a5a2b', 4);
          shapeS(c, rr(-410, -14, 820, 22, 8), '#8d99ae', '#55617a', 6);
        },
      },
      {
        name: 'Locomotiva',
        x: 235,
        y: 570,
        z: 1,
        draw: (c) => {
          shapeS(c, poly([[-105, -135], [-65, -135], [-72, -75], [-98, -75]]), '#2b3446', '#161b26', 6);
          shapeS(c, rr(-115, -75, 165, 130, 18), '#e8453c', '#b8251e', 10);
          shapeS(c, rr(20, -130, 105, 185, 16), '#4dabf7', '#2b7fc4', 10);
          shape(c, rr(42, -108, 60, 55, 10), '#fff6d6', 5);
          c.save();
          c.translate(-65, 85);
          simpleWheel(38)(c);
          c.restore();
          c.save();
          c.translate(62, 85);
          simpleWheel(46)(c);
          c.restore();
        },
      },
      {
        name: 'Vagão 1',
        x: 490,
        y: 595,
        z: 2,
        draw: (c) => {
          shapeS(c, rr(-95, -80, 190, 135, 18), '#ffd23f', '#e0a400', 10);
          txt(c, '1', 0, -10, 82, '#2b3446');
          c.save();
          c.translate(-52, 80);
          simpleWheel(34)(c);
          c.restore();
          c.save();
          c.translate(52, 80);
          simpleWheel(34)(c);
          c.restore();
        },
      },
      {
        name: 'Vagão 2',
        x: 725,
        y: 595,
        z: 3,
        draw: (c) => {
          shapeS(c, rr(-95, -80, 190, 135, 18), '#58b368', '#368a44', 10);
          txt(c, '2', 0, -10, 82, '#ffffff');
          c.save();
          c.translate(-52, 80);
          simpleWheel(34)(c);
          c.restore();
          c.save();
          c.translate(52, 80);
          simpleWheel(34)(c);
          c.restore();
        },
      },
    ],
  },

  /* 4. Ônibus Escolar */
  {
    id: 'onibus-escolar',
    category: 'veiculos',
    name: 'Ônibus Escolar',
    short: 'Ônibus Escolar',
    art: 'o',
    title: 'Monte o Ônibus Escolar',
    bg: bgCityRoad,
    fx: fxClouds,
    guide: '#4a3608',
    guideLine: '#ffffff',
    theme: {
      paper: '#fff7db',
      ink: '#5c400a',
      accent: '#f0a600',
      confetti: ['#f0a600', '#ffd23f', '#2b3446', '#7fd3ff', '#ffffff', '#e8453c', '#5ee08a', '#ff9f43', '#fff3c0'],
    },
    parts: [
      {
        name: 'Carroceria',
        x: 480,
        y: 545,
        z: 0,
        draw: (c) => {
          const body = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-270, 95);
            c2.lineTo(-270, -75);
            c2.quadraticCurveTo(-270, -110, -230, -110);
            c2.lineTo(135, -110);
            c2.quadraticCurveTo(175, -110, 185, -35);
            c2.lineTo(255, -20);
            c2.quadraticCurveTo(275, -10, 275, 95);
            c2.closePath();
          };
          shapeS(c, body, '#ffc82c', '#e0a000', 14);
          line(c, [[-266, 26], [270, 26]], '#2b3446', 14);
        },
      },
      {
        name: 'Janelas',
        x: 465,
        y: 490,
        z: 1,
        draw: (c) => {
          [-195, -105, -15, 75].forEach((x) => {
            shapeS(c, rr(x, -38, 72, 68, 12), '#8fe0ff', '#5cbce0', 5);
          });
          shapeS(c, rr(158, -38, 62, 68, 12), '#8fe0ff', '#5cbce0', 5);
        },
      },
      {
        name: 'Rodas',
        x: 480,
        y: 660,
        z: 2,
        idle: (tt) => ({ rot: tt * 5 }),
        draw: (c) => {
          c.save();
          c.translate(-155, 0);
          simpleWheel(56)(c);
          c.restore();
          c.save();
          c.translate(155, 0);
          simpleWheel(56)(c);
          c.restore();
        },
      },
      {
        name: 'Placa PARE e luz',
        x: 525,
        y: 418,
        z: 3,
        draw: (c) => {
          shape(c, rr(-125, -12, 46, 24, 10), '#e8453c', 5);
          shape(c, circ(45, 130, 32), '#e8453c', 5);
          txt(c, 'PARE', 45, 132, 18, '#ffffff');
        },
      },
    ],
  },

  /* 5. Caminhão de Bombeiro */
  {
    id: 'caminhao-bombeiro',
    category: 'veiculos',
    name: 'Caminhão de Bombeiro',
    short: 'Caminhão de Bombeiro',
    art: 'o',
    title: 'Monte o Caminhão de Bombeiro',
    bg: bgCityRoad,
    fx: fxClouds,
    guide: '#4a1212',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffe7e4',
      ink: '#5e1414',
      accent: '#e83b3b',
      confetti: ['#e83b3b', '#ffd23f', '#ffffff', '#4dabf7', '#2b3446', '#ff8a3c', '#5ee08a', '#8d99ae', '#fff3c0'],
    },
    parts: [
      {
        name: 'Escada',
        x: 435,
        y: 410,
        z: 0,
        draw: (c) => {
          shapeS(c, rr(-165, -24, 310, 48, 12), '#e8edf4', '#c2ccd9', 7);
          for (let x = -135; x <= 115; x += 42) line(c, [[x, -22], [x, 22]], OUT, 6);
        },
      },
      {
        name: 'Carroceria',
        x: 480,
        y: 555,
        z: 1,
        draw: (c) => {
          shapeS(c, rr(-255, -75, 345, 165, 22), '#e83b3b', '#b82222', 13);
          shapeS(c, rr(75, -95, 180, 185, 26), '#ff5247', '#c92d24', 13);
          shapeS(c, rr(115, -70, 110, 74, 14), '#8fe0ff', '#5cbce0', 6);
          shape(c, rr(-225, -40, 265, 22, 6), '#ffffff', 4);
        },
      },
      {
        name: 'Rodas',
        x: 480,
        y: 660,
        z: 2,
        idle: (tt) => ({ rot: tt * 5 }),
        draw: (c) => {
          c.save();
          c.translate(-145, 0);
          simpleWheel(56, '#e8edf4')(c);
          c.restore();
          c.save();
          c.translate(155, 0);
          simpleWheel(56, '#e8edf4')(c);
          c.restore();
        },
      },
      {
        name: 'Sirene',
        x: 645,
        y: 438,
        z: 3,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 10) * 0.08 }),
        draw: (c) => {
          shapeS(c, rr(-26, -22, 52, 42, 16), '#4dabf7', '#2b7fc4', 5);
        },
      },
    ],
  },

  /* 6. Ambulância */
  {
    id: 'ambulancia',
    category: 'veiculos',
    name: 'Ambulância',
    short: 'Ambulância',
    art: 'a',
    title: 'Monte a Ambulância',
    bg: bgCityRoad,
    fx: fxClouds,
    guide: '#16385c',
    guideLine: '#e83b3b',
    theme: {
      paper: '#eef5ff',
      ink: '#1a385c',
      accent: '#e83b3b',
      confetti: ['#e83b3b', '#ffffff', '#4dabf7', '#ffd23f', '#5ee08a', '#2b3446', '#7fd3ff', '#ff8fb1', '#fff3c0'],
    },
    parts: [
      {
        name: 'Carroceria branca',
        x: 480,
        y: 550,
        z: 0,
        draw: (c) => {
          const van = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-250, 95);
            c2.lineTo(-250, -85);
            c2.quadraticCurveTo(-250, -115, -210, -115);
            c2.lineTo(135, -115);
            c2.quadraticCurveTo(175, -115, 200, -35);
            c2.lineTo(250, -10);
            c2.quadraticCurveTo(265, 5, 265, 95);
            c2.closePath();
          };
          shapeS(c, van, '#ffffff', '#dce4f0', 14);
          line(c, [[-245, 36], [260, 36]], '#e83b3b', 16);
          shapeS(c, rr(115, -82, 92, 68, 12), '#8fe0ff', '#5cbce0', 6);
        },
      },
      {
        name: 'Cruz vermelha',
        x: 385,
        y: 515,
        z: 1,
        draw: (c) => {
          const cross = both(rr(-20, -56, 40, 112, 8), rr(-56, -20, 112, 40, 8));
          strokep(c, cross, OUT, 14);
          fillp(c, cross, '#e83b3b');
        },
      },
      {
        name: 'Rodas',
        x: 480,
        y: 660,
        z: 2,
        idle: (tt) => ({ rot: tt * 5 }),
        draw: (c) => {
          c.save();
          c.translate(-140, 0);
          simpleWheel(54, '#7fd3ff')(c);
          c.restore();
          c.save();
          c.translate(145, 0);
          simpleWheel(54, '#7fd3ff')(c);
          c.restore();
        },
      },
      {
        name: 'Sirene',
        x: 575,
        y: 412,
        z: 3,
        idle: (tt) => ({ sy: 1 + Math.sin(tt * 10) * 0.08 }),
        draw: (c) => {
          shapeS(c, rr(-28, -20, 56, 40, 14), '#4dabf7', '#2b7fc4', 5);
        },
      },
    ],
  },

  /* 7. Trator */
  {
    id: 'trator',
    category: 'veiculos',
    name: 'Trator',
    short: 'Trator',
    art: 'o',
    title: 'Monte o Trator',
    bg: bgMeadow,
    fx: fxClouds,
    guide: '#16441e',
    guideLine: '#ffd23f',
    theme: {
      paper: '#eaf8e6',
      ink: '#1d4d24',
      accent: '#2fb84a',
      confetti: ['#2fb84a', '#ffd23f', '#2b3446', '#ff8a3c', '#ffffff', '#5ee08a', '#7fd3ff', '#a86a34', '#fff3c0'],
    },
    parts: [
      {
        name: 'Motor e cabine',
        x: 480,
        y: 525,
        z: 0,
        draw: (c) => {
          // escapamento
          shapeS(c, rr(130, -135, 26, 85, 10), '#55617a', '#353d4f', 6);
          // cabine
          shapeS(c, rr(-160, -125, 165, 145, 22), '#2fb84a', '#1d8a34', 12);
          shapeS(c, rr(-135, -100, 115, 82, 12), '#8fe0ff', '#5cbce0', 6);
          // capô
          shapeS(c, rr(0, -35, 195, 125, 24), '#3cd159', '#259e3c', 12);
        },
      },
      {
        name: 'Roda traseira grande',
        x: 375,
        y: 635,
        z: 1,
        idle: (tt) => ({ rot: tt * 3 }),
        draw: simpleWheel(94, '#ffd23f'),
      },
      {
        name: 'Roda dianteira',
        x: 615,
        y: 668,
        z: 2,
        idle: (tt) => ({ rot: tt * 5 }),
        draw: simpleWheel(56, '#ffd23f'),
      },
    ],
  },

  /* 8. Bicicleta */
  {
    id: 'bicicleta',
    category: 'veiculos',
    name: 'Bicicleta',
    short: 'Bicicleta',
    art: 'a',
    title: 'Monte a Bicicleta',
    bg: bgMeadow,
    fx: fxClouds,
    guide: '#16385c',
    guideLine: '#ff5a3c',
    theme: {
      paper: '#e3f5ff',
      ink: '#1a3f66',
      accent: '#ff5a3c',
      confetti: ['#ff5a3c', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#2b3446', '#ff8fb1', '#b388ff', '#fff3c0'],
    },
    parts: [
      {
        name: 'Roda traseira',
        x: 315,
        y: 625,
        z: 0,
        idle: (tt) => ({ rot: tt * 5 }),
        draw: (c) => {
          shape(c, circ(0, 0, 96), null, 18);
          shape(c, circ(0, 0, 82), null, 6);
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * TAU;
            line(c, [[0, 0], [Math.cos(a) * 80, Math.sin(a) * 80]], '#8d99ae', 5);
          }
          shapeS(c, circ(0, 0, 18), '#ffd23f', '#e0a400', 4);
        },
      },
      {
        name: 'Roda dianteira',
        x: 645,
        y: 625,
        z: 0,
        idle: (tt) => ({ rot: tt * 5 }),
        draw: (c) => {
          shape(c, circ(0, 0, 96), null, 18);
          shape(c, circ(0, 0, 82), null, 6);
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * TAU;
            line(c, [[0, 0], [Math.cos(a) * 80, Math.sin(a) * 80]], '#8d99ae', 5);
          }
          shapeS(c, circ(0, 0, 18), '#ffd23f', '#e0a400', 4);
        },
      },
      {
        name: 'Quadro e guidão',
        x: 480,
        y: 525,
        z: 1,
        draw: (c) => {
          limbs(
            c,
            [
              { pts: [[-165, 100], [-30, 100], [95, -25], [-95, -25], [-165, 100]], w: 18 },
              { pts: [[-110, -68], [-30, 100]], w: 18 },
              { pts: [[165, 100], [82, -78], [128, -88]], w: 18 },
            ],
            '#ff5a3c'
          );
          shapeS(c, circ(-30, 100, 26), '#ffd23f', '#e0a400', 5);
        },
      },
      {
        name: 'Banco e cestinha',
        x: 480,
        y: 445,
        z: 2,
        draw: (c) => {
          shapeS(c, ell(-115, 4, 42, 16), '#2b3446', '#161b26', 6);
          shapeS(c, rr(98, -22, 82, 62, 12), '#e3a568', '#b87c3e', 8);
        },
      },
    ],
  },

  /* 9. Submarino */
  {
    id: 'submarino',
    category: 'veiculos',
    name: 'Submarino',
    short: 'Submarino',
    art: 'o',
    title: 'Monte o Submarino',
    bg: bgDeepSea,
    fx: fxBubbles,
    guide: '#4a3208',
    guideLine: '#ffd23f',
    theme: {
      paper: '#fff7db',
      ink: '#543c08',
      accent: '#f0b400',
      confetti: ['#f0b400', '#ff5a3c', '#7fe0ff', '#ffffff', '#5ee08a', '#ffd23f', '#b388ff', '#4dabf7', '#fff3c0'],
    },
    parts: [
      {
        name: 'Torre e periscópio',
        x: 470,
        y: 355,
        z: 0,
        draw: (c) => {
          limbs(c, [{ pts: [[0, -10], [0, -85], [45, -85]], w: 22 }], '#8d99ae');
          shapeS(c, rr(-72, -25, 144, 90, 22), '#ffd23f', '#e0a400', 9);
        },
      },
      {
        name: 'Hélice',
        x: 685,
        y: 525,
        z: 0,
        idle: (tt) => ({ sy: Math.cos(tt * 10) }),
        draw: (c) => {
          shapeS(c, rr(-32, -16, 42, 32, 8), '#e8453c', '#b8251e', 5);
          shapeS(c, ell(18, -36, 16, 36), '#ff8a3c', '#d9621c', 5);
          shapeS(c, ell(18, 36, 16, 36), '#ff8a3c', '#d9621c', 5);
        },
      },
      {
        name: 'Casco amarelo',
        x: 465,
        y: 525,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 5 }),
        draw: (c) => {
          const hull = ell(0, 0, 205, 118);
          shapeS(c, hull, '#ffd23f', '#e0a400', 14);
          clipRun(c, hull, () => {
            c.fillStyle = '#ff5a3c';
            c.fillRect(-220, 48, 440, 26);
          });
          strokep(c, hull);
        },
      },
      {
        name: 'Escotilhas',
        x: 465,
        y: 515,
        z: 2,
        draw: (c) => {
          [-95, 0, 95].forEach((x) => {
            shapeS(c, circ(x, 0, 38), '#8d99ae', '#55617a', 6);
            shape(c, circ(x, 0, 24), '#8fe0ff', 5);
          });
        },
      },
    ],
  },

  /* 10. Balão de Ar Quente */
  {
    id: 'balao-ar-quente',
    category: 'veiculos',
    name: 'Balão de Ar Quente',
    short: 'Balão de Ar Quente',
    art: 'o',
    title: 'Monte o Balão de Ar Quente',
    bg: bgSky,
    fx: fxClouds,
    guide: '#5c1830',
    guideLine: '#ffd23f',
    theme: {
      paper: '#ffecf2',
      ink: '#5c1838',
      accent: '#ff5a7a',
      confetti: ['#ff5a7a', '#ffd23f', '#4dabf7', '#5ee08a', '#ffffff', '#b388ff', '#ff9f43', '#7fe0c3', '#fff3c0'],
    },
    parts: [
      {
        name: 'Cesta e cordas',
        x: 480,
        y: 660,
        z: 0,
        draw: (c) => {
          line(c, [[-52, -75], [-42, 0]], '#8a5a2b', 7);
          line(c, [[52, -75], [42, 0]], '#8a5a2b', 7);
          shapeS(c, rr(-55, -8, 110, 82, 16), '#c98a4b', '#9e652e', 9);
          line(c, [[-52, 22], [52, 22]], 'rgba(90,45,15,.4)', 5);
          line(c, [[-52, 48], [52, 48]], 'rgba(90,45,15,.4)', 5);
        },
      },
      {
        name: 'Balão colorido',
        x: 480,
        y: 385,
        z: 1,
        idle: (tt) => ({ dy: Math.sin(tt * 2) * 6 }),
        draw: (c) => {
          const balloon = (c2: CanvasRenderingContext2D) => {
            c2.moveTo(-62, 185);
            c2.bezierCurveTo(-210, 45, -185, -185, 0, -185);
            c2.bezierCurveTo(185, -185, 210, 45, 62, 185);
            c2.closePath();
          };
          shapeS(c, balloon, '#ff5a7a', '#d63356', 14);
          clipRun(c, balloon, () => {
            fillp(c, ell(0, 0, 110, 195), '#ffd23f');
            fillp(c, ell(0, 0, 48, 195), '#4dabf7');
          });
          strokep(c, balloon);
        },
      },
      {
        name: 'Bandeirola',
        x: 480,
        y: 185,
        z: 2,
        idle: (tt) => ({ rot: Math.sin(tt * 3) * 0.08 }),
        draw: (c) => {
          shapeS(c, starPoly(0, 0, 32, 15, 5), '#ffd23f', '#e0a400', 5);
        },
      },
    ],
  },
];
