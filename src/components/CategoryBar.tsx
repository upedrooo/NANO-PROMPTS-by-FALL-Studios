import { useEffect, useRef } from 'react';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import type { CategoryId, CategoryMeta } from '../types/prompt';

interface CategoryBarProps {
  categories: CategoryMeta[];
  activeCategory: CategoryId;
  counts: Record<CategoryId, number>;
  searchQuery: string;
  onSelectCategory: (id: CategoryId) => void;
  onSearchChange: (value: string) => void;
}

export function CategoryBar({
  categories,
  activeCategory,
  counts,
  searchQuery,
  onSelectCategory,
  onSearchChange,
}: CategoryBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="sticky top-[72px] z-30 border-y border-line bg-raised/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-3 px-6 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div
          role="tablist"
          aria-label="Filtrar prompts por categoria"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[var(--radius)] border px-3.5 py-2 text-[0.8125rem] font-medium transition-all duration-200 active:scale-[0.98] ${
                  isActive
                    ? 'border-blue bg-blue text-white'
                    : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span
                  className={`font-mono text-[0.6875rem] tabular-nums ${
                    isActive ? 'text-white/85' : 'text-fg-faint'
                  }`}
                >
                  {counts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-72">
          <MagnifyingGlass
            size={15}
            weight="bold"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-fg-faint"
          />
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar prompt ou cena..."
            aria-label="Buscar prompt ou cena"
            className="w-full rounded-[var(--radius)] border border-line-strong bg-surface py-2 pr-9 pl-9 text-[0.8125rem] text-fg placeholder:text-fg-faint focus:border-blue focus:ring-1 focus:ring-blue focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-[var(--radius)] p-1 text-fg-faint transition-colors hover:text-fg"
            >
              <X size={14} weight="bold" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
