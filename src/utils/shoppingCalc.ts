import type { WeeklyPlan, UserShoppingState, AggregatedShoppingItem, IngredientCategory } from '../types';
import { RECIPES_BY_ID } from '../data/recipes';

export interface CategoryShoppingGroup {
  category: IngredientCategory;
  categoryName: string;
  items: AggregatedShoppingItem[];
}

export const CATEGORY_LABELS: Record<IngredientCategory, string> = {
  sayur_buah: 'Sayur & Buah',
  lauk_protein: 'Lauk & Protein',
  bumbu_dapur: 'Bumbu & Bahan Dapur'
};

export function calculateShoppingList(
  plan: WeeklyPlan | null,
  shoppingState: UserShoppingState
): AggregatedShoppingItem[] {
  if (!plan) return [];

  const map = new Map<string, {
    name: string;
    unit: string;
    category: IngredientCategory;
    neededAmount: number;
    sources: { dayLabel: string; recipeName: string; amount: number }[];
  }>();

  for (const day of plan.days) {
    if (!day.isCook) continue;

    const recipesToProcess: string[] = [];
    if (day.dishType === 'combo') {
      if (day.laukId) recipesToProcess.push(day.laukId);
      if (day.sayurId) recipesToProcess.push(day.sayurId);
    } else if (day.dishType === 'single') {
      if (day.singleId) recipesToProcess.push(day.singleId);
    }

    for (const recipeId of recipesToProcess) {
      const recipe = RECIPES_BY_ID[recipeId];
      if (!recipe) continue;

      const scale = day.servings / recipe.defaultServings;

      for (const ing of recipe.ingredients) {
        const scaledAmount = Number((ing.amount * scale).toFixed(1));

        if (!map.has(ing.id)) {
          map.set(ing.id, {
            name: ing.name,
            unit: ing.unit,
            category: ing.category,
            neededAmount: 0,
            sources: []
          });
        }

        const entry = map.get(ing.id)!;
        entry.neededAmount = Number((entry.neededAmount + scaledAmount).toFixed(1));
        entry.sources.push({
          dayLabel: day.fullDateLabel,
          recipeName: recipe.name,
          amount: scaledAmount
        });
      }
    }
  }

  const items: AggregatedShoppingItem[] = [];

  for (const [id, data] of map.entries()) {
    const stockAmount = shoppingState.stock[id] || 0;
    const boughtAmount = shoppingState.bought[id] || 0;
    const remainingToBuy = Math.max(0, Number((data.neededAmount - stockAmount - boughtAmount).toFixed(1)));

    items.push({
      ingredientId: id,
      name: data.name,
      unit: data.unit,
      category: data.category,
      neededAmount: data.neededAmount,
      stockAmount,
      boughtAmount,
      remainingToBuy,
      isCompleted: remainingToBuy === 0,
      sources: data.sources
    });
  }

  for (const custom of shoppingState.customItems) {
    const remainingToBuy = custom.isBought ? 0 : custom.amount;
    items.push({
      ingredientId: `custom-${custom.id}`,
      name: custom.name,
      unit: custom.unit,
      category: custom.category,
      neededAmount: custom.amount,
      stockAmount: 0,
      boughtAmount: custom.isBought ? custom.amount : 0,
      remainingToBuy,
      isCompleted: custom.isBought,
      sources: [{ dayLabel: 'Tambahan sendiri', recipeName: 'Item Khusus', amount: custom.amount }],
      isCustom: true,
      customId: custom.id
    });
  }

  return items;
}

export function groupShoppingItems(items: AggregatedShoppingItem[]): CategoryShoppingGroup[] {
  const categories: IngredientCategory[] = ['sayur_buah', 'lauk_protein', 'bumbu_dapur'];

  return categories.map(cat => ({
    category: cat,
    categoryName: CATEGORY_LABELS[cat],
    items: items.filter(i => i.category === cat)
  })).filter(g => g.items.length > 0);
}
