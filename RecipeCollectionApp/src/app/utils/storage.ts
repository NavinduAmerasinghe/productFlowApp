import { Recipe, Collection } from '../types';

const STORAGE_KEYS = {
  RECIPES: 'recipeApp_recipes',
  COLLECTIONS: 'recipeApp_collections',
};

export const storage = {
  // Recipes
  getRecipes: (): Recipe[] => {
    const data = localStorage.getItem(STORAGE_KEYS.RECIPES);
    return data ? JSON.parse(data) : [];
  },

  saveRecipes: (recipes: Recipe[]): void => {
    localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(recipes));
  },

  addRecipe: (recipe: Recipe): void => {
    const recipes = storage.getRecipes();
    recipes.push(recipe);
    storage.saveRecipes(recipes);
  },

  updateRecipe: (id: string, updatedRecipe: Recipe): void => {
    const recipes = storage.getRecipes();
    const index = recipes.findIndex(r => r.id === id);
    if (index !== -1) {
      recipes[index] = updatedRecipe;
      storage.saveRecipes(recipes);
    }
  },

  deleteRecipe: (id: string): void => {
    const recipes = storage.getRecipes().filter(r => r.id !== id);
    storage.saveRecipes(recipes);
  },

  // Collections
  getCollections: (): Collection[] => {
    const data = localStorage.getItem(STORAGE_KEYS.COLLECTIONS);
    return data ? JSON.parse(data) : [];
  },

  saveCollections: (collections: Collection[]): void => {
    localStorage.setItem(STORAGE_KEYS.COLLECTIONS, JSON.stringify(collections));
  },

  addCollection: (collection: Collection): void => {
    const collections = storage.getCollections();
    collections.push(collection);
    storage.saveCollections(collections);
  },

  updateCollection: (id: string, updatedCollection: Collection): void => {
    const collections = storage.getCollections();
    const index = collections.findIndex(c => c.id === id);
    if (index !== -1) {
      collections[index] = updatedCollection;
      storage.saveCollections(collections);
    }
  },

  deleteCollection: (id: string): void => {
    const collections = storage.getCollections().filter(c => c.id !== id);
    storage.saveCollections(collections);
  },
};
