import React from 'react';
import type { WeeklyPlan } from '../types';
import { MenuHeaderControls } from '../components/MenuHeaderControls';
import { DateButtonsRow } from '../components/DateButtonsRow';
import { MainDishCard } from '../components/MainDishCard';
import { NextMenuSection } from '../components/NextMenuSection';
import { WeeklyScheduleCard } from '../components/WeeklyScheduleCard';
import { toDateString } from '../utils/planHelper';

interface MenuPageProps {
  plan: WeeklyPlan;
  onSelectDay: (index: number) => void;
  onOpenPeriodModal: () => void;
  onOpenPdfModal: () => void;
  onOpenPortionModal: () => void;
  onViewRecipe: () => void;
  onChangeDish: () => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  plan,
  onSelectDay,
  onOpenPeriodModal,
  onOpenPdfModal,
  onOpenPortionModal,
  onViewRecipe,
  onChangeDish
}) => {
  const selectedDay = plan.days[plan.selectedDayIndex] || plan.days[0];

  const isDemoPlan = plan.startDate === '2026-11-23';
  const todayDateStr = isDemoPlan ? '2026-11-27' : toDateString(new Date());
  const isToday = selectedDay.date === todayDateStr;

  return (
    <div className="pb-28 lg:pb-12">
      {/* Title & Top Controls (Full Width) */}
      <MenuHeaderControls
        periodLabel={plan.periodLabel}
        servings={selectedDay.servings}
        onOpenPeriodModal={onOpenPeriodModal}
        onOpenPdfModal={onOpenPdfModal}
        onOpenPortionModal={onOpenPortionModal}
      />

      {/* MOBILE-ONLY: 7 Date Buttons */}
      <div className="lg:hidden">
        <DateButtonsRow
          days={plan.days}
          selectedIndex={plan.selectedDayIndex}
          onSelectDay={onSelectDay}
        />
      </div>

      {/* DESKTOP TWO-COLUMN LAYOUT (557px + 10px + 428px = 995px) vs MOBILE VERTICAL STACK */}
      <div className="lg:flex lg:flex-row lg:items-start lg:gap-[10px]">
        {/* Left Column (557px on desktop): Main Dish Card */}
        <div className="w-full lg:w-[557px] flex-shrink-0">
          <MainDishCard
            day={selectedDay}
            isToday={isToday}
            onViewRecipe={onViewRecipe}
            onChangeDish={onChangeDish}
          />
        </div>

        {/* Right Column (428px on desktop): Weekly Schedule Card */}
        <div className="hidden lg:block lg:w-[428px] flex-shrink-0">
          <WeeklyScheduleCard
            days={plan.days}
            selectedIndex={plan.selectedDayIndex}
            onSelectDay={onSelectDay}
          />
        </div>
      </div>

      {/* MOBILE-ONLY: Next Menu Section ("Menu berikutnya") */}
      <div className="lg:hidden">
        <NextMenuSection
          days={plan.days}
          selectedIndex={plan.selectedDayIndex}
          onSelectDay={onSelectDay}
        />
      </div>
    </div>
  );
};
