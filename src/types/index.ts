export type DishCategory = 'lauk' | 'sayur' | 'lengkap';

export type IngredientCategory = 'sayur_buah' | 'lauk_protein' | 'bumbu_dapur';

export interface RecipeIngredient {
  id: string;            // Standardized ID (e.g. 'wortel', 'ayam', 'telur')
  name: string;          // Display name (e.g. 'Wortel', 'Daging ayam')
  amount: number;        // Base amount for defaultServings
  unit: string;          // Standardized unit (e.g. 'buah', 'gram', 'butir', 'ikat')
  category: IngredientCategory;
  isNotes?: boolean;     // For "secukupnya" / optional notes
}

export interface Recipe {
  id: string;
  name: string;
  category: DishCategory;
  defaultServings: number;
  ingredients: RecipeIngredient[];
  steps: string[];
  image?: string;
  description?: string;
  isCustom?: boolean;
}

export interface PlanDay {
  date: string;          // YYYY-MM-DD
  dayName: string;       // 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'
  dayNumber: number;     // e.g. 23, 27
  fullDateLabel: string; // e.g. 'Jumat, 27 November'
  servings: number;
  isCook: boolean;       // false if "Tidak masak"
  dishType: 'combo' | 'single' | 'none'; // combo = lauk + sayur, single = hidangan lengkap
  laukId?: string;
  sayurId?: string;
  singleId?: string;
}

export interface WeeklyPlan {
  id: string;
  startDate: string;     // YYYY-MM-DD
  endDate: string;       // YYYY-MM-DD
  periodLabel: string;   // e.g. '23–29 November 2026'
  defaultServings: number;
  days: PlanDay[];
  selectedDayIndex: number; // 0 to 6
}

export interface CustomShoppingItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: IngredientCategory;
  isBought: boolean;
}

export interface AggregatedShoppingItem {
  ingredientId: string;
  name: string;
  unit: string;
  category: IngredientCategory;
  neededAmount: number;
  stockAmount: number;
  boughtAmount: number;
  remainingToBuy: number; // max(0, needed - stock - bought)
  isCompleted: boolean;   // remainingToBuy === 0
  sources: {
    dayLabel: string;
    recipeName: string;
    amount: number;
  }[];
  isCustom?: boolean;
  customId?: string;
}

export interface UserShoppingState {
  stock: Record<string, number>;        // ingredientId -> quantity in home stock
  bought: Record<string, number>;       // ingredientId -> quantity bought
  customItems: CustomShoppingItem[];
}
