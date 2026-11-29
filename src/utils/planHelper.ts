import type { PlanDay, WeeklyPlan } from '../types';
import { LAUK_RECIPES, SAYUR_RECIPES, LENGKAP_RECIPES } from '../data/recipes';

export const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
export const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export function formatDateLabel(d: Date): string {
  const dayNameFull = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][d.getDay()];
  return `${dayNameFull}, ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}

export function formatPeriodLabel(start: Date, end: Date): string {
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()}–${end.getDate()} ${MONTH_NAMES[start.getMonth()]} ${start.getFullYear()}`;
  }
  return `${start.getDate()} ${MONTH_NAMES[start.getMonth()]} – ${end.getDate()} ${MONTH_NAMES[end.getMonth()]} ${end.getFullYear()}`;
}

export function toDateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Returns Monday (Senin) of the current week for a given reference date (defaults to today).
 * In Indonesian/ISO week convention, a week starts on Monday and ends on Sunday.
 */
export function getMondayOfCurrentWeek(referenceDate = new Date()): Date {
  const d = new Date(referenceDate);
  const day = d.getDay(); // 0: Minggu, 1: Senin, ..., 6: Sabtu
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

/**
 * Creates a real weekly plan automatically synchronized to the real current week (Senin s/d Minggu).
 */
export function createRealWeeklyPlan(referenceDate = new Date(), defaultServings = 2): WeeklyPlan {
  const monday = getMondayOfCurrentWeek(referenceDate);
  const startDateStr = toDateString(monday);

  const defaultDishes = [
    { isCook: true, dishType: 'combo' as const, laukId: 'telur-dadar', sayurId: 'tumis-buncis' },
    { isCook: true, dishType: 'single' as const, singleId: 'soto-ayam' },
    { isCook: true, dishType: 'combo' as const, laukId: 'tempe-orek', sayurId: 'sayur-sop' },
    { isCook: true, dishType: 'single' as const, singleId: 'bihun-goreng-sayur' },
    { isCook: true, dishType: 'combo' as const, laukId: 'ayam-kecap', sayurId: 'sayur-bening-bayam' },
    { isCook: true, dishType: 'single' as const, singleId: 'nasi-goreng-telur' },
    { isCook: true, dishType: 'combo' as const, laukId: 'tahu-kecap', sayurId: 'tumis-kangkung' },
  ];

  const days: PlanDay[] = [];
  for (let i = 0; i < 7; i++) {
    const cur = new Date(monday);
    cur.setDate(monday.getDate() + i);

    const dayName = DAY_NAMES[cur.getDay()];
    const dateStr = toDateString(cur);
    const dish = defaultDishes[i];

    days.push({
      date: dateStr,
      dayName,
      dayNumber: cur.getDate(),
      fullDateLabel: formatDateLabel(cur),
      servings: defaultServings,
      ...dish
    });
  }

  const end = new Date(monday);
  end.setDate(monday.getDate() + 6);

  const todayStr = toDateString(new Date());
  let selectedIndex = days.findIndex(d => d.date === todayStr);
  if (selectedIndex === -1) selectedIndex = 0;

  return {
    id: `plan-${startDateStr}`,
    startDate: startDateStr,
    endDate: toDateString(end),
    periodLabel: formatPeriodLabel(monday, end),
    defaultServings,
    days,
    selectedDayIndex: selectedIndex
  };
}

/**
 * Creates the exact reference demo plan matching the desktop & mobile screenshot:
 * Periode: 23–29 November 2026, 2 porsi
 * Sen 23 — Telur dadar & tumis buncis
 * Sel 24 — Soto ayam
 * Rab 25 — Tempe orek & sayur sop
 * Kam 26 — Bihun goreng sayur
 * Jum 27 — Ayam kecap & sayur bening (Terpilih)
 * Sab 28 — Nasi goreng telur
 * Min 29 — Tahu kecap & tumis kangkung
 */
export function createReferenceDemoPlan(): WeeklyPlan {
  const days: PlanDay[] = [
    {
      date: '2026-11-23',
      dayName: 'Sen',
      dayNumber: 23,
      fullDateLabel: 'Senin, 23 November',
      servings: 2,
      isCook: true,
      dishType: 'combo',
      laukId: 'telur-dadar',
      sayurId: 'tumis-buncis'
    },
    {
      date: '2026-11-24',
      dayName: 'Sel',
      dayNumber: 24,
      fullDateLabel: 'Selasa, 24 November',
      servings: 2,
      isCook: true,
      dishType: 'single',
      singleId: 'soto-ayam'
    },
    {
      date: '2026-11-25',
      dayName: 'Rab',
      dayNumber: 25,
      fullDateLabel: 'Rabu, 25 November',
      servings: 2,
      isCook: true,
      dishType: 'combo',
      laukId: 'tempe-orek',
      sayurId: 'sayur-sop'
    },
    {
      date: '2026-11-26',
      dayName: 'Kam',
      dayNumber: 26,
      fullDateLabel: 'Kamis, 26 November',
      servings: 2,
      isCook: true,
      dishType: 'single',
      singleId: 'bihun-goreng-sayur'
    },
    {
      date: '2026-11-27',
      dayName: 'Jum',
      dayNumber: 27,
      fullDateLabel: 'Jumat, 27 November',
      servings: 2,
      isCook: true,
      dishType: 'combo',
      laukId: 'ayam-kecap',
      sayurId: 'sayur-bening-bayam'
    },
    {
      date: '2026-11-28',
      dayName: 'Sab',
      dayNumber: 28,
      fullDateLabel: 'Sabtu, 28 November',
      servings: 2,
      isCook: true,
      dishType: 'single',
      singleId: 'nasi-goreng-telur'
    },
    {
      date: '2026-11-29',
      dayName: 'Min',
      dayNumber: 29,
      fullDateLabel: 'Minggu, 29 November',
      servings: 2,
      isCook: true,
      dishType: 'combo',
      laukId: 'tahu-kecap',
      sayurId: 'tumis-kangkung'
    }
  ];

  return {
    id: 'demo-plan-2026-11-23',
    startDate: '2026-11-23',
    endDate: '2026-11-29',
    periodLabel: '23–29 November 2026',
    defaultServings: 2,
    days,
    selectedDayIndex: 4 // Index 4 is Friday 27
  };
}

export function generateWeeklyPlan(startDateStr: string, defaultServings = 2): WeeklyPlan {
  const parts = startDateStr.split('-').map(Number);
  const start = new Date(parts[0], parts[1] - 1, parts[2]);

  const days: PlanDay[] = [];
  const usedLauk: string[] = [];
  const usedSayur: string[] = [];
  const usedLengkap: string[] = [];

  for (let i = 0; i < 7; i++) {
    const cur = new Date(start);
    cur.setDate(start.getDate() + i);

    const dayName = DAY_NAMES[cur.getDay()];
    const dateStr = toDateString(cur);

    const isSingle = i === 1 || i === 3 || i === 5;

    if (isSingle) {
      const avail = LENGKAP_RECIPES.filter(r => !usedLengkap.includes(r.id));
      const pool = avail.length > 0 ? avail : LENGKAP_RECIPES;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      usedLengkap.push(chosen.id);

      days.push({
        date: dateStr,
        dayName,
        dayNumber: cur.getDate(),
        fullDateLabel: formatDateLabel(cur),
        servings: defaultServings,
        isCook: true,
        dishType: 'single',
        singleId: chosen.id
      });
    } else {
      const availLauk = LAUK_RECIPES.filter(r => !usedLauk.slice(-3).includes(r.id));
      const poolLauk = availLauk.length > 0 ? availLauk : LAUK_RECIPES;
      const chosenLauk = poolLauk[Math.floor(Math.random() * poolLauk.length)];
      usedLauk.push(chosenLauk.id);

      const availSayur = SAYUR_RECIPES.filter(r => !usedSayur.slice(-3).includes(r.id));
      const poolSayur = availSayur.length > 0 ? availSayur : SAYUR_RECIPES;
      const chosenSayur = poolSayur[Math.floor(Math.random() * poolSayur.length)];
      usedSayur.push(chosenSayur.id);

      days.push({
        date: dateStr,
        dayName,
        dayNumber: cur.getDate(),
        fullDateLabel: formatDateLabel(cur),
        servings: defaultServings,
        isCook: true,
        dishType: 'combo',
        laukId: chosenLauk.id,
        sayurId: chosenSayur.id
      });
    }
  }

  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const todayStr = toDateString(new Date());
  let selectedIndex = days.findIndex(d => d.date === todayStr);
  if (selectedIndex === -1) selectedIndex = 0;

  return {
    id: `plan-${startDateStr}`,
    startDate: startDateStr,
    endDate: toDateString(end),
    periodLabel: formatPeriodLabel(start, end),
    defaultServings,
    days,
    selectedDayIndex: selectedIndex
  };
}
