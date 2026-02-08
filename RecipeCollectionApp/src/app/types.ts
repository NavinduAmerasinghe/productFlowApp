export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  scalable: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  servings: number;
  prepTime: string;
  cookTime: string;
  category: string;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[];
  isFavorite: boolean;
  dateAdded: number;
}

export interface Collection {
  id: string;
  name: string;
  recipeIds: string[];
  dateCreated: number;
}

export interface ShoppingListItem {
  name: string;
  quantity: number;
  unit: string;
  scalable: boolean;
  recipeIds: string[];
}
