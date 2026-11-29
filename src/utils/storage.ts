import type { WeeklyPlan, UserShoppingState, PlanDay } from '../types';
import {
  createRealWeeklyPlan,
  getMondayOfCurrentWeek,
  toDateString,
  formatDateLabel,
  formatPeriodLabel,
  DAY_NAMES
} from './planHelper';

const PLAN_STORAGE_KEY = 'menu_seminggu_active_plan_v1';
const SHOPPING_STORAGE_KEY = 'menu_seminggu_shopping_state_v1';
const HAS_INITIALIZED_KEY = 'menu_seminggu_has_initialized_v1';

/**
 * Synchronizes the plan dates and period with the current real week (Senin s/d Minggu),
 * preserving any customized dishes and servings chosen by the user.
 */
export function syncPlanDatesToCurrentWeek(plan: WeeklyPlan, referenceDate = new Date()): WeeklyPlan {
  const monday = getMondayOfCurrentWeek(referenceDate);
  const currentStartDateStr = toDateString(monday);

  // If already matching current week start, return as is
  if (plan.startDate === currentStartDateStr && plan.days.length === 7) {
    return plan;
  }

  // Update date metadata for each of the 7 days (Senin - Minggu)
  const days: PlanDay[] = plan.days.map((day, i) => {
    const cur = new Date(monday);
    cur.setDate(monday.getDate() + i);
    return {
      ...day,
      date: toDateString(cur),
      dayName: DAY_NAMES[cur.getDay()],
      dayNumber: cur.getDate(),
      fullDateLabel: formatDateLabel(cur),
    };
  });

  const end = new Date(monday);
  end.setDate(monday.getDate() + 6);

  const todayStr = toDateString(referenceDate);
  let selectedIndex = days.findIndex(d => d.date === todayStr);
  if (selectedIndex === -1) {
    selectedIndex = plan.selectedDayIndex >= 0 && plan.selectedDayIndex < 7 ? plan.selectedDayIndex : 0;
  }

  return {
    ...plan,
    id: `plan-${currentStartDateStr}`,
    startDate: currentStartDateStr,
    endDate: toDateString(end),
    periodLabel: formatPeriodLabel(monday, end),
    days,
    selectedDayIndex: selectedIndex,
  };
}

export function loadWeeklyPlan(): WeeklyPlan | null {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) {
      const realPlan = createRealWeeklyPlan();
      saveWeeklyPlan(realPlan);
      return realPlan;
    }
    const parsed: WeeklyPlan = JSON.parse(raw);
    const synced = syncPlanDatesToCurrentWeek(parsed);
    if (synced !== parsed) {
      saveWeeklyPlan(synced);
    }
    return synced;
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
