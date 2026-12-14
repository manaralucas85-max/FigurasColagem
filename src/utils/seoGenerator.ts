import { CATEGORIES } from '../data';
import { CategoryId, ModelDef } from '../engine/types';
import { SequenceItem } from '../components/SequencePanel';

export type SeoPlatform = 'shorts' | 'reels' | 'youtube';
export type TitleAngle = 'curiosity' | 'educational' | 'direct';

export interface GeneratedSeoKit {
  themeId: CategoryId;
  themeLabel: string;
  titles: Record<TitleAngle, string>;
  description: string;
  hashtags: string;
  tags: string;
}

export interface ThemeSeoProfile {
  label: string;
  shortLabel: string;
  audienceHook: string;
  seriesPitch: string;
  educationalBenefit: string;
  baseHashtags: string[];
  baseTags: string[];
}

export const THEME_PROFILES: Record<CategoryId, ThemeSeoProfile> = {
  'natal-datas': {
    label: 'Natal e Datas Comemorativas',
    shortLabel: 'Natal e datas',
    audienceHook: 'Especial de datas comemorativas para encantar crianças e famílias!',
    seriesPitch:
      'Série temática com Natal, Páscoa, Halloween, Festa Junina e Aniversário em animações de recorte e colagem.',
    educationalBenefit:
      'Estimula a atenção visual, coordenação motora e reconhecimento de símbolos festivos do calendário.',
    baseHashtags: [
      '#NatalInfantil',
      '#DatasComemorativas',
      '#ArtesanatoInfantil',
      '#RecorteECole',
      '#EducacaoInfantil',
    ],
    baseTags: [
      'datas comemorativas infantil',
      'natal para criancas',
      'pascoa halloween festa junina infantil',
      'atividade de recorte e colagem',
      'desenho para montar',
      'arte em papel para criancas',
      'video educativo infantil',
    ],
  },
  'fundo-do-mar': {
    label: 'Fundo do Mar',
    shortLabel: 'Fundo do mar',
    audienceHook: 'Mergulhe no fundo do mar recortando e montando cada detalhe!',
    seriesPitch:
      'Coleção marinha com polvo confeiteiro, baleia, tubarão, sereia, tartaruga e navio pirata montados peça por peça.',
    educationalBenefit:
      'Ajuda as crianças a conhecerem os animais marinhos, formas orgânicas e a relação entre partes e todo.',
    baseHashtags: [
      '#FundoDoMar',
      '#AnimaisMarinhos',
      '#OceanoInfantil',
      '#RecorteEMonte',
      '#Infantil',
    ],
    baseTags: [
      'animais do fundo do mar',
      'fundo do mar infantil',
      'animais marinhos para criancas',
      'baleia tubarao polvo sereia desenho',
      'recorte e cole mar',
      'quebra cabeca fundo do mar',
    ],
  },
  animais: {
    label: 'Animais',
    shortLabel: 'Animais',
    audienceHook: 'Quem adivinha qual bichinho vai aparecer antes da última peça?',
    seriesPitch:
      'Coleção completa de bichinhos da floresta, savana, fazenda e jardim para adivinhar e montar.',
    educationalBenefit:
      'Desenvolve vocabulário, percepção das formas, simetria e curiosidade sobre o reino animal.',
    baseHashtags: [
      '#AnimaisInfantil',
      '#Bichinhos',
      '#ReinoAnimal',
      '#AprenderBrincando',
      '#RecorteECole',
    ],
    baseTags: [
      'animais para criancas',
      'bichinhos fofos desenho',
      'adivinhe o animal infantil',
      'leao elefante girafa capivara desenho',
      'atividade infantil animais',
      'montagem de animais em papel',
    ],
  },
  'dinossauros-fantasia': {
    label: 'Dinossauros e Fantasia',
    shortLabel: 'Dinossauros e fantasia',
    audienceHook: 'Aventura jurássica e mundo mágico peça por peça!',
    seriesPitch:
      'Personagens épicos com T-Rex, Triceratops, Estegossauro, Dragão, Unicórnio, Fada, Princesa e Super-Herói.',
    educationalBenefit:
      'Desperta a imaginação, o raciocínio espacial e o interesse por dinossauros e histórias fantásticas.',
    baseHashtags: [
      '#Dinossauros',
      '#MundoMagico',
      '#FantasiaInfantil',
      '#Unicornio',
      '#RecorteEMonte',
    ],
    baseTags: [
      'dinossauros para criancas',
      'tiranossauro rex triceratops desenho',
      'unicornio fada princesa super heroi',
      'fantasia infantil',
      'desenho de dinossauro montando',
      'atividade ludica infantil',
    ],
  },
  veiculos: {
    label: 'Veículos e Transportes',
    shortLabel: 'Veículos',
    audienceHook: 'Acelere a criatividade montando este veículo peça por peça!',
    seriesPitch:
      'Meios de transporte terrestres, aéreos e aquáticos: avião, helicóptero, trem de contagem, bombeiro e submarino.',
    educationalBenefit:
      'Ensina os meios de transporte, sequência lógica, contagem nos vagões e noção espacial de forma divertida.',
    baseHashtags: [
      '#VeiculosInfantil',
      '#MeiosDeTransporte',
      '#TremInfantil',
      '#RecorteEMonte',
      '#ParaCriancas',
    ],
    baseTags: [
      'veiculos para criancas',
      'meios de transporte infantil',
      'aviao caminhao de bombeiro trem desenho',
      'onibus escolar ambulancia trator',
      'montar veiculos em papel',
      'video infantil transportes',
    ],
  },
  comidas: {
    label: 'Comidinhas e Doces',
    shortLabel: 'Comidas',
    audienceHook: 'Montagem deliciosa em camadas para montar sem fazer bagunça!',
    seriesPitch:
      'Comidinhas coloridas como hambúrguer em camadas, pizza em fatias, cupcake, donut, brigadeiro e frutas.',
    educationalBenefit:
      'Trabalha ordenação por camadas, frações simples (fatias), cores, frutas e alimentos do dia a dia.',
    baseHashtags: [
      '#Comidinhas',
      '#FrutasEDoces',
      '#MontagemSatisfatoria',
      '#RecorteECole',
      '#FoodArtInfantil',
    ],
    baseTags: [
      'comidinhas desenho infantil',
      'hamburguer em camadas pizza cupcake',
      'frutas para criancas morango melancia',
      'video satisfatorio papel',
      'montagem em camadas',
      'atividades ludicas comidas',
    ],
  },
  'objetos-lugares': {
    label: 'Objetos e Lugares',
    shortLabel: 'Objetos e lugares',
    audienceHook: 'Objetos do dia a dia e elementos da natureza ganhando forma na tela!',
    seriesPitch:
      'Casinha completa, material escolar (mochila e lápis), instrumentos musicais, sol, lua e arco-íris.',
    educationalBenefit:
      'Amplia o repertório sobre moradia, volta às aulas, música e fenômenos da natureza.',
    baseHashtags: [
      '#ObjetosDoDiaADia',
      '#VoltaAsAulas',
      '#MusicaInfantil',
      '#EducacaoInfantil',
      '#RecorteEMonte',
    ],
    baseTags: [
      'objetos para criancas',
      'casinha desenho montar',
      'mochila escolar volta as aulas',
      'instrumentos musicais arco iris infantil',
      'desenho educativo recorte',
      'aprender brincando',
    ],
  },
  educativo: {
    label: 'Educativo (Formas, Números e Vogais)',
    shortLabel: 'Educativo',
    audienceHook: 'Aprendizado visual passo a passo com recorte e colagem animada!',
    seriesPitch:
      'Formas geométricas felizes, números montáveis de 1 a 10 com contagem e todas as vogais A, E, I, O, U.',
    educationalBenefit:
      'Reforça alfabetização, associação letra-imagem, contagem numérica, formas geométricas e coordenação motora.',
    baseHashtags: [
      '#EducacaoInfantil',
      '#Alfabetizacao',
      '#NumerosDe1a10',
      '#Vogais',
      '#FormasGeometricas',
    ],
    baseTags: [
      'video educativo infantil',
      'alfabetizacao infantil vogais a e i o u',
      'aprender numeros de 1 a 10',
      'formas geometricas para criancas',
      'pre escola atividades',
      'aprender brincando',
    ],
  },
  classicos: {
    label: 'Clássicos do Estúdio',
    shortLabel: 'Clássicos',
    audienceHook: 'Um clássico super colorido para recortar, montar e se divertir!',
    seriesPitch:
      'Os 12 modelos clássicos de estreia: foguete espacial, robô, dinossauro, pinguim, castelo, sorvete e mais.',
    educationalBenefit:
      'Combina atenção visual, sequência de montagem, criatividade e satisfação em cada encaixe.',
    baseHashtags: [
      '#RecorteEMonte',
      '#PapelariaCriativa',
      '#DesenhoInfantil',
      '#DIYInfantil',
      '#Satisfatorio',
    ],
    baseTags: [
      'recorte e monte',
      'recorte e cole infantil',
      'foguete robo castelo desenho',
      'animacao 2d papel',
      'atividade motora fina',
      'desenho montavel',
    ],
  },
};

function fmtChapterTime(s: number) {
  const sec = Math.max(0, Math.floor(s));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function toCamelTag(text: string): string {
  const cleaned = text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim();
  if (!cleaned) return '';
  return (
    '#' +
    cleaned
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('')
  );
}

function stripAccentsLower(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function getSpecificSeasonalAndModelExtras(def: ModelDef): {
  hashtags: string[];
  tags: string[];
  extraHook?: string;
} {
  const id = def.id;
  const hashtags: string[] = [];
  const tags: string[] = [];
  let extraHook: string | undefined;

  if (def.category === 'natal-datas') {
    if (['arvore-natal', 'papai-noel', 'rena', 'boneco-de-neve', 'presente', 'treno'].includes(id)) {
      hashtags.push('#NatalInfantil', '#Natal');
      tags.push('natal para criancas', 'atividades de natal', 'desenho de natal');
      extraHook = 'Clima de Natal mágico em cada peça!';
    } else if (id === 'coelhinho-pascoa') {
      hashtags.push('#PascoaInfantil', '#Pascoa');
      tags.push('pascoa para criancas', 'coelhinho da pascoa desenho');
      extraHook = 'Especial de Páscoa com ovo surpresa!';
    } else if (id === 'abobora-halloween') {
      hashtags.push('#HalloweenInfantil', '#Halloween');
      tags.push('halloween para criancas', 'abobora de halloween');
      extraHook = 'Halloween fofinho e divertido sem sustos!';
    } else if (id === 'fogueira-junina') {
      hashtags.push('#FestaJunina', '#SaoJoaoInfantil');
      tags.push('festa junina infantil', 'bandeirinhas sao joao');
      extraHook = 'Especial de Festa Junina cheio de bandeirinhas!';
    } else if (id === 'bolo-aniversario') {
      hashtags.push('#AniversarioInfantil', '#BoloDeAniversario');
      tags.push('bolo de aniversario desenho', 'parabens infantil');
      extraHook = 'Parabéns! Monte o bolo com velinhas acesas!';
    }
  } else if (def.category === 'fundo-do-mar') {
    if (id === 'polvo-confeiteiro') {
      hashtags.push('#PolvoConfeiteiro', '#Cupcake');
      tags.push('polvo confeiteiro', 'polvo chef cupcake');
      extraHook = 'O polvo confeiteiro mais fofo preparando seu cupcake!';
    } else if (id === 'sereia' || id === 'navio-pirata') {
      hashtags.push('#AventuraMarinha');
      tags.push('sereia infantil', 'navio pirata desenho');
    }
  } else if (def.category === 'animais') {
    if (id === 'capivara') {
      hashtags.push('#Capivara', '#CapivaraFofa');
      tags.push('capivara desenho', 'capivara infantil');
      extraHook = 'A queridinha capivara montada peça por peça!';
    } else if (id === 'borboleta') {
      hashtags.push('#Simetria', '#Borboleta');
      tags.push('borboleta simetrica', 'pintura e recorte borboleta');
    } else if (id === 'leao') {
      extraHook = 'Será que você reconhece antes da juba entrar no lugar?';
    }
  } else if (def.category === 'dinossauros-fantasia') {
    if (id === 'unicornio') {
      hashtags.push('#UnicornioInfantil');
      tags.push('unicornio desenho infantil', 'montar unicornio');
      extraHook = 'Com o chifre mágico por último para completar o unicórnio!';
    }
  } else if (def.category === 'comidas') {
    if (id === 'hamburguer') {
      hashtags.push('#HamburguerEmCamadas');
      tags.push('montar hamburguer infantil', 'hamburguer em camadas');
      extraHook = 'Pão, carne, queijo, alface e tomate em camadas perfeitas!';
    }
  } else if (id.startsWith('numero-')) {
    const num = id.replace('numero-', '');
    hashtags.push(`#Numero${num}`, '#NumerosDe1a10', '#MatematicaInfantil');
    tags.push(`numero ${num} infantil`, 'contagem de 1 a 10', `aprender o numero ${num}`);
    extraHook = `Aprenda e conte até ${num} montando peças divertidas!`;
  } else if (id.startsWith('vogal-')) {
    const letra = id.replace('vogal-', '').toUpperCase();
    hashtags.push(`#Vogal${letra}`, '#Vogais', '#AlfabetoInfantil');
    tags.push(`vogal ${letra.toLowerCase()}`, 'as vogais a e i o u', 'aprender a ler');
    extraHook = `Descubra a vogal ${letra} com palavra e ilustração!`;
  } else if (['circulo-feliz', 'quadrado', 'triangulo', 'estrela', 'coracao'].includes(id)) {
    hashtags.push('#FormasGeometricas');
    tags.push('formas geometricas infantil', `forma ${stripAccentsLower(def.short)}`);
  } else if (id === 'mochila-escolar' || id === 'lapis-gigante') {
    hashtags.push('#MaterialEscolar', '#VoltaAsAulas');
    tags.push('volta as aulas infantil', 'material escolar desenho');
  } else if (id === 'trem') {
    hashtags.push('#ContagemInfantil', '#TremInfantil');
    tags.push('trem com vagoes', 'contar com o trem');
  }

  return { hashtags, tags, extraHook };
}

function buildCommaTagsWithinLimit(rawTags: string[], maxChars = 490): string {
  const seen = new Set<string>();
  const kept: string[] = [];
  let totalLen = 0;

  for (const raw of rawTags) {
    const clean = raw.trim().toLowerCase();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    const addition = kept.length === 0 ? clean.length : clean.length + 2;
    if (totalLen + addition > maxChars) break;
    kept.push(clean);
    totalLen += addition;
  }
  return kept.join(', ');
}

function buildHashtagString(rawHashtags: string[], maxCount = 8): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const h of rawHashtags) {
    const norm = h.startsWith('#') ? h : `#${h}`;
    const key = norm.toLowerCase();
    if (norm.length < 2 || seen.has(key)) continue;
    seen.add(key);
    out.push(norm);
    if (out.length >= maxCount) break;
  }
  return out.join(' ');
}

export function generateCategoryThemeSeo(
  categoryId: CategoryId,
  modelsInTheme: ModelDef[],
  platform: SeoPlatform
): GeneratedSeoKit {
  const profile = THEME_PROFILES[categoryId];
  const catMeta = CATEGORIES.find((c) => c.id === categoryId);
  const sampleNames = modelsInTheme
    .slice(0, 5)
    .map((m) => m.short)
    .join(', ');
  const count = modelsInTheme.length;

  const titles: Record<TitleAngle, string> =
    platform === 'shorts'
      ? {
          curiosity: `Qual é o seu favorito de ${profile.shortLabel}? Série com ${count} montagens! #Shorts`,
          educational: `${profile.label}: ${count} Atividades de Recorte e Monte #Shorts`,
          direct: `Especial ${profile.shortLabel} — Recorte e Cole Animado (${count} figuras) #Shorts`,
        }
      : platform === 'reels'
      ? {
          curiosity: `Você consegue montar todos? Série ${profile.shortLabel} (${count} figuras) ✨`,
          educational: `${profile.label} para crianças: aprenda recortando e montando ✂️`,
          direct: `Coleção ${profile.shortLabel} · Recorte e Monte passo a passo`,
        }
      : {
          curiosity: `Qual Desses ${count} Desenhos de ${profile.shortLabel} Ficou Mais Legal?`,
          educational: `${profile.label} para Crianças: Série Educativa de Recorte e Montagem (${count} Vídeos)`,
          direct: `Playlist & Série ${profile.label} – ${sampleNames} e Mais!`,
        };

  const ctaLine =
    platform === 'shorts'
      ? '👍 Curta, comente qual figura desse tema você quer ver primeiro e inscreva-se!'
      : platform === 'reels'
      ? '💬 Salve essa coleção e comente qual figura do tema você mais gostou!'
      : '🔔 Inscreva-se e acompanhe todos os episódios da série temática de Recorte e Monte!';

  const descriptionLines = [
    `${profile.audienceHook}`,
    '',
    `🎨 Tema da série: ${profile.label} (${count} figuras disponíveis)`,
    `✨ Destaques do tema: ${sampleNames}${count > 5 ? ` e mais ${count - 5} figuras` : ''}.`,
    `📚 Sobre esta coleção: ${profile.seriesPitch}`,
    `💡 Benefício educativo: ${profile.educationalBenefit}`,
    '',
    ctaLine,
  ];

  const platformHashtags =
    platform === 'shorts'
      ? ['#Shorts', '#YouTubeShorts']
      : platform === 'reels'
      ? ['#Reels', '#TikTokBrasil', '#ParaCriancas']
      : ['#VideoInfantil', '#SerieEducativa'];

  const modelHashtags = modelsInTheme.slice(0, 4).map((m) => toCamelTag(m.short));
  const hashtags = buildHashtagString(
    [...platformHashtags, ...profile.baseHashtags, ...modelHashtags],
    platform === 'reels' ? 10 : 7
  );

  const modelTags = modelsInTheme.map((m) => stripAccentsLower(m.short));
  const tags = buildCommaTagsWithinLimit([
    stripAccentsLower(profile.label),
    `${stripAccentsLower(profile.shortLabel)} infantil`,
    `recorte e monte ${stripAccentsLower(profile.shortLabel)}`,
    catMeta ? stripAccentsLower(catMeta.description) : '',
    ...profile.baseTags,
    ...modelTags,
  ]);

  return {
    themeId: categoryId,
    themeLabel: profile.label,
    titles,
    description: descriptionLines.join('\n'),
    hashtags,
    tags,
  };
}

export function generateSingleModelSeo(
  def: ModelDef,
  platform: SeoPlatform
): GeneratedSeoKit {
  const profile = THEME_PROFILES[def.category];
  const extras = getSpecificSeasonalAndModelExtras(def);
  const art = def.art || 'o';
  const partsList = def.parts.map((p) => p.name).join(' → ');

  const titles: Record<TitleAngle, string> =
    platform === 'shorts'
      ? {
          curiosity: `Qual figura vai formar? Montando ${art} ${def.short} peça por peça! #Shorts`,
          educational: `Recorte e Monte: ${def.name} (${def.parts.length} peças) · ${profile.shortLabel} #Shorts`,
          direct: `Monte ${art} ${def.name} | Recorte e Cole Animado #Shorts`,
        }
      : platform === 'reels'
      ? {
          curiosity: `Você adivinha antes do final? Montando ${art} ${def.name} ✨`,
          educational: `Atividade lúdica: ${def.name} em ${def.parts.length} peças (${profile.shortLabel})`,
          direct: `Recorte e monte ${art} ${def.name} passo a passo! ✂️`,
        }
      : {
          curiosity: `Qual desenho é esse? Recorte e Monte ${art} ${def.name} passo a passo!`,
          educational: `${def.name} para Crianças: Aprenda Recortando e Montando (${profile.label})`,
          direct: `Como Montar ${art} ${def.name} – Atividade de Recorte e Colagem (${def.parts.length} peças)`,
        };

  const hookLine = extras.extraHook || profile.audienceHook;
  const ctaLine =
    platform === 'shorts'
      ? '👍 Curta se você acertou qual era a figura e inscreva-se para novos vídeos de recorte e montagem!'
      : platform === 'reels'
      ? '💬 Comenta aqui qual peça foi a sua favorita e salva esse vídeo para ver depois!'
      : '🔔 Inscreva-se no canal e ative o sininho para acompanhar todas as atividades temáticas!';

  const descriptionLines = [
    `${hookLine}`,
    '',
    `✂️ Figura de hoje: ${def.name} (${profile.label})`,
    `🧩 Ordem de montagem (${def.parts.length} peças): ${partsList}.`,
    '',
    `💡 ${profile.educationalBenefit}`,
    '',
    ctaLine,
  ];

  const platformHashtags =
    platform === 'shorts'
      ? ['#Shorts', '#YouTubeShorts']
      : platform === 'reels'
      ? ['#Reels', '#TikTokBrasil', '#ParaCriancas']
      : ['#VideoInfantil', '#RecorteEMonte'];

  const modelHashtag = toCamelTag(def.short);
  const hashtags = buildHashtagString(
    [
      ...platformHashtags,
      modelHashtag,
      ...extras.hashtags,
      ...profile.baseHashtags,
    ],
    platform === 'reels' ? 9 : 6
  );

  const modelBase = stripAccentsLower(def.name);
  const shortBase = stripAccentsLower(def.short);
  const tags = buildCommaTagsWithinLimit([
    modelBase,
    `${shortBase} desenho`,
    `montar ${shortBase}`,
    `recorte e cole ${shortBase}`,
    'recorte e monte',
    platform === 'shorts' ? 'youtube shorts infantil' : 'video educativo',
    ...extras.tags,
    ...profile.baseTags,
    ...def.parts.slice(0, 3).map((p) => `${shortBase} ${stripAccentsLower(p.name)}`),
  ]);

  return {
    themeId: def.category,
    themeLabel: profile.label,
    titles,
    description: descriptionLines.join('\n'),
    hashtags,
    tags,
  };
}

export function generateSequenceSeo(
  items: SequenceItem[],
  speed: number,
  platform: SeoPlatform,
  fallbackCategory: CategoryId = 'natal-datas'
): GeneratedSeoKit {
  if (items.length === 0) {
    const profile = THEME_PROFILES[fallbackCategory];
    return {
      themeId: fallbackCategory,
      themeLabel: profile.label,
      titles: {
        curiosity: `Compilado ${profile.shortLabel}: Adivinhe Todas as Figuras!`,
        educational: `Sequência Educativa de ${profile.label} para Crianças`,
        direct: `Recorte e Monte: Sequência Completa de ${profile.shortLabel}`,
      },
      description:
        'Adicione clipes à sua sequência para gerar automaticamente os capítulos com minutagem, descrição temática, hashtags e tags prontas para copiar.',
      hashtags: buildHashtagString(['#RecorteEMonte', ...profile.baseHashtags], 6),
      tags: buildCommaTagsWithinLimit(profile.baseTags),
    };
  }

  // Detect dominant theme across the sequence
  const catCounts = new Map<CategoryId, number>();
  items.forEach((it) => {
    catCounts.set(it.model.category, (catCounts.get(it.model.category) || 0) + 1);
  });
  let dominantCat = items[0].model.category;
  let bestCount = -1;
  catCounts.forEach((cnt, cat) => {
    if (cnt > bestCount) {
      bestCount = cnt;
      dominantCat = cat;
    }
  });

  const isSingleTheme = catCounts.size === 1;
  const profile = THEME_PROFILES[dominantCat];
  const themeLabel = isSingleTheme ? profile.label : `Mix (${profile.shortLabel} e mais)`;

  // Build exact chapters list
  let cursor = 0;
  const chapters = items.map((it, idx) => {
    const stamp = fmtChapterTime(cursor);
    cursor += it.simDuration / speed;
    return `${stamp} — ${idx + 1}. ${it.model.name}`;
  });
  const totalFormatted = fmtChapterTime(cursor);

  const previewNames = items
    .slice(0, 3)
    .map((it) => it.model.short)
    .join(', ');
  const restSuffix = items.length > 3 ? ` e +${items.length - 3}` : '';

  const themeShortTitle = isSingleTheme ? profile.shortLabel : 'Super Compilado';

  const titles: Record<TitleAngle, string> =
    platform === 'shorts'
      ? {
          curiosity: `${items.length} Montagens Incríveis (${themeShortTitle}) · Qual é a sua favorita? #Shorts`,
          educational: `Compilado ${themeShortTitle}: ${previewNames}${restSuffix} (${totalFormatted}) #Shorts`,
          direct: `Recorte e Monte ${themeShortTitle} — ${items.length} Figuras Seguidas #Shorts`,
        }
      : platform === 'reels'
      ? {
          curiosity: `${items.length} montagens de ${themeShortTitle.toLowerCase()} em sequência! Qual ficou mais legal? ✨`,
          educational: `Sequência educativa (${totalFormatted}): ${previewNames}${restSuffix} ✂️`,
          direct: `Compilado Recorte e Monte: ${items.length} figuras temáticas passo a passo`,
        }
      : {
          curiosity: `Qual Dessas ${items.length} Montagens Ficou Mais Legal? Especial ${themeShortTitle} (${totalFormatted})`,
          educational: `${themeShortTitle} para Crianças: ${items.length} Atividades de Recorte e Montagem`,
          direct: `Compilado Recorte e Monte – ${previewNames}${restSuffix} (${items.length} Vídeos)`,
        };

  const ctaLine =
    platform === 'reels'
      ? '💬 Qual das montagens você mais gostou? Comenta o número aqui embaixo!'
      : '👍 Curta o vídeo, comente sua montagem favorita e inscreva-se para mais sequências temáticas!';

  const descriptionLines = [
    `${profile.audienceHook} Preparamos uma sequência especial com ${items.length} montagens completas (${totalFormatted}).`,
    '',
    '⏱️ Capítulos do vídeo:',
    ...chapters,
    '',
    `💡 ${profile.educationalBenefit}`,
    '',
    ctaLine,
  ];

  // Aggregate unique model hashtags and tags
  const modelHashtags: string[] = [];
  const modelTags: string[] = [];
  items.forEach((it) => {
    modelHashtags.push(toCamelTag(it.model.short));
    const extras = getSpecificSeasonalAndModelExtras(it.model);
    modelHashtags.push(...extras.hashtags);
    modelTags.push(stripAccentsLower(it.model.short), ...extras.tags);
  });

  const platformHashtags =
    platform === 'shorts'
      ? ['#Shorts', '#CompiladoInfantil']
      : platform === 'reels'
      ? ['#Reels', '#TikTokBrasil', '#ParaCriancas']
      : ['#CompiladoInfantil', '#VideoEducativo'];

  const hashtags = buildHashtagString(
    [...platformHashtags, ...profile.baseHashtags, ...modelHashtags],
    platform === 'reels' ? 10 : 7
  );

  const tags = buildCommaTagsWithinLimit([
    `compilado ${stripAccentsLower(themeShortTitle)}`,
    'recorte e monte compilado',
    'sequencia de desenhos infantil',
    ...profile.baseTags,
    ...modelTags,
  ]);

  return {
    themeId: dominantCat,
    themeLabel,
    titles,
    description: descriptionLines.join('\n'),
    hashtags,
    tags,
  };
}
