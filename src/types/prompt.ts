export type CategoryId =
  | 'todos'
  | 'profissional'
  | 'dia-a-dia'
  | 'produtos'
  | 'editorial';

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
  summary: string;
  model: string;
  aspectRatio: string;
  resultImage: {
    src: string;
    alt: string;
  };
  referenceImages: ReferenceImage[];
  promptText: string;
}
