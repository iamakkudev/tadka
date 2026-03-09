export interface Recipe {
  id: string;
  title: string;
  slug: string;
  description: string;
  ingredients: string[];
  steps: string[];
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}
