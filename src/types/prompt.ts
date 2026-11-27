export type CategoryId =
  | 'todos'
  | 'profissional'
  | 'lifestyle'
  | 'produtos';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ReferenceImage {
  id: string;
  src: string;
  label: string;
  role: string;
}

export interface PromptItem {
  id: string;
  title: string;
  category: Exclude<CategoryId, 'todos'>;
  model: string;
  aspectRatio: string;
  resultImage: {
    src: string;
    alt: string;
  };
  referenceImages: ReferenceImage[];
  promptText: string;
}
