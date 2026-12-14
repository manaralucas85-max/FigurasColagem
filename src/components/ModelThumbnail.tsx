import { useEffect, useRef } from 'react';
import { ModelDef } from '../engine/types';
import { renderQuickThumbnail } from '../engine/renderer';

const thumbCache = new Map<string, string>();

interface ModelThumbnailProps {
  model: ModelDef;
}

export function ModelThumbnail({ model }: ModelThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cachedUrl = thumbCache.get(model.id);

  useEffect(() => {
    if (cachedUrl) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    renderQuickThumbnail(ctx, model, cv.width, cv.height);
    try {
      const url = cv.toDataURL('image/webp', 0.82);
      thumbCache.set(model.id, url);
    } catch {
      // ignore if canvas export fails
    }
  }, [model, cachedUrl]);

  if (cachedUrl) {
    return (
      <img
        src={cachedUrl}
        alt={model.name}
        className="w-full aspect-[9/16] rounded-[10px] border-2 border-[var(--edge)] bg-[var(--soft)] block object-cover"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={108}
      height={192}
      className="w-full aspect-[9/16] rounded-[10px] border-2 border-[var(--edge)] bg-[var(--soft)] block"
    />
  );
}
