import { useMemo, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import type { PromptItem } from '../types/prompt';
import { resolveAssetUrl } from '../utils/assetUrl';

interface AccessGateProps {
  prompts: PromptItem[];
  onUnlock: (email: string) => void;
}

const COLUMN_OFFSETS = [
  '-mt-6',
  '-mt-16',
  '-mt-4',
  '-mt-14',
  '-mt-8',
  '-mt-12',
];

const TILE_ASPECTS = [
  ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-square'],
  ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]'],
  ['aspect-square', 'aspect-[3/4]', 'aspect-[4/5]'],
  ['aspect-[3/4]', 'aspect-square', 'aspect-[3/4]'],
  ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-square'],
  ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]'],
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AccessGate({ prompts, onUnlock }: AccessGateProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const columns = useMemo(() => {
    const latest = prompts.slice(0, 18);
    const pool =
      latest.length > 0
        ? Array.from({ length: 18 }, (_, i) => latest[i % latest.length])
        : [];

    return Array.from({ length: 6 }, (_, colIdx) =>
      pool.filter((_, itemIdx) => itemIdx % 6 === colIdx)
    );
  }, [prompts]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();

    if (!EMAIL_PATTERN.test(cleaned)) {
      setError('Informe um e-mail válido para continuar.');
      return;
    }

    setError(null);
    setIsChecking(true);

    window.setTimeout(() => {
      onUnlock(cleaned);
    }, 550);
  };

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-base text-fg">
      {/* Grid de fotos recentes no fundo (estilo masonry) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="grid h-full w-full grid-cols-2 gap-3 px-3 sm:grid-cols-3 lg:grid-cols-6">
          {columns.map((colItems, colIdx) => {
            const visibilityClass =
              colIdx >= 3
                ? 'hidden lg:flex'
                : colIdx === 2
                  ? 'hidden sm:flex'
                  : 'flex';

            return (
              <div
                key={`col-${colIdx}`}
                className={`${visibilityClass} flex-col gap-3 ${COLUMN_OFFSETS[colIdx]}`}
              >
                {colItems.map((item, rowIdx) => {
                  const aspectClass =
                    TILE_ASPECTS[colIdx]?.[rowIdx] ?? 'aspect-[3/4]';
                  return (
                    <div
                      key={`${item.id}-${colIdx}-${rowIdx}`}
                      className={`${aspectClass} w-full shrink-0 overflow-hidden rounded-[var(--radius)] bg-surface`}
                    >
                      <img
                        src={item.resultImage.src}
                        alt=""
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover opacity-80"
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Vinheta radial escura para destaque total da area central */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,rgba(5,5,7,0.95)_0%,rgba(5,5,7,0.78)_48%,rgba(5,5,7,0.38)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-base to-transparent" />
      </div>

      {/* Conteudo central */}
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-center px-6 py-12 text-center"
      >
        <div className="inline-flex items-center gap-2.5">
          <img
            src={resolveAssetUrl('/logo.svg')}
            alt="Nano Prompts"
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span className="font-display text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-fg">
            NANO PROMPTS
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.035em] leading-[1.06] text-fg text-balance sm:text-5xl md:text-[3.5rem]">
          Os prompts por trás do realismo.
        </h1>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 flex w-full max-w-[440px] flex-col gap-2.5"
        >
          <label
            htmlFor="access-email"
            className="text-[0.875rem] text-fg-muted"
          >
            Digite o e-mail usado na compra para liberar seu acesso
          </label>

          <div className="mt-1 flex flex-col gap-2.5 sm:flex-row">
            <input
              id="access-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="seuemail@exemplo.com"
              disabled={isChecking}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'access-email-error' : undefined}
              className="flex-1 rounded-[var(--radius)] border border-white/20 bg-surface/90 px-4 py-3 text-[0.9375rem] text-fg backdrop-blur-md placeholder:text-fg-faint focus:border-blue focus:ring-1 focus:ring-blue focus:outline-none disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={isChecking}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius)] bg-fg px-6 py-3 text-[0.875rem] font-semibold text-base transition-colors duration-200 hover:bg-white active:scale-[0.98] disabled:opacity-70"
            >
              <span>{isChecking ? 'Verificando...' : 'Acessar'}</span>
              {!isChecking && <ArrowRight size={15} weight="bold" />}
            </button>
          </div>

          {error && (
            <p
              id="access-email-error"
              role="alert"
              className="text-[0.8125rem] text-[#ff8b85]"
            >
              {error}
            </p>
          )}
        </form>
      </motion.main>
    </div>
  );
}
