export type Style = '乡村/深色' | '明亮/现代' | '社交媒体';

export interface Dish {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  originalImageUrl?: string;
  isGenerating: boolean;
  isEditing: boolean;
}