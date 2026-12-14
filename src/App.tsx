import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Scissors,
  Play,
  Pause,
  RotateCcw,
  Download,
  Search,
  Sun,
  Moon,
  X,
  Star,
  Plus,
  Film,
  SkipBack,
  SkipForward,
  Check,
} from 'lucide-react';
import { ALL_MODELS, CATEGORIES } from './data';
import { BuiltModel, CategoryId, ModelDef } from './engine/types';
import { W, H, clamp } from './engine/draw';
import {
  MAX_SEQUENCE_SECONDS,
  SequenceSlice,
  buildModel,
  computeSequenceTimeline,
  exportModelVideo,
  exportSequenceVideo,
  getActiveSequenceIndex,
  releaseBuiltModel,
  renderFrame,
  renderSequenceFrame,
} from './engine/renderer';
import { ModelThumbnail } from './components/ModelThumbnail';
import { SequenceItem, SequencePanel } from './components/SequencePanel';
import { SeoPanel } from './components/SeoPanel';

const PK = 0.6;
const MAX_CACHE = 32;

type StudioMode = 'single' | 'sequence';

function fmtTime(s: number) {
  const sec = Math.max(0, Math.round(s));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function getLuminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
}

let uidCounter = 0;
function nextUid() {
  uidCounter += 1;
  return `seq-${Date.now()}-${uidCounter}`;
}

export default function App() {
  const [mode, setMode] = useState<StudioMode>('single');
  const [selectedId, setSelectedId] = useState<string>('arvore-natal');
  const [activeCategory, setActiveCategory] = useState<'all' | 'featured' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('recorte-theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Playback & settings state
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [guides, setGuides] = useState(true);
  const [loop, setLoop] = useState(true);
  const [building, setBuilding] = useState(true);
  const [scrubVal, setScrubVal] = useState(0);
  const [timeLabel, setTimeLabel] = useState('0:00 / 0:00');

  // Sequence state
  const [sequenceItems, setSequenceItems] = useState<SequenceItem[]>([]);
  const [activeClipIndex, setActiveClipIndex] = useState<number>(-1);
  const [buildingSequence, setBuildingSequence] = useState(false);
  const [limitNotice, setLimitNotice] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Export state
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState('');
  const [exportOk, setExportOk] = useState(false);
  const [exportedVideo, setExportedVideo] = useState<{
    url: string;
    blob: Blob;
    ext: 'mp4' | 'webm';
    filename: string;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cacheRef = useRef<Map<string, BuiltModel>>(new Map());
  const activeBuiltRef = useRef<BuiltModel | null>(null);
  const sequenceSlicesRef = useRef<{ slices: SequenceSlice[]; totalReal: number }>({
    slices: [],
    totalReal: 0,
  });
  const sequenceIdsRef = useRef<Set<string>>(new Set());
  const selectedIdRef = useRef<string>(selectedId);
  const fontsLoadedRef = useRef(false);
  const noticeTimerRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const cancelExportRef = useRef(false);

  const playStateRef = useRef({
    mode: 'single' as StudioMode,
    t: 0,
    hold: 0,
    last: 0,
    playing: true,
    speed: 1,
    guides: true,
    loop: true,
    exporting: false,
    dragging: false,
    dirty: true,
    lastClipIndex: -1,
  });

  const selectedDef = useMemo(
    () => ALL_MODELS.find((m) => m.id === selectedId) ?? ALL_MODELS[0],
    [selectedId]
  );

  // Keep refs synced for cache eviction & rAF loop
  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    sequenceIdsRef.current = new Set(sequenceItems.map((it) => it.model.id));
  }, [sequenceItems]);

  const showNotice = useCallback((msg: string) => {
    setLimitNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setLimitNotice('');
    }, 5500);
  }, []);

  const ensureFontsLoaded = useCallback(async () => {
    if (fontsLoadedRef.current) return;
    try {
      await Promise.race([
        document.fonts.load('800 80px "Baloo 2"'),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
    } catch {
      // ignore font load timeout
    }
    fontsLoadedRef.current = true;
  }, []);

  const ensureBuiltModel = useCallback((def: ModelDef): BuiltModel => {
    const existing = cacheRef.current.get(def.id);
    if (existing) {
      cacheRef.current.delete(def.id);
      cacheRef.current.set(def.id, existing);
      return existing;
    }

    const built = buildModel(def);
    if (cacheRef.current.size >= MAX_CACHE) {
      for (const [key, val] of cacheRef.current.entries()) {
        if (cacheRef.current.size < MAX_CACHE) break;
        if (key !== selectedIdRef.current && !sequenceIdsRef.current.has(key)) {
          releaseBuiltModel(val);
          cacheRef.current.delete(key);
        }
      }
    }
    cacheRef.current.set(def.id, built);
    return built;
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('recorte-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  // Sync accent color variables with active model (or active sequence clip)
  const activeAccentModel = useMemo(() => {
    if (mode === 'sequence' && sequenceItems.length > 0) {
      const idx =
        activeClipIndex >= 0 && activeClipIndex < sequenceItems.length ? activeClipIndex : 0;
      return sequenceItems[idx].model;
    }
    return selectedDef;
  }, [mode, sequenceItems, activeClipIndex, selectedDef]);

  useEffect(() => {
    const root = document.documentElement.style;
    const accent = activeAccentModel.theme.accent;
    root.setProperty('--accent', accent);
    root.setProperty('--accent-ink', getLuminance(accent) > 0.34 ? '#1b2236' : '#ffffff');
  }, [activeAccentModel]);

  // Sync dynamic page SEO metadata per active theme/category
  useEffect(() => {
    const catMeta =
      activeCategory !== 'all' && activeCategory !== 'featured'
        ? CATEGORIES.find((c) => c.id === activeCategory)
        : CATEGORIES.find((c) => c.id === selectedDef.category);

    const pageTitle =
      activeCategory !== 'all' && activeCategory !== 'featured' && catMeta
        ? `${catMeta.label} – Recorte e Monte (Vídeos 9:16)`
        : `${selectedDef.name} – Recorte e Monte (Vídeos 9:16)`;

    const pageDesc = catMeta
      ? `Recorte e Monte ${catMeta.label}: ${catMeta.description}. Animações verticais 9:16 com exportação em MP4 e sequências de até 2 minutos.`
      : 'Estúdio de animação vertical 9:16 para recortar peças, montar personagens e objetos temáticos e exportar vídeos MP4 para Shorts.';

    document.title = pageTitle;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', pageDesc);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDesc);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', pageDesc);
  }, [activeCategory, selectedDef]);

  // Sync reactive settings to ref for rAF loop
  useEffect(() => {
    playStateRef.current.mode = mode;
    playStateRef.current.t = 0;
    playStateRef.current.hold = 0;
    playStateRef.current.dirty = true;
    playStateRef.current.lastClipIndex = mode === 'sequence' && sequenceItems.length > 0 ? 0 : -1;
    setScrubVal(0);
    setActiveClipIndex(mode === 'sequence' && sequenceItems.length > 0 ? 0 : -1);
    if (mode === 'sequence' && sequenceItems.length > 0) {
      setPlaying(true);
    }
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    playStateRef.current.playing = playing;
  }, [playing]);

  useEffect(() => {
    playStateRef.current.speed = speed;
    playStateRef.current.dirty = true;
  }, [speed]);

  useEffect(() => {
    playStateRef.current.guides = guides;
    playStateRef.current.dirty = true;
  }, [guides]);

  useEffect(() => {
    playStateRef.current.loop = loop;
  }, [loop]);

  useEffect(() => {
    playStateRef.current.exporting = exporting;
  }, [exporting]);

  const clearExported = useCallback(() => {
    setExportedVideo((prev) => {
      if (prev?.url) {
        try {
          URL.revokeObjectURL(prev.url);
        } catch {
          // ignore
        }
      }
      return null;
    });
    setExportStatus('');
    setExportOk(false);
  }, []);

  // Build selected model lazily with LRU cache (for single mode)
  useEffect(() => {
    let cancelled = false;
    setBuilding(true);
    if (mode === 'single') clearExported();

    const load = async () => {
      await ensureFontsLoaded();
      await new Promise((r) => setTimeout(r, 16));
      if (cancelled) return;

      const built = ensureBuiltModel(selectedDef);
      if (cancelled) return;

      activeBuiltRef.current = built;
      if (playStateRef.current.mode === 'single') {
        playStateRef.current.t = 0;
        playStateRef.current.hold = 0;
        playStateRef.current.dirty = true;
        setScrubVal(0);
        setPlaying(true);
      }
      setBuilding(false);
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [selectedDef, ensureFontsLoaded, ensureBuiltModel, clearExported, mode]);

  // Keep sequence timeline synced whenever sequenceItems or speed changes
  const sequenceTotalReal = useMemo(
    () => sequenceItems.reduce((acc, it) => acc + it.simDuration / speed, 0),
    [sequenceItems, speed]
  );
  const isSequenceOverLimit = sequenceTotalReal > MAX_SEQUENCE_SECONDS + 0.05;

  useEffect(() => {
    const builtModels = sequenceItems.map((it) => ensureBuiltModel(it.model));
    const timeline = computeSequenceTimeline(builtModels, speed);
    sequenceSlicesRef.current = timeline;

    if (playStateRef.current.mode === 'sequence') {
      if (timeline.totalReal <= 0) {
        playStateRef.current.t = 0;
        playStateRef.current.lastClipIndex = -1;
        setActiveClipIndex(-1);
        setScrubVal(0);
        setTimeLabel('0:00 / 0:00');
      } else {
        if (playStateRef.current.t > timeline.totalReal) {
          playStateRef.current.t = 0;
        }
        playStateRef.current.dirty = true;
      }
    }
  }, [sequenceItems, speed, ensureBuiltModel]);

  // Unified Animation Loop (Single & Sequence modes)
  useEffect(() => {
    let rafId = 0;
    playStateRef.current.last = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const st = playStateRef.current;
      const cv = canvasRef.current;
      if (!cv) return;
      const ctx = cv.getContext('2d');
      if (!ctx) return;

      const dt = Math.min(0.1, (now - st.last) / 1000);
      st.last = now;

      if (st.mode === 'single') {
        const m = activeBuiltRef.current;
        if (!m) return;

        if (st.playing && !st.exporting) {
          st.t += dt * st.speed;
          st.dirty = true;
          if (st.t >= m.total) {
            st.t = m.total;
            if (st.loop) {
              st.hold += dt;
              if (st.hold > 1.2) {
                st.t = 0;
                st.hold = 0;
              }
            } else {
              setPlaying(false);
            }
          }
        }

        if (st.dirty && !st.exporting) {
          st.dirty = false;
          renderFrame(ctx, m, st.t, PK, { guides: st.guides });
          if (!st.dragging) {
            setScrubVal(Math.round((st.t / m.total) * 1000));
          }
          setTimeLabel(`${fmtTime(st.t / st.speed)} / ${fmtTime(m.total / st.speed)}`);
        }
      } else {
        const { slices, totalReal } = sequenceSlicesRef.current;
        if (slices.length === 0 || totalReal <= 0) {
          if (st.dirty && !st.exporting) {
            st.dirty = false;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, cv.width, cv.height);
          }
          return;
        }

        if (st.playing && !st.exporting) {
          st.t += dt;
          st.dirty = true;
          if (st.t >= totalReal) {
            st.t = totalReal;
            if (st.loop) {
              st.hold += dt;
              if (st.hold > 1.2) {
                st.t = 0;
                st.hold = 0;
              }
            } else {
              setPlaying(false);
            }
          }
        }

        if (st.dirty && !st.exporting) {
          st.dirty = false;
          renderSequenceFrame(ctx, slices, totalReal, st.t, st.speed, PK, { guides: st.guides });
          if (!st.dragging) {
            setScrubVal(Math.round((st.t / totalReal) * 1000));
          }
          setTimeLabel(`${fmtTime(st.t)} / ${fmtTime(totalReal)}`);
          const idx = getActiveSequenceIndex(slices, st.t);
          if (idx !== st.lastClipIndex) {
            st.lastClipIndex = idx;
            setActiveClipIndex(idx);
          }
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Spacebar shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (e.code === 'Space' && !['INPUT', 'BUTTON', 'VIDEO', 'TEXTAREA'].includes(tag)) {
        e.preventDefault();
        const st = playStateRef.current;
        if (st.mode === 'single') {
          const m = activeBuiltRef.current;
          if (m && st.t >= m.total - 0.01) {
            st.t = 0;
            st.hold = 0;
          }
        } else {
          const { totalReal } = sequenceSlicesRef.current;
          if (totalReal > 0 && st.t >= totalReal - 0.01) {
            st.t = 0;
            st.hold = 0;
          }
        }
        setPlaying((p) => !p);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const categoryCounts = useMemo(() => {
    const map = new Map<CategoryId, number>();
    CATEGORIES.forEach((c) => map.set(c.id, 0));
    ALL_MODELS.forEach((m) => map.set(m.category, (map.get(m.category) || 0) + 1));
    return map;
  }, []);

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_MODELS.filter((m) => {
      if (activeCategory === 'featured' && !m.featured) return false;
      if (activeCategory !== 'all' && activeCategory !== 'featured' && m.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.short.toLowerCase().includes(q) ||
        m.parts.some((p) => p.name.toLowerCase().includes(q)) ||
        (m.seasonNote && m.seasonNote.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const sequenceCountByModelId = useMemo(() => {
    const map = new Map<string, number>();
    sequenceItems.forEach((it) => {
      map.set(it.model.id, (map.get(it.model.id) || 0) + 1);
    });
    return map;
  }, [sequenceItems]);

  const activeCategoryLabel = useMemo(() => {
    if (activeCategory === 'all') return 'Todos';
    if (activeCategory === 'featured') return 'Destaques';
    return CATEGORIES.find((c) => c.id === activeCategory)?.label || 'Filtro';
  }, [activeCategory]);

  // Sequence manipulation handlers
  const handleAddToSequence = useCallback(
    async (def: ModelDef, showPulse = false) => {
      if (exporting || buildingSequence) return;
      setBuildingSequence(true);
      await ensureFontsLoaded();
      await new Promise((r) => setTimeout(r, 8));
      const built = ensureBuiltModel(def);
      const clipReal = built.total / speed;

      if (sequenceTotalReal + clipReal > MAX_SEQUENCE_SECONDS + 0.05) {
        showNotice(
          `"${def.name}" (+${fmtTime(clipReal)}) ultrapassa o limite de 2:00. Remova um clipe ou aumente a velocidade.`
        );
        setBuildingSequence(false);
        return;
      }

      setLimitNotice('');
      clearExported();
      const wasEmpty = sequenceItems.length === 0;
      setSequenceItems((prev) => [
        ...prev,
        { uid: nextUid(), model: def, simDuration: built.total },
      ]);
      if (wasEmpty && playStateRef.current.mode === 'sequence') {
        playStateRef.current.t = 0;
        playStateRef.current.hold = 0;
        setPlaying(true);
      }

      if (showPulse) {
        setAddedFeedback(true);
        if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = window.setTimeout(() => setAddedFeedback(false), 1200);
      }
      setBuildingSequence(false);
    },
    [
      exporting,
      buildingSequence,
      ensureFontsLoaded,
      ensureBuiltModel,
      speed,
      sequenceTotalReal,
      sequenceItems.length,
      showNotice,
      clearExported,
    ]
  );

  const handleFillFromFilter = useCallback(async () => {
    if (exporting || buildingSequence || filteredModels.length === 0) return;
    setBuildingSequence(true);
    await ensureFontsLoaded();

    const existingIds = new Set(sequenceItems.map((it) => it.model.id));
    const candidates = filteredModels.filter((m) => !existingIds.has(m.id));
    const pool = candidates.length > 0 ? candidates : filteredModels;

    let runningTotal = sequenceItems.reduce((acc, it) => acc + it.simDuration / speed, 0);
    const additions: SequenceItem[] = [];

    for (const def of pool) {
      await new Promise((r) => setTimeout(r, 4));
      const built = ensureBuiltModel(def);
      const dur = built.total / speed;
      if (runningTotal + dur <= MAX_SEQUENCE_SECONDS + 0.05) {
        runningTotal += dur;
        additions.push({ uid: nextUid(), model: def, simDuration: built.total });
      }
      if (runningTotal >= MAX_SEQUENCE_SECONDS - 4) break;
    }

    if (additions.length === 0) {
      showNotice(
        'Não há tempo livre suficiente até 2:00 para mais modelos nesta velocidade.'
      );
    } else {
      setLimitNotice('');
      clearExported();
      setSequenceItems((prev) => [...prev, ...additions]);
      if (playStateRef.current.mode === 'sequence') setPlaying(true);
    }
    setBuildingSequence(false);
  }, [
    exporting,
    buildingSequence,
    filteredModels,
    ensureFontsLoaded,
    sequenceItems,
    speed,
    ensureBuiltModel,
    showNotice,
    clearExported,
  ]);

  const handleJumpToClip = useCallback((idx: number) => {
    const { slices } = sequenceSlicesRef.current;
    if (idx < 0 || idx >= slices.length) return;
    playStateRef.current.t = slices[idx].startReal;
    playStateRef.current.hold = 0;
    playStateRef.current.dirty = true;
    playStateRef.current.lastClipIndex = idx;
    setActiveClipIndex(idx);
    setPlaying(true);
  }, []);

  const handleMoveClip = useCallback(
    (idx: number, dir: -1 | 1) => {
      const target = idx + dir;
      if (target < 0 || target >= sequenceItems.length) return;
      clearExported();
      setSequenceItems((prev) => {
        const next = [...prev];
        const tmp = next[idx];
        next[idx] = next[target];
        next[target] = tmp;
        return next;
      });
    },
    [sequenceItems.length, clearExported]
  );

  const handleDuplicateClip = useCallback(
    (idx: number) => {
      const item = sequenceItems[idx];
      if (!item) return;
      const clipReal = item.simDuration / speed;
      if (sequenceTotalReal + clipReal > MAX_SEQUENCE_SECONDS + 0.05) {
        showNotice('Sem espaço livre até 2:00 para duplicar este clipe.');
        return;
      }
      clearExported();
      setLimitNotice('');
      setSequenceItems((prev) => {
        const next = [...prev];
        next.splice(idx + 1, 0, { ...item, uid: nextUid() });
        return next;
      });
    },
    [sequenceItems, speed, sequenceTotalReal, showNotice, clearExported]
  );

  const handleRemoveClip = useCallback(
    (idx: number) => {
      clearExported();
      setLimitNotice('');
      setSequenceItems((prev) => prev.filter((_, i) => i !== idx));
    },
    [clearExported]
  );

  const handleClearSequence = useCallback(() => {
    clearExported();
    setLimitNotice('');
    setSequenceItems([]);
    playStateRef.current.t = 0;
    playStateRef.current.dirty = true;
    setScrubVal(0);
    setTimeLabel('0:00 / 0:00');
    setActiveClipIndex(-1);
  }, [clearExported]);

  const handleTrimToLimit = useCallback(() => {
    clearExported();
    setLimitNotice('');
    setSequenceItems((prev) => {
      let acc = 0;
      const kept: SequenceItem[] = [];
      for (const it of prev) {
        const dur = it.simDuration / speed;
        if (acc + dur <= MAX_SEQUENCE_SECONDS + 0.05) {
          acc += dur;
          kept.push(it);
        }
      }
      return kept;
    });
  }, [clearExported, speed]);

  const handleSelectModel = (def: ModelDef) => {
    if (exporting) return;
    if (mode === 'sequence') {
      void handleAddToSequence(def);
    } else {
      setSelectedId(def.id);
    }
  };

  const handlePlayToggle = () => {
    const st = playStateRef.current;
    if (st.mode === 'single') {
      const m = activeBuiltRef.current;
      if (m && st.t >= m.total - 0.01) {
        st.t = 0;
        st.hold = 0;
      }
    } else {
      const { totalReal } = sequenceSlicesRef.current;
      if (totalReal > 0 && st.t >= totalReal - 0.01) {
        st.t = 0;
        st.hold = 0;
      }
    }
    setPlaying((p) => !p);
  };

  const handleRestart = () => {
    playStateRef.current.t = 0;
    playStateRef.current.hold = 0;
    playStateRef.current.dirty = true;
    setPlaying(true);
  };

  const handleScrub = (val: number) => {
    const st = playStateRef.current;
    st.dragging = true;
    if (st.mode === 'single') {
      const m = activeBuiltRef.current;
      if (!m) return;
      st.t = (val / 1000) * m.total;
    } else {
      const { totalReal } = sequenceSlicesRef.current;
      if (totalReal <= 0) return;
      st.t = (val / 1000) * totalReal;
    }
    st.dirty = true;
    setScrubVal(val);
  };

  const handleExport = async () => {
    if (exporting) return;

    if (mode === 'sequence') {
      if (sequenceItems.length === 0) return;
      if (isSequenceOverLimit) {
        setExportOk(false);
        setExportStatus(
          'A sequência ultrapassa 2:00 nesta velocidade. Aumente a velocidade ou remova clipes.'
        );
        return;
      }

      const builtList = sequenceItems.map((it) => ensureBuiltModel(it.model));
      setExporting(true);
      cancelExportRef.current = false;
      setPlaying(false);
      clearExported();
      setExportProgress(0);
      setExportStatus('Preparando sequência… 0%');

      try {
        const res = await exportSequenceVideo(builtList, {
          speed,
          guides,
          isCancelled: () => cancelExportRef.current,
          onProgress: (pct, note) => {
            const clamped = Math.round(clamp(pct, 0, 1) * 100);
            setExportProgress(clamped);
            setExportStatus(note ? `${note} ${clamped}%` : `Gerando sequência… ${clamped}%`);
          },
        });

        if (res === 'cancel') {
          setExportStatus('Exportação cancelada.');
          setExportOk(false);
        } else {
          const mb = (res.blob.size / 1048576).toFixed(1).replace('.', ',');
          const url = URL.createObjectURL(res.blob);
          const filename = `recorte-sequencia-${sequenceItems.length}-videos.${res.ext}`;
          setExportedVideo({ url, blob: res.blob, ext: res.ext, filename });
          setExportOk(true);
          setExportStatus(
            `Sequência pronta: ${sequenceItems.length} clipes, ${fmtTime(sequenceTotalReal)} de duração, ${mb} MB, ${res.ext.toUpperCase()}.` +
              (res.ext !== 'mp4'
                ? ' Este navegador gravou em WebM, o MP4 direto não está disponível aqui.'
                : '')
          );
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'erro desconhecido';
        setExportOk(false);
        setExportStatus(`Não foi possível exportar: ${msg}.`);
      }

      setExporting(false);
      setExportProgress(0);
      playStateRef.current.dirty = true;
      return;
    }

    // Single mode export
    const m = activeBuiltRef.current;
    if (!m) return;
    setExporting(true);
    cancelExportRef.current = false;
    setPlaying(false);
    clearExported();
    setExportProgress(0);
    setExportStatus('Gerando vídeo… 0%');

    try {
      const res = await exportModelVideo(m, {
        speed,
        guides,
        isCancelled: () => cancelExportRef.current,
        onProgress: (pct, note) => {
          const clamped = Math.round(clamp(pct, 0, 1) * 100);
          setExportProgress(clamped);
          setExportStatus(note ? `${note} ${clamped}%` : `Gerando vídeo… ${clamped}%`);
        },
      });

      if (res === 'cancel') {
        setExportStatus('Exportação cancelada.');
        setExportOk(false);
      } else {
        const mb = (res.blob.size / 1048576).toFixed(1).replace('.', ',');
        const url = URL.createObjectURL(res.blob);
        const filename = `recorte-${m.id}.${res.ext}`;
        setExportedVideo({ url, blob: res.blob, ext: res.ext, filename });
        setExportOk(true);
        setExportStatus(
          `Vídeo pronto: ${fmtTime(m.total / speed)} de duração, ${mb} MB, ${res.ext.toUpperCase()}.` +
            (res.ext !== 'mp4'
              ? ' Este navegador gravou em WebM, o MP4 direto não está disponível aqui.'
              : '')
        );
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'erro desconhecido';
      setExportOk(false);
      setExportStatus(`Não foi possível exportar: ${msg}.`);
    }

    setExporting(false);
    setExportProgress(0);
    playStateRef.current.dirty = true;
  };

  const handleSaveVideo = () => {
    if (!exportedVideo) return;
    const a = document.createElement('a');
    a.href = exportedVideo.url;
    a.download = exportedVideo.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const currentCategoryLabel =
    CATEGORIES.find((c) => c.id === selectedDef.category)?.label || '';

  const activeSequenceClip =
    mode === 'sequence' && activeClipIndex >= 0 && activeClipIndex < sequenceItems.length
      ? sequenceItems[activeClipIndex]
      : null;

  const playerControlsDisabled =
    exporting ||
    (mode === 'single' ? building : sequenceItems.length === 0 || buildingSequence);

  const exportButtonDisabled =
    exporting ||
    (mode === 'single'
      ? building
      : sequenceItems.length === 0 || buildingSequence || isSequenceOverLimit);

  return (
    <div className="min-h-screen px-4 sm:px-6 py-5 pb-12">
      <div className="max-w-[1380px] mx-auto flex flex-col gap-6">
        {/* Top bar: brand + metadata + theme toggle */}
        <header className="flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-center gap-3.5">
            <div
              className="w-13 h-13 shrink-0 rounded-2xl border-[3px] border-[var(--edge)] shadow-[4px_4px_0_var(--shadow)] grid place-items-center transition-colors"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              aria-hidden="true"
            >
              <Scissors className="w-7 h-7" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-[clamp(26px,4vw,38px)] leading-none tracking-tight">
                Recorte e Monte
              </h1>
              <p className="text-sm sm:text-base text-[var(--muted)] mt-1">
                {ALL_MODELS.length} modelos · {CATEGORIES.length} categorias · Formato 9:16 para Shorts
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="craft-btn bg-[var(--panel)] text-[var(--ink)] rounded-full px-4 py-2 font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={dark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{dark ? 'Tema claro' : 'Tema escuro'}</span>
          </button>
        </header>

        {/* Workspace Mode Bar (below header) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex border-[3px] border-[var(--edge)] rounded-full overflow-hidden bg-[var(--panel)] shadow-[4px_4px_0_var(--shadow)]"
            role="tablist"
            aria-label="Modo de criação de vídeo"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'single'}
              disabled={exporting}
              onClick={() => {
                clearExported();
                setMode('single');
              }}
              className="px-4 py-2 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={
                mode === 'single'
                  ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                  : { background: 'transparent', color: 'var(--ink)' }
              }
            >
              <Scissors className="w-4 h-4" />
              <span>Vídeo único</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'sequence'}
              disabled={exporting}
              onClick={() => {
                clearExported();
                setMode('sequence');
              }}
              className="px-4 py-2 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums"
              style={
                mode === 'sequence'
                  ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                  : { background: 'transparent', color: 'var(--ink)' }
              }
            >
              <Film className="w-4 h-4" />
              <span>
                Sequência (até 2 min)
                {sequenceItems.length > 0 ? ` · ${sequenceItems.length}` : ''}
              </span>
            </button>
          </div>

          {mode === 'sequence' && (
            <p className="text-sm font-semibold text-[var(--muted)] tabular-nums">
              {sequenceItems.length === 0
                ? 'Clique nos modelos para montar uma sequência contínua de até 2:00'
                : `${sequenceItems.length} ${sequenceItems.length === 1 ? 'vídeo' : 'vídeos'} · ${fmtTime(sequenceTotalReal)} / 2:00`}
            </p>
          )}
        </div>

        {/* Main workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
          {/* Left: Vertical 9:16 Preview Player */}
          <section
            className="craft-card p-4 flex flex-col gap-3.5 items-center lg:sticky lg:top-5"
            aria-label="Pré-visualização"
          >
            <div className="relative w-full max-w-[390px] lg:w-[390px] aspect-[9/16] border-[3px] border-[var(--edge)] rounded-[18px] overflow-hidden bg-white">
              <canvas
                ref={canvasRef}
                width={Math.round(W * PK)}
                height={Math.round(H * PK)}
                className="block w-full h-full"
                aria-label={
                  mode === 'sequence'
                    ? 'Pré-visualização da sequência de vídeos'
                    : `Animação de recorte e montagem: ${selectedDef.name}`
                }
              />

              {mode === 'single' && building && (
                <div className="absolute inset-0 grid place-items-center text-center bg-[var(--panel)] p-5">
                  <div>
                    <div className="font-display font-bold text-xl">Preparando as peças…</div>
                    <div className="text-sm font-semibold text-[var(--muted)] mt-1">
                      {selectedDef.name}
                    </div>
                  </div>
                </div>
              )}

              {mode === 'sequence' && sequenceItems.length === 0 && (
                <div className="absolute inset-0 grid place-items-center text-center bg-[var(--panel)] p-6">
                  <div>
                    <Film className="w-10 h-10 mx-auto text-[var(--muted)] mb-3" strokeWidth={1.8} />
                    <div className="font-display font-bold text-xl text-[var(--ink)]">
                      Sequência vazia
                    </div>
                    <p className="text-sm font-semibold text-[var(--muted)] mt-1.5 max-w-[240px] mx-auto">
                      Adicione modelos da galeria ao lado para assistir e exportar até 2 minutos seguidos.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Playback controls */}
            <div className="w-full flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                disabled={playerControlsDisabled}
                className="craft-btn w-11 h-11 rounded-full grid place-items-center shrink-0 cursor-pointer"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
                aria-label={playing ? 'Pausar' : 'Reproduzir'}
                title="Pausar / continuar (espaço)"
              >
                {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              {mode === 'sequence' && sequenceItems.length > 1 && (
                <button
                  type="button"
                  disabled={playerControlsDisabled || activeClipIndex <= 0}
                  onClick={() => handleJumpToClip(activeClipIndex - 1)}
                  className="craft-btn bg-[var(--panel)] text-[var(--ink)] w-9 h-9 rounded-full grid place-items-center shrink-0 cursor-pointer disabled:opacity-40"
                  aria-label="Clipe anterior"
                  title="Clipe anterior"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handleRestart}
                disabled={playerControlsDisabled}
                className="craft-btn bg-[var(--panel)] text-[var(--ink)] w-10 h-10 rounded-full grid place-items-center shrink-0 cursor-pointer"
                aria-label="Recomeçar"
                title="Recomeçar"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {mode === 'sequence' && sequenceItems.length > 1 && (
                <button
                  type="button"
                  disabled={
                    playerControlsDisabled ||
                    activeClipIndex < 0 ||
                    activeClipIndex >= sequenceItems.length - 1
                  }
                  onClick={() => handleJumpToClip(activeClipIndex + 1)}
                  className="craft-btn bg-[var(--panel)] text-[var(--ink)] w-9 h-9 rounded-full grid place-items-center shrink-0 cursor-pointer disabled:opacity-40"
                  aria-label="Próximo clipe"
                  title="Próximo clipe"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              )}

              <input
                type="range"
                min={0}
                max={1000}
                value={scrubVal}
                disabled={playerControlsDisabled}
                onChange={(e) => handleScrub(Number(e.target.value))}
                onMouseUp={() => {
                  playStateRef.current.dragging = false;
                }}
                onTouchEnd={() => {
                  playStateRef.current.dragging = false;
                }}
                aria-label="Linha do tempo"
                className="flex-1 min-w-0 h-7 cursor-pointer"
                style={{ accentColor: 'var(--accent)' }}
              />

              <span className="text-sm font-bold tabular-nums text-[var(--muted)] min-w-[84px] text-right">
                {timeLabel}
              </span>
            </div>

            {/* Active model / sequence clip info */}
            {mode === 'single' ? (
              <div className="w-full pt-2.5 border-t border-[var(--grid)] flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    {currentCategoryLabel} · {selectedDef.parts.length} peças na ordem
                  </div>
                  <button
                    type="button"
                    disabled={exporting || buildingSequence}
                    onClick={() => void handleAddToSequence(selectedDef, true)}
                    className="px-3 py-1 rounded-full border-2 border-[var(--edge)] bg-[var(--soft)] text-[var(--ink)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90"
                    title="Adicionar este modelo à fila de sequência"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--ok)]" />
                        <span>Adicionado</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Na sequência</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm font-semibold text-[var(--ink)] leading-relaxed">
                  {selectedDef.parts.map((p, i) => (
                    <span key={p.name}>
                      {i > 0 && (
                        <span className="mx-1.5 text-[var(--muted)]" aria-hidden="true">
                          →
                        </span>
                      )}
                      <span>{p.name}</span>
                    </span>
                  ))}
                </p>
              </div>
            ) : (
              <div className="w-full pt-2.5 border-t border-[var(--grid)]">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-1 tabular-nums">
                  {activeSequenceClip
                    ? `Clipe ${activeClipIndex + 1} de ${sequenceItems.length}`
                    : 'Sequência de vídeos'}
                </div>
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {activeSequenceClip
                    ? `${activeSequenceClip.model.name} · ${activeSequenceClip.model.parts.length} peças (${fmtTime(activeSequenceClip.simDuration / speed)})`
                    : 'Nenhum clipe selecionado'}
                </p>
              </div>
            )}
          </section>

          {/* Right: Sequence Builder (in sequence mode), Catalog, Settings, Export */}
          <div className="flex flex-col gap-6 min-w-0">
            {mode === 'sequence' && (
              <SequencePanel
                items={sequenceItems}
                speed={speed}
                activeClipIndex={activeClipIndex}
                buildingSequence={buildingSequence}
                exporting={exporting}
                limitNotice={limitNotice}
                filteredCategoryLabel={activeCategoryLabel}
                filteredCount={filteredModels.length}
                currentModel={selectedDef}
                onJumpToClip={handleJumpToClip}
                onMoveClip={handleMoveClip}
                onDuplicateClip={handleDuplicateClip}
                onRemoveClip={handleRemoveClip}
                onClearSequence={handleClearSequence}
                onTrimToLimit={handleTrimToLimit}
                onFillFromFilter={() => void handleFillFromFilter()}
                onAddCurrentModel={() => void handleAddToSequence(selectedDef)}
              />
            )}

            {/* Catalog Card */}
            <section className="craft-card p-5" aria-labelledby="h-models">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 id="h-models" className="font-display font-extrabold text-2xl leading-tight">
                    {mode === 'sequence' ? 'Adicionar modelos à sequência' : 'Modelos'}
                  </h2>
                  <p className="text-sm text-[var(--muted)]">
                    {mode === 'sequence'
                      ? `Mostrando ${filteredModels.length} modelos · clique para adicionar na fila`
                      : `Mostrando ${filteredModels.length} de ${ALL_MODELS.length} modelos`}
                  </p>
                </div>

                {/* Search input */}
                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar figura ou peça…"
                    aria-label="Buscar figura ou peça"
                    className="w-full pl-10 pr-8 py-2 rounded-full bg-[var(--soft)] border-2 border-[var(--edge)] text-sm font-semibold text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline-3 focus-visible:outline-[var(--accent)]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                      aria-label="Limpar busca"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category filter buttons */}
              <div
                className="flex flex-wrap gap-2 mb-5"
                role="tablist"
                aria-label="Categorias de modelos"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  onClick={() => setActiveCategory('all')}
                  className="px-3.5 py-1.5 rounded-full border-2 border-[var(--edge)] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={
                    activeCategory === 'all'
                      ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                      : { background: 'var(--soft)', color: 'var(--ink)' }
                  }
                >
                  Todos ({ALL_MODELS.length})
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'featured'}
                  onClick={() => setActiveCategory('featured')}
                  className="px-3.5 py-1.5 rounded-full border-2 border-[var(--edge)] text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={
                    activeCategory === 'featured'
                      ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                      : { background: 'var(--soft)', color: 'var(--ink)' }
                  }
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>Destaques</span>
                </button>

                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  const count = categoryCounts.get(cat.id) || 0;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat.id)}
                      className="px-3.5 py-1.5 rounded-full border-2 border-[var(--edge)] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      style={
                        active
                          ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                          : { background: 'var(--soft)', color: 'var(--ink)' }
                      }
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Models grid */}
              {filteredModels.length === 0 ? (
                <div className="py-12 text-center border-2 border-dashed border-[var(--grid)] rounded-2xl">
                  <p className="font-display font-bold text-lg text-[var(--ink)]">
                    Nenhum modelo encontrado
                  </p>
                  <p className="text-sm text-[var(--muted)] mt-1">
                    Tente outro termo ou limpe os filtros para ver todos os modelos.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="craft-btn mt-4 px-4 py-2 rounded-full text-sm font-bold cursor-pointer"
                    style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    Mostrar todos
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 max-h-[540px] overflow-y-auto pr-1 pb-1">
                  {filteredModels.map((m) => {
                    const seqCount = sequenceCountByModelId.get(m.id) || 0;
                    const isSelected =
                      mode === 'single' ? m.id === selectedDef.id : seqCount > 0;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        disabled={exporting || (mode === 'sequence' && buildingSequence)}
                        onClick={() => handleSelectModel(m)}
                        aria-pressed={isSelected}
                        className="craft-btn flex flex-col items-stretch rounded-2xl p-2 gap-1.5 text-center cursor-pointer transition-colors"
                        style={
                          isSelected
                            ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                            : { background: 'var(--panel)', color: 'var(--ink)' }
                        }
                      >
                        <ModelThumbnail model={m} />
                        <span className="font-bold text-sm leading-tight truncate px-0.5">
                          {m.name}
                        </span>
                        <span
                          className="text-xs font-semibold tabular-nums"
                          style={{
                            color: isSelected ? 'var(--accent-ink)' : 'var(--muted)',
                            opacity: isSelected ? 0.92 : 1,
                          }}
                        >
                          {mode === 'sequence'
                            ? seqCount > 0
                              ? `${seqCount}× na fila · +1`
                              : `${m.parts.length} peças · + Adicionar`
                            : `${m.parts.length} peças${m.seasonNote ? ` · ${m.seasonNote}` : ''}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Settings Card */}
            <section className="craft-card p-5" aria-labelledby="h-set">
              <h2 id="h-set" className="font-display font-extrabold text-2xl leading-tight mb-3">
                Ajustes
              </h2>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2.5">
                  <span
                    id="lab-speed"
                    className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
                  >
                    Velocidade
                  </span>
                  <div
                    className="inline-flex border-[3px] border-[var(--edge)] rounded-full overflow-hidden bg-[var(--soft)]"
                    role="group"
                    aria-labelledby="lab-speed"
                  >
                    {[1, 1.5, 2].map((v) => {
                      const active = speed === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          disabled={exporting}
                          aria-pressed={active}
                          onClick={() => {
                            setSpeed(v);
                            clearExported();
                            setLimitNotice('');
                          }}
                          className="px-4 py-1.5 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                          style={
                            active
                              ? { background: 'var(--accent)', color: 'var(--accent-ink)' }
                              : { background: 'transparent', color: 'var(--ink)' }
                          }
                        >
                          {String(v).replace('.', ',')}×
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 font-semibold text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={guides}
                    disabled={exporting}
                    onChange={(e) => setGuides(e.target.checked)}
                    className="w-5 h-5 cursor-pointer"
                    style={{ accentColor: 'var(--accent)' }}
                  />
                  <span>Mostrar guias no cenário</span>
                </label>

                <label className="inline-flex items-center gap-2 font-semibold text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loop}
                    onChange={(e) => setLoop(e.target.checked)}
                    className="w-5 h-5 cursor-pointer"
                    style={{ accentColor: 'var(--accent)' }}
                  />
                  <span>Repetir</span>
                </label>
              </div>
            </section>

            {/* Export Card */}
            <section className="craft-card p-5" aria-labelledby="h-exp">
              <h2 id="h-exp" className="font-display font-extrabold text-2xl leading-tight mb-1.5">
                {mode === 'sequence' ? 'Exportar sequência em vídeo' : 'Exportar vídeo'}
              </h2>
              <p className="text-sm text-[var(--muted)] mb-4 tabular-nums">
                {mode === 'sequence'
                  ? `1080 × 1920 px, 30 qps, limite máximo de 2:00. ${
                      sequenceItems.length > 0
                        ? `Sequência atual: ${sequenceItems.length} ${sequenceItems.length === 1 ? 'clipe' : 'clipes'} (${fmtTime(sequenceTotalReal)}).`
                        : 'Adicione clipes acima para habilitar a exportação.'
                    }`
                  : '1080 × 1920 px, 30 quadros por segundo, gerado no seu navegador. A duração segue a velocidade escolhida.'}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={exportButtonDisabled}
                  onClick={handleExport}
                  className="craft-btn rounded-full px-5 py-2.5 font-bold text-base inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Download className="w-5 h-5" />
                  <span>{mode === 'sequence' ? 'Exportar sequência MP4' : 'Exportar MP4'}</span>
                </button>

                {exporting && (
                  <button
                    type="button"
                    onClick={() => {
                      cancelExportRef.current = true;
                    }}
                    className="craft-btn bg-[var(--panel)] text-[var(--ink)] rounded-full px-4 py-2.5 font-bold text-sm cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>

              {exporting && (
                <div className="h-4 border-[3px] border-[var(--edge)] rounded-full bg-[var(--soft)] overflow-hidden mt-3.5">
                  <div
                    className="h-full transition-[width] duration-150 ease-linear"
                    style={{ width: `${exportProgress}%`, background: 'var(--accent)' }}
                  />
                </div>
              )}

              {exportStatus && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-sm font-bold"
                  style={{ color: exportOk ? 'var(--ok)' : 'var(--ink)' }}
                >
                  {exportStatus}
                </div>
              )}

              {exportedVideo && (
                <div className="mt-4 flex flex-wrap gap-4 items-start">
                  <video
                    src={exportedVideo.url}
                    controls
                    playsInline
                    muted
                    loop
                    autoPlay
                    className="w-36 aspect-[9/16] border-[3px] border-[var(--edge)] rounded-xl bg-black"
                  />
                  <div className="flex flex-col gap-2 items-start">
                    <button
                      type="button"
                      onClick={handleSaveVideo}
                      className="craft-btn rounded-full px-5 py-2.5 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                      style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      <Download className="w-4 h-4" />
                      <span>Salvar vídeo</span>
                    </button>
                    <span className="text-xs font-semibold text-[var(--muted)]">
                      {exportedVideo.filename}
                    </span>
                  </div>
                </div>
              )}
            </section>

            {/* SEO Card */}
            <SeoPanel
              mode={mode}
              activeCategory={activeCategory}
              selectedModel={selectedDef}
              sequenceItems={sequenceItems}
              speed={speed}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
