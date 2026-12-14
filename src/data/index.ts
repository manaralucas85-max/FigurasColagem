import { CategoryMeta, ModelDef } from '../engine/types';
import { natalDatasModels } from './models/natalDatas';
import { fundoDoMarModels } from './models/fundoDoMar';
import { animaisModels } from './models/animais';
import { dinossaurosFantasiaModels } from './models/dinossaurosFantasia';
import { veiculosModels } from './models/veiculos';
import { comidasModels } from './models/comidas';
import { objetosLugaresModels } from './models/objetosLugares';
import { educativoModels } from './models/educativo';
import { classicosModels } from './models/classicos';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'natal-datas', label: 'Natal e datas', description: 'Natal, Páscoa, Halloween, Festa Junina e Aniversário' },
  { id: 'fundo-do-mar', label: 'Fundo do mar', description: 'Criaturas marinhas, sereia e navio pirata' },
  { id: 'animais', label: 'Animais', description: 'Bichinhos da floresta, fazenda, savana e jardim' },
  { id: 'dinossauros-fantasia', label: 'Dinossauros e fantasia', description: 'Dinos, dragão, unicórnio, fada, princesa e herói' },
  { id: 'veiculos', label: 'Veículos', description: 'Aéreos, terrestres, trem de contagem e submarino' },
  { id: 'comidas', label: 'Comidas', description: 'Lanches em camadas, doces e frutas divertidas' },
  { id: 'objetos-lugares', label: 'Objetos e lugares', description: 'Casinha, material escolar, música e céu' },
  { id: 'educativo', label: 'Educativo', description: 'Formas geométricas, números 1–10 e vogais A–U' },
  { id: 'classicos', label: 'Clássicos', description: 'Os 12 modelos originais de estreia' },
];

export const ALL_MODELS: ModelDef[] = [
  ...natalDatasModels,
  ...fundoDoMarModels,
  ...animaisModels,
  ...dinossaurosFantasiaModels,
  ...veiculosModels,
  ...comidasModels,
  ...objetosLugaresModels,
  ...educativoModels,
  ...classicosModels,
];
