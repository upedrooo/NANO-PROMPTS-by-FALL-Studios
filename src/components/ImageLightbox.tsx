import { useEffect } from 'react';
import { CaretLeft, CaretRight, DownloadSimple, X } from '@phosphor-icons/react';
import type { PromptItem } from '../types/prompt';

interface ImageLightboxProps {
  prompt: PromptItem | null;
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}

function getFileName(src: string, fallback: string): string {
  const clean = src.split('?')[0].split('/').pop();
  return clean && clean.includes('.') ? clean : fallback;
}

export function ImageLightbox({
  prompt,
  activeIndex,
  onChangeIndex,
  onClose,
}: ImageLightboxProps) {
  const images = prompt
    ? [
        {
          src: prompt.resultImage.src,
          caption: 'Resultado final',
          sub: prompt.title,
          downloadName: getFileName(prompt.resultImage.src, `${prompt.id}-main.jpg`),
        },
        ...prompt.referenceImages.map((ref, idx) => ({
          src: ref.src,
          caption: ref.label,
          sub: ref.role,
          downloadName: getFileName(ref.src, `${prompt.id}-ref${idx + 1}.jpg`),
        })),
      ]
    : [];

  useEffect(() => {
    if (!prompt) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [prompt, activeIndex, images.length, onChangeIndex, onClose]);

  if (!prompt || images.length === 0) return null;

  const safeIndex = Math.min(Math.max(activeIndex, 0), images.length - 1);
  const current = images[safeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${prompt.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-base/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      {/* Topo */}
      <div
        className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <span className="font-mono text-[0.75rem] font-medium text-blue-soft">
            {current.caption}
          </span>
          <p className="truncate text-[0.9375rem] font-medium text-fg">
            {current.sub}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={current.src}
            download={current.downloadName}
            aria-label={`Baixar ${current.caption}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius)] border border-line-strong bg-elevated px-3.5 py-2 font-mono text-[0.75rem] text-fg transition-colors hover:border-blue-soft active:scale-[0.98]"
          >
            <DownloadSimple size={15} weight="bold" className="text-blue-soft" />
            <span>Baixar</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius)] border border-line-strong bg-surface px-3.5 py-2 font-mono text-[0.75rem] text-fg transition-colors hover:border-blue-soft"
          >
            <X size={15} weight="bold" />
            <span>Fechar</span>
          </button>
        </div>
      </div>

      {/* Imagem central */}
      <div
        className="relative mx-auto my-4 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((safeIndex - 1 + images.length) % images.length)
            }
            aria-label="Imagem anterior"
            className="absolute left-0 z-10 rounded-[var(--radius)] border border-line-strong bg-surface/90 p-2.5 text-fg transition-colors hover:border-blue-soft sm:left-2"
          >
            <CaretLeft size={18} weight="bold" />
          </button>
        )}

        <img
          src={current.src}
          alt={`${current.caption}: ${current.sub}`}
          className="max-h-[68vh] max-w-full rounded-[var(--radius)] border border-line bg-surface object-contain"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((safeIndex + 1) % images.length)}
            aria-label="Próxima imagem"
            className="absolute right-0 z-10 rounded-[var(--radius)] border border-line-strong bg-surface/90 p-2.5 text-fg transition-colors hover:border-blue-soft sm:right-2"
          >
            <CaretRight size={18} weight="bold" />
          </button>
        )}
      </div>

      {/* Miniaturas de troca rapida (Resultado vs Referencias) */}
      <div
        className="mx-auto flex w-full max-w-5xl items-center justify-center gap-3 overflow-x-auto pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((item, idx) => {
          const active = idx === safeIndex;
          return (
            <button
              key={`${item.caption}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              className={`flex shrink-0 items-center gap-2.5 rounded-[var(--radius)] border p-1.5 pr-3 text-left transition-colors ${
                active
                  ? 'border-blue bg-elevated'
                  : 'border-line bg-surface hover:border-line-strong'
              }`}
            >
              <img
                src={item.src}
                alt=""
                className="h-10 w-10 rounded-[6px] object-cover"
              />
              <div className="leading-tight">
                <span
                  className={`block font-mono text-[0.6875rem] ${
                    active ? 'text-blue-soft' : 'text-fg-faint'
                  }`}
                >
                  {item.caption}
                </span>
                <span className="block max-w-[110px] truncate text-[0.75rem] text-fg-muted">
                  {item.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
