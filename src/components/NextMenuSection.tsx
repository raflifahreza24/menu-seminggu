import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { PlanDay } from '../types';
import { RECIPES_BY_ID } from '../data/recipes';

interface NextMenuSectionProps {
  days: PlanDay[];
  selectedIndex: number;
  onSelectDay: (index: number) => void;
}

export const NextMenuSection: React.FC<NextMenuSectionProps> = ({
  days,
  selectedIndex,
  onSelectDay
}) => {
  const upcomingDays = days.slice(selectedIndex + 1);

  if (upcomingDays.length === 0) {
    return null;
  }

  return (
    <div className="px-4 mb-20">
      <h2 className="font-serif font-bold text-[20px] text-[#0D2214] mb-3 tracking-tight">
        Menu berikutnya
      </h2>

      <div className="flex flex-col gap-2.5">
        {upcomingDays.map((day, offset) => {
          const actualIndex = selectedIndex + 1 + offset;

          let dishName = '';
          let imageSrc = '/images/ayam-kecap-sayur-bening.jpg';

          if (!day.isCook) {
            dishName = 'Hari Bebas Masak';
            imageSrc = '/images/dishes/libur-masak.jpg';
          } else if (day.dishType === 'single' && day.singleId) {
            const single = RECIPES_BY_ID[day.singleId];
            dishName = single?.name || 'Hidangan Lengkap';
            if (single?.image) imageSrc = single.image;
            else if (day.singleId === 'nasi-goreng-telur') imageSrc = '/images/nasi-goreng-telur.jpg';
          } else {
            const lauk = day.laukId ? RECIPES_BY_ID[day.laukId] : null;
            const sayur = day.sayurId ? RECIPES_BY_ID[day.sayurId] : null;
            if (lauk && sayur) {
              if (lauk.id === 'ayam-kecap' && sayur.id === 'sayur-bening-bayam') {
                dishName = 'Ayam kecap & sayur bening';
                imageSrc = '/images/ayam-kecap-sayur-bening.jpg';
              } else {
                dishName = `${sayur.name} & ${lauk.name.toLowerCase()}`;
                if (sayur.image && sayur.image !== '/images/ayam-kecap-desktop.jpg') {
                  imageSrc = sayur.image;
                } else if (lauk.image) {
                  imageSrc = lauk.image;
                }
              }
            } else if (lauk) {
              dishName = lauk.name;
              if (lauk.image) imageSrc = lauk.image;
            } else {
              dishName = 'Pilih menu masakan';
            }
          }

          return (
            <button
              key={day.date}
              onClick={() => {
                onSelectDay(actualIndex);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left bg-white border border-[#E6DED3] rounded-2xl p-2.5 flex items-center gap-3 hover:border-[#D0C5B7] active:scale-[0.99] transition shadow-[0_1px_3px_rgba(0,0,0,0.02)] group"
            >
              <div className="w-[100px] h-[64px] rounded-lg overflow-hidden flex-shrink-0 bg-neutral-100">
                <img
                  src={imageSrc}
                  alt={dishName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>

              <div className="flex-1 min-w-0 pr-1">
                <span className="block text-[12px] font-sans font-medium text-[#B95D43] leading-tight mb-0.5">
                  {day.fullDateLabel}
                </span>
                <span className="block font-serif font-semibold text-[15px] text-[#0D2214] leading-snug truncate">
                  {dishName}
                </span>
              </div>

              <div className="flex-shrink-0 text-[#5E665E] pr-1">
                <ChevronRight className="w-4 h-4 text-[#5E665E] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
