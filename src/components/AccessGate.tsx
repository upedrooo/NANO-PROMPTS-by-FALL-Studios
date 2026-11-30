import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, CircleNotch } from '@phosphor-icons/react';
import type { PromptItem } from '../types/prompt';
import { resolveAssetUrl } from '../utils/assetUrl';

interface AccessGateProps {
  prompts: PromptItem[];
  onUnlock: (email: string) => void;
}

const MOBILE_COLUMN_OFFSETS = ['-mt-4', '-mt-24'];

const MOBILE_ASPECTS = [
  ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]'],
  ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]'],
];

const DESKTOP_COLUMN_OFFSETS = [
  '-mt-6',
  '-mt-16',
  '-mt-4',
  '-mt-14',
  '-mt-8',
  '-mt-12',
];

const DESKTOP_ASPECTS = [
  ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]'],
  ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-square'],
  ['aspect-square', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]'],
  ['aspect-[3/4]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/5]'],
  ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-square', 'aspect-[3/4]'],
  ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-square'],
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AccessGate({ prompts, onUnlock }: AccessGateProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timerId of timersRef.current) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  const mobileColumns = useMemo(() => {
    const latest = prompts.slice(0, 10);
    const pool =
      latest.length > 0
        ? Array.from({ length: 10 }, (_, i) => latest[i % latest.length])
        : [];

    return [
      pool.filter((_, idx) => idx % 2 === 0),
      pool.filter((_, idx) => idx % 2 === 1),
    ];
  }, [prompts]);

  const desktopColumns = useMemo(() => {
    const latest = prompts.slice(0, 24);
    const pool =
      latest.length > 0
        ? Array.from({ length: 24 }, (_, i) => latest[i % latest.length])
        : [];

    return Array.from({ length: 6 }, (_, colIdx) =>
      pool.filter((_, itemIdx) => itemIdx % 6 === colIdx)
    );
  }, [prompts]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    const cleaned = email.trim();
    if (!EMAIL_PATTERN.test(cleaned)) {
      setError('Informe um e-mail válido para continuar.');
      return;
    }

    setError(null);
    setStatus('loading');

    const successTimer = window.setTimeout(() => {
      setStatus('success');
      const unlockTimer = window.setTimeout(() => {
        onUnlock(cleaned);
      }, 700);
      timersRef.current.push(unlockTimer);
    }, 3000);

    timersRef.current.push(successTimer);
  };

  const isBusy = status !== 'idle';

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-base text-fg">
      {/* Grid de fotos recentes no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Mobile: 2 colunas assimétricas cobrindo toda a altura */}
        <div className="grid h-full w-full grid-cols-2 gap-3 px-3 sm:hidden">
          {mobileColumns.map((colItems, colIdx) => (
            <div
              key={`m-col-${colIdx}`}
              className={`flex flex-col gap-3 ${MOBILE_COLUMN_OFFSETS[colIdx]}`}
            >
              {colItems.map((item, rowIdx) => (
                <div
                  key={`m-${item.id}-${colIdx}-${rowIdx}`}
                  className={`${MOBILE_ASPECTS[colIdx]?.[rowIdx] ?? 'aspect-[3/4]'} w-full shrink-0 overflow-hidden rounded-[var(--radius)] bg-surface`}
                >
                  <img
                    src={item.resultImage.src}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover opacity-80"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Tablet & Desktop: 3 a 6 colunas escalonadas */}
        <div className="hidden h-full w-full gap-3 px-3 sm:grid sm:grid-cols-3 lg:grid-cols-6">
          {desktopColumns.map((colItems, colIdx) => {
            const visibilityClass =
              colIdx >= 3 ? 'hidden lg:flex' : 'flex';

            return (
              <div
                key={`d-col-${colIdx}`}
                className={`${visibilityClass} flex-col gap-3 ${DESKTOP_COLUMN_OFFSETS[colIdx]}`}
              >
                {colItems.map((item, rowIdx) => (
                  <div
                    key={`d-${item.id}-${colIdx}-${rowIdx}`}
                    className={`${DESKTOP_ASPECTS[colIdx]?.[rowIdx] ?? 'aspect-[3/4]'} w-full shrink-0 overflow-hidden rounded-[var(--radius)] bg-surface`}
                  >
                    <img
                      src={item.resultImage.src}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover opacity-80"
                    />
                  </div>
                ))}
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
              disabled={isBusy}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'access-email-error' : undefined}
              className="flex-1 rounded-[var(--radius)] border border-white/20 bg-surface/90 px-4 py-3 text-[0.9375rem] text-fg backdrop-blur-md placeholder:text-fg-faint focus:border-blue focus:ring-1 focus:ring-blue focus:outline-none disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={isBusy}
              aria-live="polite"
              aria-label={
                status === 'loading'
                  ? 'Verificando acesso'
                  : status === 'success'
                    ? 'Acesso liberado'
                    : 'Acessar'
              }
              className={`inline-flex h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius)] px-6 text-[0.875rem] font-semibold transition-colors duration-300 active:scale-[0.98] sm:min-w-[136px] ${
                status === 'success'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-fg text-base hover:bg-white'
              }`}
            >
              {status === 'idle' && (
                <>
                  <span>Acessar</span>
                  <ArrowRight size={15} weight="bold" />
                </>
              )}
              {status === 'loading' && (
                <CircleNotch size={20} weight="bold" className="animate-spin" />
              )}
              {status === 'success' && <Check size={20} weight="bold" />}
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
