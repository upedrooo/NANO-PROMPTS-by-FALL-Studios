import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowsOutSimple, Check, Copy } from '@phosphor-icons/react';
import type { PromptItem } from '../types/prompt';

interface PromptShowcaseCardProps {
  prompt: PromptItem;
  index: number;
  categoryLabel: string;
  onOpenLightbox: (prompt: PromptItem, imageIndex: number) => void;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function PromptShowcaseCard({
  prompt,
  index,
  categoryLabel,
  onOpenLightbox,
}: PromptShowcaseCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(prompt.promptText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const markerNumber = String(index + 1).padStart(2, '0');
  const aspectClass =
    prompt.aspectRatio === '1:1'
      ? 'aspect-square'
      : prompt.aspectRatio === '16:9'
        ? 'aspect-video'
        : 'aspect-[3/4]';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 gap-8 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-12"
    >
      {/* Coluna esquerda: Foto de resultado (maior) + Imagens de referencia (menores) */}
      <div className="lg:col-span-6">
        <div className="max-w-[520px]">
          <button
            type="button"
            onClick={() => onOpenLightbox(prompt, 0)}
            aria-label={`Ampliar resultado final: ${prompt.title}`}
            className="group block w-full overflow-hidden rounded-[var(--radius)] border border-line bg-surface text-left transition-colors duration-200 hover:border-line-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-blue"
          >
            <div className={`${aspectClass} w-full overflow-hidden bg-elevated`}>
              <img
                src={prompt.resultImage.src}
                alt={prompt.resultImage.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </button>

          <div className="mt-2.5 flex items-center justify-between gap-4">
            <span className="font-mono text-[0.75rem] text-fg-faint">
              Resultado final · {prompt.aspectRatio}
            </span>
            <button
              type="button"
              onClick={() => onOpenLightbox(prompt, 0)}
              className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] text-fg-muted transition-colors duration-200 hover:text-blue-soft"
            >
              <ArrowsOutSimple size={13} weight="bold" />
              <span>Ampliar</span>
            </button>
          </div>

          {prompt.referenceImages.length > 0 && (
            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-fg-faint">
                Referências no prompt ({prompt.referenceImages.length})
              </p>

              <div className="mt-3 flex flex-wrap gap-3.5">
                {prompt.referenceImages.map((refImg, refIdx) => (
                  <button
                    key={refImg.id}
                    type="button"
                    onClick={() => onOpenLightbox(prompt, refIdx + 1)}
                    className="group flex w-24 flex-col text-left sm:w-28 focus:outline-none"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-[var(--radius)] border border-line bg-elevated transition-colors duration-200 group-hover:border-blue-soft">
                      <img
                        src={refImg.src}
                        alt={`${refImg.label}: ${refImg.role}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="mt-2 font-mono text-[0.6875rem] font-medium text-blue-soft">
                      {refImg.label}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-[0.75rem] text-fg-muted">
                      {refImg.role}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Coluna direita: Informacoes + Campo do prompt com botao unico de copiar */}
      <div className="flex min-w-0 flex-col lg:col-span-6">
        <div className="flex items-baseline gap-3">
          <span aria-hidden="true" className="marker text-fg-faint">
            {markerNumber}
          </span>
          <span className="font-mono text-[0.8125rem] font-medium text-blue-soft">
            {categoryLabel}
          </span>
        </div>

        <h2 className="display-3 mt-3 text-fg">{prompt.title}</h2>
        <p className="mt-3 max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-muted">
          {prompt.summary}
        </p>

        {/* Bloco de prompt copiavel em um clique */}
        <div className="mt-6 overflow-hidden rounded-[var(--radius)] border border-line-strong bg-surface">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-raised px-4 py-3 sm:px-5">
            <span className="font-mono text-[0.75rem] text-fg-faint">
              Prompt pronto
            </span>

            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[var(--radius)] border px-4 py-2 font-mono text-[0.75rem] font-medium transition-all duration-200 active:scale-[0.98] ${
                copied
                  ? 'border-blue bg-blue text-white'
                  : 'border-line-strong bg-elevated text-fg hover:border-blue-soft hover:bg-surface'
              }`}
            >
              {copied ? (
                <>
                  <Check size={14} weight="bold" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy size={14} weight="bold" className="text-blue-soft" />
                  <span>Copiar prompt</span>
                </>
              )}
            </button>
          </div>

          <div className="max-h-[380px] overflow-y-auto px-4 py-5 sm:px-5">
            <pre className="whitespace-pre-wrap break-words font-mono text-[0.84375rem] leading-[1.7] text-fg">
              {prompt.promptText}
            </pre>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-4 font-mono text-[0.75rem] text-fg-faint">
          <span>
            Modelo: <span className="text-fg-muted">{prompt.model}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>Proporção {prompt.aspectRatio}</span>
          <span aria-hidden="true">·</span>
          <span>
            {prompt.referenceImages.length}{' '}
            {prompt.referenceImages.length === 1 ? 'referência' : 'referências'}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
