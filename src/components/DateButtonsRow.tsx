import React from 'react';
import type { PlanDay } from '../types';

interface DateButtonsRowProps {
  days: PlanDay[];
  selectedIndex: number;
  onSelectDay: (index: number) => void;
}

export const DateButtonsRow: React.FC<DateButtonsRowProps> = ({
  days,
  selectedIndex,
  onSelectDay
}) => {
  return (
    <div className="px-4 mb-4">
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day, idx) => {
          const isSelected = idx === selectedIndex;

          return (
            <button
              key={day.date}
              onClick={() => onSelectDay(idx)}
              className={`flex flex-col items-center justify-center py-2 px-0.5 rounded-xl transition duration-150 active:scale-95 ${
                isSelected
                  ? 'bg-[#235235] text-white shadow-sm border border-[#235235]'
                  : 'bg-[#FAF5ED] text-[#1D2A20] border border-[#E8DFD3] hover:bg-white'
              }`}
            >
              <span
                className={`text-[11.5px] leading-tight font-sans ${
                  isSelected ? 'text-white/90 font-medium' : 'text-[#4A4E49]'
                }`}
              >
                {day.dayName}
              </span>
              <span
                className={`text-[14px] leading-tight font-sans font-semibold mt-0.5 ${
                  isSelected ? 'text-white' : 'text-[#0D2214]'
                }`}
              >
                {day.dayNumber}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
