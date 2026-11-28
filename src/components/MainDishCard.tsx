import React from 'react';
import type { PlanDay } from '../types';
import { RECIPES_BY_ID } from '../data/recipes';

interface MainDishCardProps {
  day: PlanDay;
  isToday: boolean;
  onViewRecipe: () => void;
  onChangeDish: () => void;
}

export const MainDishCard: React.FC<MainDishCardProps> = ({
  day,
  isToday,
  onViewRecipe,
  onChangeDish
}) => {
  let dishName = '';
  let imageSrc = '/images/ayam-kecap-desktop.jpg';

  if (!day.isCook) {
    dishName = 'Tidak Masak (Libur Masak / Habiskan Masakan)';
  } else if (day.dishType === 'single' && day.singleId) {
    const singleRecipe = RECIPES_BY_ID[day.singleId];
    dishName = singleRecipe?.name || 'Hidangan Lengkap';
    if (singleRecipe?.image) imageSrc = singleRecipe.image;
    else if (day.singleId === 'nasi-goreng-telur') imageSrc = '/images/nasi-goreng-telur.jpg';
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
      if (lauk.id === 'ayam-kecap') {
        imageSrc = '/images/ayam-kecap-desktop.jpg';
      } else if (lauk.id === 'tahu-kecap') {
        imageSrc = '/images/tahu-kecap-tumis-kangkung.jpg';
      } else if (lauk.image) {
        imageSrc = lauk.image;
      }
    } else if (lauk) {
      dishName = lauk.name;
      if (lauk.image) imageSrc = lauk.image;
    } else if (sayur) {
      dishName = sayur.name;
    } else {
      dishName = 'Pilih menu masakan';
    }
  }

  const tagLabel = isToday ? `Hari ini · ${day.fullDateLabel}` : day.fullDateLabel;

  return (
    <div className="px-4 lg:px-0 mb-5 lg:mb-0">
      <div className="bg-white rounded-2xl border border-[#E6DED3] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col w-full lg:w-[557px] lg:h-[460px]">
        {/* Photo Container */}
        {day.isCook ? (
          <div className="w-full aspect-[2/1] lg:aspect-auto lg:h-[330px] overflow-hidden bg-neutral-100 flex-shrink-0">
            <img
              src={imageSrc}
              alt={dishName}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-102"
            />
          </div>
        ) : (
          <div className="w-full aspect-[2/1] lg:aspect-auto lg:h-[330px] bg-[#F7F2E9] flex flex-col items-center justify-center p-6 text-center flex-shrink-0">
            <span className="text-4xl mb-2">🍽️</span>
            <p className="font-serif font-semibold text-[19px] text-[#0D2214]">Hari Bebas Masak</p>
            <p className="text-[13px] text-[#5E665E] max-w-[280px] mt-1">
              Waktu santai makan di luar atau menghabiskan masakan sebelumnya.
            </p>
          </div>
        )}

        {/* Content Details */}
        <div className="p-4 pt-3.5 pb-4 lg:px-5 lg:py-3.5 flex-1 flex flex-col justify-between">
          <div>
            {/* Terracotta Tag */}
            <div className="lg:hidden inline-block bg-[#B95D43] text-white text-[11px] font-sans font-medium px-2.5 py-0.5 rounded-full mb-1.5">
              {tagLabel}
            </div>
            <div className="hidden lg:block text-[#B95D43] text-[13px] font-sans font-medium mb-1">
              {tagLabel}
            </div>

            {/* Dish Title */}
            <h2 className="font-serif font-bold text-[22px] lg:text-[25px] leading-[1.2] text-[#0D2214] mb-3 lg:mb-3">
              {dishName}
            </h2>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 lg:flex lg:items-center lg:gap-3">
            <button
              onClick={onViewRecipe}
              disabled={!day.isCook}
              className="w-full lg:w-auto bg-[#235235] hover:bg-[#1b432a] active:scale-95 disabled:opacity-50 text-white font-sans font-medium text-[13.5px] lg:text-[14px] py-2 px-6 rounded-xl transition shadow-sm text-center cursor-pointer"
            >
              Lihat resep
            </button>

            <button
              onClick={onChangeDish}
              className="w-full lg:w-auto bg-white hover:bg-[#FAF5ED] active:scale-95 border border-[#235235] text-[#0D2214] font-sans font-medium text-[13.5px] lg:text-[14px] py-2 px-6 rounded-xl transition text-center cursor-pointer"
            >
              Ganti lauk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
