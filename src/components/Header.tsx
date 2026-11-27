import { resolveAssetUrl } from '../utils/assetUrl';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
        <a
          href="#"
          aria-label="Nano Prompts, página inicial"
          className="flex shrink-0 items-center gap-2.5"
        >
          <img
            src={resolveAssetUrl('/logo.svg')}
            alt="Nano Prompts"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span aria-hidden="true" className="hidden h-3.5 w-px bg-line-strong sm:block" />
          <span className="hidden font-display text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-fg-muted sm:block">
            Nano Prompts
          </span>
        </a>

        <nav aria-label="Navegação principal" className="flex items-center gap-6 sm:gap-8">
          <a
            href="#repositorio"
            className="whitespace-nowrap text-[0.875rem] text-fg-muted transition-colors duration-300 hover:text-fg"
          >
            Repositório
          </a>
          <a
            href="#como-usar"
            className="whitespace-nowrap text-[0.875rem] text-fg-muted transition-colors duration-300 hover:text-fg"
          >
            Como usar
          </a>
        </nav>
      </div>
    </header>
  );
}
