import type { WeeklyPlan, UserShoppingState } from '../types';
import { createReferenceDemoPlan } from './planHelper';

const PLAN_STORAGE_KEY = 'menu_seminggu_active_plan_v1';
const SHOPPING_STORAGE_KEY = 'menu_seminggu_shopping_state_v1';
const HAS_INITIALIZED_KEY = 'menu_seminggu_has_initialized_v1';

export function loadWeeklyPlan(): WeeklyPlan | null {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) {
      const demoPlan = createReferenceDemoPlan();
      saveWeeklyPlan(demoPlan);
      return demoPlan;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load plan from localStorage', e);
    return null;
  }
}

export function saveWeeklyPlan(plan: WeeklyPlan): void {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
    localStorage.setItem(HAS_INITIALIZED_KEY, 'true');
  } catch (e) {
    console.error('Failed to save plan to localStorage', e);
  }
}

export function loadShoppingState(): UserShoppingState {
  try {
    const raw = localStorage.getItem(SHOPPING_STORAGE_KEY);
    if (!raw) {
      return {
        stock: {},
        bought: {},
        customItems: []
      };
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load shopping state', e);
    return { stock: {}, bought: {}, customItems: [] };
  }
}

export function saveShoppingState(state: UserShoppingState): void {
  try {
    localStorage.setItem(SHOPPING_STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save shopping state', e);
  }
}

export function resetAllData(): void {
  localStorage.removeItem(PLAN_STORAGE_KEY);
  localStorage.removeItem(SHOPPING_STORAGE_KEY);
}
