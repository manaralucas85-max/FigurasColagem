export type CategoryId =
  | 'natal-datas'
  | 'fundo-do-mar'
  | 'animais'
  | 'dinossauros-fantasia'
  | 'veiculos'
  | 'comidas'
  | 'objetos-lugares'
  | 'educativo'
  | 'classicos';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
}

export interface ThemeDef {
  paper: string;
  ink: string;
  accent: string;
  confetti: string[];
}

export interface IdlePose {
  rot?: number;
  sx?: number;
  sy?: number;
  dy?: number;
}

export interface PartDef {
  name: string;
  x: number;
  y: number;
  rot?: number;
  z?: number;
  idle?: (tt: number) => IdlePose;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

export interface ModelDef {
  id: string;
  category: CategoryId;
  name: string;
  short: string;
  art?: 'o' | 'a' | 'os' | 'as';
  title: string;
  featured?: boolean;
  seasonNote?: string;
  bg: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  fx?: (ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => void;
  parts: PartDef[];
  guide?: string;
  guideLine?: string;
  theme: ThemeDef;
}

export interface PartTimeline {
  inT: number;
  cut0: number;
  cut1: number;
  lift0: number;
  fly0: number;
  drop0: number;
  end: number;
}

export interface BuiltPart {
  name: string;
  sprite: HTMLCanvasElement;
  ghost: HTMLCanvasElement;
  cw: number;
  ch: number;
  contour: [number, number][];
  perim: number;
  bb: { cx: number; cy: number; w: number; h: number };
  slot: { x: number; y: number; rot: number; z: number };
  idle: ((tt: number) => IdlePose) | null;
  sheet: { x: number; y: number; s: number; rot: number; cx: number; cy: number };
  sheetPts: [number, number][];
  ev: PartTimeline;
}

export interface ConfettiPiece {
  x: number;
  y0: number;
  vy: number;
  ph: number;
  fr: number;
  sp: number;
  c: number;
  w: number;
}

export interface BuiltModel extends Omit<ModelDef, 'parts'> {
  bgc: HTMLCanvasElement;
  page: HTMLCanvasElement;
  parts: BuiltPart[];
  finaleStart: number;
  total: number;
  conf: ConfettiPiece[];
}
