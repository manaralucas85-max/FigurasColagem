import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Copy,
  Film,
  ListPlus,
  Play,
  Plus,
  Scissors,
  Trash2,
} from 'lucide-react';
import { ModelDef } from '../engine/types';
import { MAX_SEQUENCE_SECONDS } from '../engine/renderer';
import { ModelThumbnail } from './ModelThumbnail';

export interface SequenceItem {
  uid: string;
  model: ModelDef;
  simDuration: number;
}

interface SequencePanelProps {
  items: SequenceItem[];
  speed: number;
  activeClipIndex: number;
  buildingSequence: boolean;
  exporting: boolean;
  limitNotice: string;
  filteredCategoryLabel: string;
  filteredCount: number;
  currentModel: ModelDef;
  onJumpToClip: (index: number) => void;
  onMoveClip: (index: number, dir: -1 | 1) => void;
  onDuplicateClip: (index: number) => void;
  onRemoveClip: (index: number) => void;
  onClearSequence: () => void;
  onTrimToLimit: () => void;
  onFillFromFilter: () => void;
  onAddCurrentModel: () => void;
}

function fmtExact(s: number) {
  const sec = Math.max(0, Math.round(s));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

export function SequencePanel({
  items,
  speed,
  activeClipIndex,
  buildingSequence,
  exporting,
  limitNotice,
  filteredCategoryLabel,
  filteredCount,
  currentModel,
  onJumpToClip,
  onMoveClip,
  onDuplicateClip,
  onRemoveClip,
  onClearSequence,
  onTrimToLimit,
  onFillFromFilter,
  onAddCurrentModel,
}: SequencePanelProps) {
  const totalReal = items.reduce((acc, it) => acc + it.simDuration / speed, 0);
  const remaining = Math.max(0, MAX_SEQUENCE_SECONDS - totalReal);
  const isOverLimit = totalReal > MAX_SEQUENCE_SECONDS + 0.05;
  const pct = Math.min(100, Math.round((totalReal / MAX_SEQUENCE_SECONDS) * 100));

  return (
    <section className="craft-card p-5" aria-labelledby="h-seq">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
        <div>
          <h2 id="h-seq" className="font-display font-extrabold text-2xl leading-tight">
            Sequência de vídeos
          </h2>
          <p className="text-sm text-[var(--muted)] tabular-nums mt-0.5">
            {items.length} {items.length === 1 ? 'clipe' : 'clipes'} · {fmtExact(totalReal)} de{' '}
            {fmtExact(MAX_SEQUENCE_SECONDS)} máx.
            {!isOverLimit && items.length > 0 && ` · restam ${fmtExact(remaining)}`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={exporting || buildingSequence || filteredCount === 0 || isOverLimit}
            onClick={onFillFromFilter}
            className="craft-btn bg-[var(--soft)] text-[var(--ink)] rounded-full px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            title={`Preencher sequência com modelos de "${filteredCategoryLabel}" até 2:00`}
          >
            <ListPlus className="w-4 h-4" />
            <span>Preencher ({filteredCategoryLabel})</span>
          </button>

          {items.length > 0 && (
            <button
              type="button"
              disabled={exporting || buildingSequence}
              onClick={onClearSequence}
              className="craft-btn bg-[var(--panel)] text-[var(--ink)] rounded-full px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpar</span>
            </button>
          )}
        </div>
      </div>

      {/* 2-minute capacity bar */}
      <div className="mb-3">
        <div
          className="h-3.5 border-2 border-[var(--edge)] rounded-full bg-[var(--soft)] overflow-hidden"
          role="progressbar"
          aria-label="Tempo ocupado da sequência em relação ao máximo de 2 minutos"
          aria-valuenow={Math.round(totalReal)}
          aria-valuemin={0}
          aria-valuemax={MAX_SEQUENCE_SECONDS}
        >
          <div
            className="h-full transition-[width] duration-200 ease-out"
            style={{
              width: `${pct}%`,
              background: isOverLimit ? '#e83b3b' : 'var(--accent)',
            }}
          />
        </div>
      </div>

      {/* Over-limit warning or capacity notice */}
      {isOverLimit && (
        <div
          role="alert"
          className="mb-3 px-3.5 py-2.5 rounded-xl border-2 border-[#e83b3b] bg-[#e83b3b]/10 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-[#c92222] dark:text-[#ff8a80]"
        >
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              Passou de 2:00 ({fmtExact(totalReal)}). Aumente a velocidade ou remova clipes para exportar.
            </span>
          </span>
          <button
            type="button"
            disabled={exporting}
            onClick={onTrimToLimit}
            className="craft-btn bg-[var(--panel)] text-[var(--ink)] rounded-full px-3 py-1 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Ajustar para 2:00</span>
          </button>
        </div>
      )}

      {!isOverLimit && limitNotice && (
        <div
          role="status"
          aria-live="polite"
          className="mb-3 px-3.5 py-2 rounded-xl border-2 border-[var(--edge)] bg-[var(--soft)] flex items-center gap-2 text-xs font-bold text-[var(--ink)]"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 text-[#d97706]" />
          <span>{limitNotice}</span>
        </div>
      )}

      {/* Sequence items list */}
      {items.length === 0 ? (
        <div className="py-8 px-4 text-center border-2 border-dashed border-[var(--grid)] rounded-2xl">
          <Film className="w-8 h-8 mx-auto text-[var(--muted)] mb-2" strokeWidth={1.8} />
          <p className="font-display font-bold text-lg text-[var(--ink)]">
            Monte sua sequência de até 2 minutos
          </p>
          <p className="text-sm text-[var(--muted)] mt-1 max-w-md mx-auto">
            Clique em qualquer modelo na galeria abaixo para adicionar na ordem, ou use Preencher para montar vários em sequência.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              disabled={exporting || buildingSequence}
              onClick={onAddCurrentModel}
              className="craft-btn rounded-full px-4 py-2 text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <Plus className="w-4 h-4" />
              <span>Começar com {currentModel.short}</span>
            </button>
          </div>
        </div>
      ) : (
        <ol className="divide-y divide-[var(--grid)] max-h-[320px] overflow-y-auto pr-1">
          {items.map((item, idx) => {
            const clipDur = item.simDuration / speed;
            const isPlayingThis = idx === activeClipIndex;
            const canDuplicate = totalReal + clipDur <= MAX_SEQUENCE_SECONDS + 0.05;

            return (
              <li
                key={item.uid}
                className={`py-2.5 px-2 flex items-center justify-between gap-3 rounded-xl transition-colors ${
                  isPlayingThis ? 'bg-[var(--soft)]' : ''
                }`}
              >
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => onJumpToClip(idx)}
                  className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer group"
                  title={`Reproduzir a partir do clipe ${idx + 1}: ${item.model.name}`}
                >
                  <span
                    className="w-6 h-6 rounded-full grid place-items-center text-xs font-extrabold tabular-nums shrink-0 border-2 border-[var(--edge)]"
                    style={
                      isPlayingThis
                        ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                        : { background: 'var(--panel)', color: 'var(--ink)' }
                    }
                  >
                    {idx + 1}
                  </span>

                  <div className="w-9 shrink-0">
                    <ModelThumbnail model={item.model} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm text-[var(--ink)] truncate flex items-center gap-1.5">
                      <span className="truncate">{item.model.name}</span>
                      {isPlayingThis && (
                        <Play className="w-3.5 h-3.5 shrink-0 fill-current" aria-hidden="true" />
                      )}
                    </div>
                    <div className="text-xs font-semibold text-[var(--muted)] tabular-nums">
                      {item.model.parts.length} peças · {fmtExact(clipDur)}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={exporting || idx === 0}
                    onClick={() => onMoveClip(idx, -1)}
                    aria-label={`Mover ${item.model.name} para cima`}
                    title="Mover para cima"
                    className="w-8 h-8 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] grid place-items-center disabled:opacity-35 cursor-pointer hover:bg-[var(--soft)]"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={exporting || idx === items.length - 1}
                    onClick={() => onMoveClip(idx, 1)}
                    aria-label={`Mover ${item.model.name} para baixo`}
                    title="Mover para baixo"
                    className="w-8 h-8 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] grid place-items-center disabled:opacity-35 cursor-pointer hover:bg-[var(--soft)]"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={exporting || !canDuplicate}
                    onClick={() => onDuplicateClip(idx)}
                    aria-label={`Duplicar ${item.model.name}`}
                    title={canDuplicate ? 'Duplicar clipe' : 'Sem espaço livre até 2:00'}
                    className="w-8 h-8 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[var(--ink)] grid place-items-center disabled:opacity-35 cursor-pointer hover:bg-[var(--soft)]"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => onRemoveClip(idx)}
                    aria-label={`Remover ${item.model.name} da sequência`}
                    title="Remover da sequência"
                    className="w-8 h-8 rounded-full border-2 border-[var(--edge)] bg-[var(--panel)] text-[#d92d20] grid place-items-center disabled:opacity-35 cursor-pointer hover:bg-[#d92d20]/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
