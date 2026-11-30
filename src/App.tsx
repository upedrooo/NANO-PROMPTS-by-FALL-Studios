import { useMemo, useState } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { AccessGate } from './components/AccessGate';
import { CategoryBar } from './components/CategoryBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowToUse } from './components/HowToUse';
import { ImageLightbox } from './components/ImageLightbox';
import { PromptShowcaseCard } from './components/PromptShowcaseCard';
import { CATEGORIES, SEED_PROMPTS } from './data/prompts';
import type { CategoryId, PromptItem } from './types/prompt';

const ACCESS_STORAGE_KEY = 'nano_prompts_access_v1';

function readInitialAccess(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('gate') === '1') return false;
  try {
    return Boolean(localStorage.getItem(ACCESS_STORAGE_KEY));
  } catch {
    return false;
  }
}

export default function App() {
  const [hasAccess, setHasAccess] = useState<boolean>(() => readInitialAccess());
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxState, setLightboxState] = useState<{
    prompt: PromptItem;
    imageIndex: number;
  } | null>(null);

  const handleUnlock = (email: string) => {
    try {
      localStorage.setItem(ACCESS_STORAGE_KEY, email);
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
    setHasAccess(true);
    window.scrollTo({ top: 0 });
  };

  const counts = useMemo(() => {
    const map: Record<CategoryId, number> = {
      todos: SEED_PROMPTS.length,
      profissional: 0,
      lifestyle: 0,
      produtos: 0,
    };
    for (const item of SEED_PROMPTS) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const categoryLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of CATEGORIES) {
      map.set(cat.id, cat.label);
    }
    return map;
  }, []);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SEED_PROMPTS.filter((item) => {
      if (activeCategory !== 'todos' && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.title,
        item.model,
        item.promptText,
        categoryLabelMap.get(item.category) ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery, categoryLabelMap]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0],
    [activeCategory]
  );

  const isFilteringBySearch = searchQuery.trim().length > 0;

  if (!hasAccess) {
    return <AccessGate prompts={SEED_PROMPTS} onUnlock={handleUnlock} />;
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-base text-fg">
      <Header />

      <main className="flex-1">
        <Hero />

        <CategoryBar
          categories={CATEGORIES}
          activeCategory={activeCategory}
          counts={counts}
          searchQuery={searchQuery}
          onSelectCategory={setActiveCategory}
          onSearchChange={setSearchQuery}
        />

        <section
          id="repositorio"
          className="scroll-mt-36 bg-base py-8 md:py-12"
        >
          <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-2 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="display-4 text-fg">{activeCategoryMeta.label}</h2>
                <p className="mt-1 text-[0.875rem] text-fg-muted">
                  {activeCategoryMeta.description}
                </p>
              </div>
              <span className="marker text-fg-faint">
                {filteredPrompts.length}{' '}
                {filteredPrompts.length === 1 ? 'prompt exibido' : 'prompts exibidos'}
              </span>
            </div>

            {filteredPrompts.length > 0 ? (
              <div>
                {filteredPrompts.map((prompt, idx) => (
                  <PromptShowcaseCard
                    key={prompt.id}
                    prompt={prompt}
                    index={idx}
                    onOpenLightbox={(p, imageIndex) =>
                      setLightboxState({ prompt: p, imageIndex })
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[var(--radius)] border border-line bg-surface px-6 py-16 text-center">
                <MagnifyingGlass
                  size={28}
                  weight="light"
                  className="mx-auto text-fg-faint"
                />
                <h3 className="display-4 mt-4 text-fg">
                  {isFilteringBySearch
                    ? 'Nenhum prompt encontrado'
                    : 'Novos prompts em breve'}
                </h3>
                <p className="mx-auto mt-2 max-w-[44ch] text-[0.9375rem] text-fg-muted">
                  {isFilteringBySearch
                    ? 'Não encontramos resultados para a busca atual nesta categoria.'
                    : 'Os prompts desta categoria ainda estão sendo adicionados.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('todos');
                    setSearchQuery('');
                  }}
                  className="mt-6 rounded-[var(--radius)] border border-line-strong bg-elevated px-4 py-2.5 text-[0.875rem] font-medium text-fg transition-colors hover:border-blue-soft"
                >
                  {isFilteringBySearch ? 'Limpar filtros' : 'Ver todos os prompts'}
                </button>
              </div>
            )}
          </div>
        </section>

        <HowToUse />
      </main>

      <Footer />

      <ImageLightbox
        prompt={lightboxState?.prompt ?? null}
        activeIndex={lightboxState?.imageIndex ?? 0}
        onChangeIndex={(imageIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, imageIndex } : null))
        }
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}
