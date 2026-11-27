import type { CategoryId, CategoryMeta, PromptItem } from '../types/prompt';
import { resolveAssetUrl } from '../utils/assetUrl';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'todos',
    label: 'Todos os prompts',
    shortLabel: 'Todos',
    description:
      'Coleção completa de prompts testados no Google Flow com Nano Banana para fotografia realista.',
  },
  {
    id: 'profissional',
    label: 'Foto Profissional',
    shortLabel: 'Profissional',
    description:
      'Retratos corporativos, headshots de estúdio e ambientações arquitetônicas com iluminação controlada.',
  },
  {
    id: 'dia-a-dia',
    label: 'Foto Dia a Dia',
    shortLabel: 'Dia a Dia',
    description:
      'Cenas espontâneas de rotina, luz natural de janela e fotografia lifestyle sem aparência artificial.',
  },
  {
    id: 'produtos',
    label: 'Foto de Produtos',
    shortLabel: 'Produtos',
    description:
      'Composições comerciais, flat lay e perspectivas reais para sneakers, vestuário e catálogo.',
  },
  {
    id: 'editorial',
    label: 'Editorial & Moda',
    shortLabel: 'Editorial',
    description:
      'Lookbook minimalista, estudo de caimento de tecidos e direção de arte com estética de revista.',
  },
];

interface RawReferenceImage {
  src?: string;
  role?: string;
}

interface RawPromptFile {
  order?: number;
  title: string;
  category: Exclude<CategoryId, 'todos'>;
  summary: string;
  model: string;
  aspectRatio: string;
  resultImage: string;
  referenceImages?: RawReferenceImage[];
  promptText: string;
}

const promptModules = import.meta.glob<RawPromptFile>('../content/prompts/*.json', {
  eager: true,
  import: 'default',
});

export const SEED_PROMPTS: PromptItem[] = Object.entries(promptModules)
  .map(([filePath, raw]) => {
    const fileName = filePath.split('/').pop() ?? 'prompt.json';
    const id = fileName.replace(/\.json$/i, '');

    const referenceImages = (raw.referenceImages ?? [])
      .filter((ref): ref is { src: string; role?: string } => Boolean(ref?.src))
      .map((ref, idx) => ({
        id: `${id}-ref-${idx + 1}`,
        src: resolveAssetUrl(ref.src),
        label: `Ref. ${String(idx + 1).padStart(2, '0')}`,
        role: ref.role?.trim() || 'Referência',
      }));

    return {
      order: raw.order ?? 999,
      item: {
        id,
        title: raw.title,
        category: raw.category,
        summary: raw.summary,
        model: raw.model,
        aspectRatio: raw.aspectRatio,
        resultImage: {
          src: resolveAssetUrl(raw.resultImage),
          alt: raw.title,
        },
        referenceImages,
        promptText: raw.promptText,
      } satisfies PromptItem,
    };
  })
  .sort((a, b) => a.order - b.order || a.item.id.localeCompare(b.item.id))
  .map((entry) => entry.item);
