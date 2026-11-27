import promptTimestamps from 'virtual:prompt-order';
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
    id: 'lifestyle',
    label: 'Lifestyle',
    shortLabel: 'Lifestyle',
    description:
      'Cenas espontâneas de rotina, luz natural e fotografia lifestyle sem aparência artificial.',
  },
  {
    id: 'produtos',
    label: 'Foto de Produtos',
    shortLabel: 'Produtos',
    description:
      'Composições comerciais, flat lay e perspectivas reais para sneakers, vestuário e catálogo.',
  },
];

interface RawReferenceImage {
  src?: string;
  role?: string;
}

interface RawPromptFile {
  title: string;
  category: string;
  model: string;
  aspectRatio: string;
  resultImage: string;
  referenceImages?: RawReferenceImage[];
  promptText: string;
}

function normalizeCategory(raw: string): Exclude<CategoryId, 'todos'> {
  if (raw === 'profissional' || raw === 'produtos' || raw === 'lifestyle') {
    return raw;
  }
  if (raw === 'dia-a-dia') {
    return 'lifestyle';
  }
  return 'produtos';
}

const promptModules = import.meta.glob<RawPromptFile>('../content/prompts/*.json', {
  eager: true,
  import: 'default',
});

export const SEED_PROMPTS: PromptItem[] = Object.entries(promptModules)
  .map(([filePath, raw]) => {
    const fileName = filePath.split('/').pop() ?? 'prompt.json';
    const id = fileName.replace(/\.json$/i, '');
    const createdAt = promptTimestamps[fileName] ?? 0;

    const referenceImages = (raw.referenceImages ?? [])
      .filter((ref): ref is { src: string; role?: string } => Boolean(ref?.src))
      .map((ref, idx) => ({
        id: `${id}-ref-${idx + 1}`,
        src: resolveAssetUrl(ref.src),
        label: `Ref. ${String(idx + 1).padStart(2, '0')}`,
        role: ref.role?.trim() || 'Referência',
      }));

    return {
      createdAt,
      item: {
        id,
        title: raw.title,
        category: normalizeCategory(raw.category),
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
  .sort((a, b) => b.createdAt - a.createdAt || b.item.id.localeCompare(a.item.id))
  .map((entry) => entry.item);
