import type { Recipe } from '../types';

export const CUSTOM_RECIPES_STORAGE_KEY = 'menu_seminggu_custom_recipes_v1';

export function loadCustomRecipes(): Recipe[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_RECIPES_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load custom recipes from localStorage', e);
    return [];
  }
}

export function saveCustomRecipe(recipe: Recipe): Recipe[] {
  try {
    const current = loadCustomRecipes();
    const existingIndex = current.findIndex(r => r.id === recipe.id);
    let updated: Recipe[];
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = recipe;
    } else {
      updated = [recipe, ...current];
    }
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save custom recipe to localStorage', e);
    return loadCustomRecipes();
  }
}

export function deleteCustomRecipe(recipeId: string): Recipe[] {
  try {
    const current = loadCustomRecipes();
    const updated = current.filter(r => r.id !== recipeId);
    localStorage.setItem(CUSTOM_RECIPES_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete custom recipe from localStorage', e);
    return loadCustomRecipes();
  }
}

export function getCustomRecipeById(id: string): Recipe | undefined {
  const list = loadCustomRecipes();
  return list.find(r => r.id === id);
}
