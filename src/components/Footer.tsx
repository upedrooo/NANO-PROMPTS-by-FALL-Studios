import { ArrowUp } from '@phosphor-icons/react';
import { resolveAssetUrl } from '../utils/assetUrl';

export function Footer() {
  return (
    <footer className="border-t border-line bg-base py-10">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex items-center gap-2.5">
          <img
            src={resolveAssetUrl('/logo.svg')}
            alt="Fall Studios"
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
          <span className="font-mono text-[0.75rem] tracking-[0.06em] text-fg-muted">
            NANO PROMPTS - By Fall Studios
          </span>
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] text-fg-muted transition-colors hover:text-blue-soft"
        >
          <ArrowUp size={13} weight="bold" />
          <span>Voltar ao topo</span>
        </a>
      </div>
    </footer>
  );
}
