import React from 'react';
import type { PlanDay } from '../types';
import { RECIPES_BY_ID } from '../data/recipes';

interface WeeklyScheduleCardProps {
  days: PlanDay[];
  selectedIndex: number;
  onSelectDay: (index: number) => void;
}

export const WeeklyScheduleCard: React.FC<WeeklyScheduleCardProps> = ({
  days,
  selectedIndex,
  onSelectDay
}) => {
  return (
    <div className="w-full lg:w-[428px] lg:h-[460px] bg-white rounded-2xl border border-[#E6DED3] px-4 py-3.5 lg:px-5 lg:py-4 shadow-xs flex flex-col justify-between">
      {/* Title */}
      <h2 className="font-serif font-bold text-[22px] text-[#0D2214] mb-2 leading-tight tracking-tight">
        Jadwal seminggu
      </h2>

      {/* 7 Rows */}
      <div className="divide-y divide-[#EFE8DC] flex-1 flex flex-col justify-between">
        {days.map((day, idx) => {
          const isSelected = idx === selectedIndex;

          let dishName = '';
          if (!day.isCook) {
            dishName = 'Tidak masak (libur masak)';
          } else if (day.dishType === 'single' && day.singleId) {
            const single = RECIPES_BY_ID[day.singleId];
            dishName = single?.name || 'Hidangan Lengkap';
          } else {
            const lauk = day.laukId ? RECIPES_BY_ID[day.laukId] : null;
            const sayur = day.sayurId ? RECIPES_BY_ID[day.sayurId] : null;

            if (lauk && sayur) {
              const cleanSayur = sayur.name
                .toLowerCase()
                .replace('sayur ', '')
                .replace(' segar', '')
                .replace(' jakarta', '')
                .replace(' gurih', '');
              dishName = `${lauk.name} & ${cleanSayur}`;
            } else if (lauk) {
              dishName = lauk.name;
            } else if (sayur) {
              dishName = sayur.name;
            } else {
              dishName = 'Pilih masakan';
            }
          }

          return (
            <button
              key={day.date}
              onClick={() => onSelectDay(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDay(idx);
                }
              }}
              className={`w-full flex items-center px-2.5 py-1.5 rounded-xl transition duration-150 text-left cursor-pointer group ${
                isSelected
                  ? 'bg-[#DFE3C8] shadow-xs'
                  : 'hover:bg-[#FAF6EF]'
              }`}
              aria-label={`Pilih menu ${day.fullDateLabel}: ${dishName}`}
              aria-current={isSelected ? 'date' : undefined}
            >
              {/* Day & Date Dark Green Pill */}
              <div className="w-[42px] h-[38px] rounded-lg bg-[#26482d] text-white flex flex-col items-center justify-center flex-shrink-0 mr-3 shadow-xs">
                <span className="text-[10px] leading-tight text-white/90 font-sans">
                  {day.dayName}
                </span>
                <span className="text-[13px] font-sans font-bold leading-tight text-white mt-0.5">
                  {day.dayNumber}
                </span>
              </div>

              {/* Vertical Divider */}
              <div className="w-[1px] h-6 bg-[#D5CCC0] mr-3.5 flex-shrink-0" />

              {/* Dish Name */}
              <div className="flex-1 min-w-0 pr-1">
                <span className="font-sans font-medium text-[14px] text-[#0D2214] block leading-snug truncate">
                  {dishName}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
