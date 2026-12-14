import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Tag } from 'lucide-react';
import { ALL_MODELS, CATEGORIES } from '../data';
import { CategoryId, ModelDef } from '../engine/types';
import { SequenceItem } from './SequencePanel';
import {
  SeoPlatform,
  TitleAngle,
  generateCategoryThemeSeo,
  generateSequenceSeo,
  generateSingleModelSeo,
} from '../utils/seoGenerator';

interface SeoPanelProps {
  mode: 'single' | 'sequence';
  activeCategory: 'all' | 'featured' | CategoryId;
  selectedModel: ModelDef;
  sequenceItems: SequenceItem[];
  speed: number;
}

type CopyField = 'title' | 'description' | 'hashtags' | 'tags' | 'all';
type SeoScope = 'active' | 'theme';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function SeoPanel({
  mode,
  activeCategory,
  selectedModel,
  sequenceItems,
  speed,
}: SeoPanelProps) {
  const [scope, setScope] = useState<SeoScope>('active');
  const [selectedTheme, setSelectedTheme] = useState<CategoryId>(selectedModel.category);
  const [platform, setPlatform] = useState<SeoPlatform>('shorts');
  const [angle, setAngle] = useState<TitleAngle>('curiosity');

  // Keep selectedTheme aligned when the user selects a specific category tab or model
  useEffect(() => {
    if (activeCategory !== 'all' && activeCategory !== 'featured') {
      setSelectedTheme(activeCategory);
    }
  }, [activeCategory]);

  useEffect(() => {
    if (scope === 'active' && mode === 'single') {
      setSelectedTheme(selectedModel.category);
    }
  }, [scope, mode, selectedModel.category]);

  const modelsInSelectedTheme = useMemo(
    () => ALL_MODELS.filter((m) => m.category === selectedTheme),
    [selectedTheme]
  );

  const generated = useMemo(() => {
    if (scope === 'theme') {
      return generateCategoryThemeSeo(selectedTheme, modelsInSelectedTheme, platform);
    }
    if (mode === 'sequence') {
      return generateSequenceSeo(sequenceItems, speed, platform, selectedTheme);
    }
    return generateSingleModelSeo(selectedModel, platform);
  }, [scope, selectedTheme, modelsInSelectedTheme, mode, sequenceItems, speed, platform, selectedModel]);

  const [title, setTitle] = useState(generated.titles[angle]);
  const [description, setDescription] = useState(generated.description);
  const [hashtags, setHashtags] = useState(generated.hashtags);
  const [tags, setTags] = useState(generated.tags);
  const [edited, setEdited] = useState(false);
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);

  // Sync generated copy whenever scope/theme/model/sequence/platform/angle changes
  useEffect(() => {
    setTitle(generated.titles[angle]);
    setDescription(generated.description);
    setHashtags(generated.hashtags);
    setTags(generated.tags);
    setEdited(false);
  }, [generated, angle]);

  const handleCopy = async (field: CopyField, value: string) => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((cur) => (cur === field ? null : cur));
    }, 1800);
  };

  const handleRestore = () => {
    setTitle(generated.titles[angle]);
    setDescription(generated.description);
    setHashtags(generated.hashtags);
    setTags(generated.tags);
    setEdited(false);
  };

  const fullBundle = [
    `TEMA:\n${generated.themeLabel}`,
    `TÍTULO:\n${title}`,
    `DESCRIÇÃO:\n${description}`,
    `HASHTAGS:\n${hashtags}`,
    `TAGS:\n${tags}`,
  ].join('\n\n');

  const platforms: { id: SeoPlatform; label: string }[] = [
    { id: 'shorts', label: 'YouTube Shorts' },
    { id: 'reels', label: 'TikTok / Reels' },
    { id: 'youtube', label: 'YouTube Vídeo' },
  ];

  const angles: { id: TitleAngle; label: string }[] = [
    { id: 'curiosity', label: 'Curiosidade' },
    { id: 'educational', label: 'Educativo' },
    { id: 'direct', label: 'Direto' },
  ];

  const titleMax = platform === 'youtube' || platform === 'shorts' ? 100 : 150;
  const tagsLen = tags.length;

  return (
    <section className="craft-card p-5" aria-labelledby="h-seo">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
        <div>
          <h2 id="h-seo" className="font-display font-extrabold text-2xl leading-tight">
            SEO pronto por tema
          </h2>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            Tema ativo: <strong className="text-[var(--ink)]">{generated.themeLabel}</strong>
            {' · '}
            {scope === 'theme'
              ? `Kit completo da categoria (${modelsInSelectedTheme.length} figuras)`
              : mode === 'sequence'
              ? `${sequenceItems.length} ${sequenceItems.length === 1 ? 'clipe' : 'clipes'} com capítulos`
              : selectedModel.name}
          </p>
        </div>

        {/* Platform selector */}
        <div
          className="inline-flex border-2 border-[var(--edge)] rounded-full overflow-hidden bg-[var(--soft)] self-start shrink-0"
          role="group"
          aria-label="Plataforma de publicação"
        >
          {platforms.map((p) => {
            const active = platform === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPlatform(p.id)}
                className="px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={
                  active
                    ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                    : { background: 'transparent', color: 'var(--ink)' }
                }
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scope toggle + per-theme selector */}
      <div className="flex flex-col gap-2.5 mb-4 pb-3.5 border-b border-[var(--grid)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
            Gerar SEO para:
          </span>
          <div
            className="inline-flex border-2 border-[var(--edge)] rounded-full overflow-hidden bg-[var(--soft)]"
            role="tablist"
            aria-label="Escopo do SEO"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'active'}
              onClick={() => setScope('active')}
              className="px-3 py-1 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={
                scope === 'active'
                  ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                  : { background: 'transparent', color: 'var(--ink)' }
              }
            >
              {mode === 'sequence' ? 'Sequência atual' : 'Figura atual'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'theme'}
              onClick={() => setScope('theme')}
              className="px-3 py-1 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={
                scope === 'theme'
                  ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                  : { background: 'transparent', color: 'var(--ink)' }
              }
            >
              Cada tema ({CATEGORIES.length})
            </button>
          </div>
        </div>

        {scope === 'theme' && (
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Temas para SEO">
            {CATEGORIES.map((cat) => {
              const active = selectedTheme === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTheme(cat.id)}
                  className="px-3 py-1 rounded-full border-2 border-[var(--edge)] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={
                    active
                      ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                      : { background: 'var(--soft)', color: 'var(--ink)' }
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Title angle tabs + Title input */}
      <div className="flex flex-col gap-3.5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="seo-title"
                className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
              >
                Título sugerido
              </label>
              <div className="inline-flex gap-1" role="group" aria-label="Estilo do título">
                {angles.map((a) => {
                  const active = angle === a.id;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAngle(a.id)}
                      className="px-2.5 py-0.5 rounded-full border border-[var(--edge)] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      style={
                        active
                          ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                          : { background: 'var(--soft)', color: 'var(--ink)' }
                      }
                    >
                      {a.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold tabular-nums text-[var(--muted)]">
                {title.length} / {titleMax}
              </span>
              <button
                type="button"
                onClick={() => void handleCopy('title', title)}
                className="px-2.5 py-1 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--soft)]"
              >
                {copiedField === 'title' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--ok)]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <input
            id="seo-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setEdited(true);
            }}
            className="w-full px-3.5 py-2 rounded-xl bg-[var(--soft)] border-2 border-[var(--edge)] text-sm font-bold text-[var(--ink)] focus-visible:outline-3 focus-visible:outline-[var(--accent)]"
          />
        </div>

        {/* Description */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="seo-desc"
              className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
            >
              Descrição pronta
            </label>
            <button
              type="button"
              onClick={() => void handleCopy('description', description)}
              className="px-2.5 py-1 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--soft)]"
            >
              {copiedField === 'description' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--ok)]" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          <textarea
            id="seo-desc"
            rows={scope === 'active' && mode === 'sequence' && sequenceItems.length > 0 ? 7 : 6}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setEdited(true);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--soft)] border-2 border-[var(--edge)] text-sm font-semibold text-[var(--ink)] leading-relaxed focus-visible:outline-3 focus-visible:outline-[var(--accent)]"
          />
        </div>

        {/* Hashtags + Tags */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="seo-hash"
                className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
              >
                Hashtags
              </label>
              <button
                type="button"
                onClick={() => void handleCopy('hashtags', hashtags)}
                className="px-2.5 py-1 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--soft)]"
              >
                {copiedField === 'hashtags' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--ok)]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>

            <textarea
              id="seo-hash"
              rows={2}
              value={hashtags}
              onChange={(e) => {
                setHashtags(e.target.value);
                setEdited(true);
              }}
              className="w-full px-3.5 py-2 rounded-xl bg-[var(--soft)] border-2 border-[var(--edge)] text-sm font-semibold text-[var(--ink)] focus-visible:outline-3 focus-visible:outline-[var(--accent)]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="seo-tags"
                className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
              >
                Tags (YouTube)
              </label>
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: tagsLen > 500 ? '#d92d20' : 'var(--muted)' }}
                >
                  {tagsLen} / 500
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy('tags', tags)}
                  className="px-2.5 py-1 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--soft)]"
                >
                  {copiedField === 'tags' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--ok)]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <textarea
              id="seo-tags"
              rows={2}
              value={tags}
              onChange={(e) => {
                setTags(e.target.value);
                setEdited(true);
              }}
              className="w-full px-3.5 py-2 rounded-xl bg-[var(--soft)] border-2 border-[var(--edge)] text-sm font-semibold text-[var(--ink)] focus-visible:outline-3 focus-visible:outline-[var(--accent)]"
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => void handleCopy('all', fullBundle)}
            className="craft-btn rounded-full px-5 py-2.5 font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {copiedField === 'all' ? (
              <>
                <Check className="w-4 h-4" />
                <span>Kit completo copiado!</span>
              </>
            ) : (
              <>
                <Tag className="w-4 h-4" />
                <span>Copiar kit SEO completo</span>
              </>
            )}
          </button>

          {edited && (
            <button
              type="button"
              onClick={handleRestore}
              className="craft-btn bg-[var(--panel)] text-[var(--ink)] rounded-full px-4 py-2 font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar sugestão do tema</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
