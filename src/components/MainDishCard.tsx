import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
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
  const [isLaukModalOpen, setIsLaukModalOpen] = useState(false);

  let dishName = '';
  let imageSrc = '/images/ayam-kecap-desktop.jpg';
  let sideImageSrc: string | null = null;
  let sideName: string | null = null;

  if (!day.isCook) {
    dishName = 'Tidak Masak (Libur Masak / Habiskan Masakan)';
    imageSrc = '/images/dishes/libur-masak.jpg';
  } else if (day.dishType === 'single' && day.singleId) {
    const singleRecipe = RECIPES_BY_ID[day.singleId];
    dishName = singleRecipe?.name || 'Hidangan Lengkap';
    if (singleRecipe?.image) {
      imageSrc = singleRecipe.image;
    } else if (day.singleId === 'nasi-goreng-telur') {
      imageSrc = '/images/nasi-goreng-telur.jpg';
    }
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

      // In reference image: Ayam kecap & Sayur bening has the iconic desktop composite photo
      if (lauk.id === 'ayam-kecap' && sayur.id === 'sayur-bening-bayam') {
        imageSrc = '/images/ayam-kecap-desktop.jpg';
      } else if (lauk.id === 'tahu-kecap' && sayur.id === 'tumis-kangkung') {
        imageSrc = '/images/tahu-kecap-tumis-kangkung.jpg';
      } else {
        // HIGHLIGHT SAYUR AS MAIN IMAGE
        if (sayur.image && sayur.image !== '/images/ayam-kecap-desktop.jpg') {
          imageSrc = sayur.image;
        } else if (lauk.image) {
          imageSrc = lauk.image;
        }

        // SIDE BADGE SHOWS LAUK
        if (lauk.image) {
          sideImageSrc = lauk.image;
          sideName = lauk.name;
        }
      }
    } else if (lauk) {
      dishName = lauk.name;
      if (lauk.image) imageSrc = lauk.image;
    } else if (sayur) {
      dishName = sayur.name;
      if (sayur.image) imageSrc = sayur.image;
    } else {
      dishName = 'Pilih menu masakan';
    }
  }

  const tagLabel = isToday ? `Hari ini · ${day.fullDateLabel}` : day.fullDateLabel;

  return (
    <>
      <div className="px-4 lg:px-0 mb-5 lg:mb-0">
        <div className="bg-white rounded-2xl border border-[#E6DED3] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col w-full lg:w-[557px] lg:h-[460px]">
          {/* Photo Container */}
          {day.isCook ? (
            <div className="relative w-full aspect-[2/1] lg:aspect-auto lg:h-[330px] overflow-hidden bg-neutral-100 flex-shrink-0 group">
              <img
                src={imageSrc}
                alt={dishName}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
              />

              {/* Side Lauk Badge Thumbnail - CLICKABLE TO OPEN MODAL */}
              {sideImageSrc && (
                <button
                  type="button"
                  onClick={() => setIsLaukModalOpen(true)}
                  className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs hover:bg-white active:scale-95 p-1 rounded-xl shadow-md flex items-center gap-2 border border-[#E6DED3] max-w-[200px] transition cursor-pointer group/btn"
                  title={`Klik untuk melihat foto ${sideName || 'Lauk'}`}
                >
                  <div className="relative w-11 h-11 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={sideImageSrc}
                      alt={sideName || 'Lauk'}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/btn:opacity-100 flex items-center justify-center transition text-white">
                      <ZoomIn size={14} />
                    </div>
                  </div>
                  <div className="pr-2 text-left overflow-hidden">
                    <div className="flex items-center gap-1">
                      <p className="text-[10px] text-[#5E665E] font-medium leading-tight">Lauk:</p>
                      <span className="text-[9px] text-[#235235] bg-[#EAF0E8] px-1 py-0.2 rounded font-sans">Lihat</span>
                    </div>
                    <p className="text-[12px] font-semibold text-[#0D2214] truncate leading-tight mt-0.5">
                      {sideName}
                    </p>
                  </div>
                </button>
              )}
            </div>
          ) : (
            <div className="relative w-full aspect-[2/1] lg:aspect-auto lg:h-[330px] overflow-hidden bg-[#F7F2E9] flex flex-col items-center justify-center p-6 text-center flex-shrink-0">
              <img
                src="/images/dishes/libur-masak.jpg"
                alt="Hari Bebas Masak"
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply"
              />
              <div className="relative z-10 bg-white/90 backdrop-blur-xs px-6 py-4 rounded-2xl border border-[#E6DED3] shadow-sm flex flex-col items-center">
                <span className="text-3xl mb-1">🍽️</span>
                <p className="font-serif font-semibold text-[19px] text-[#0D2214]">Hari Bebas Masak</p>
                <p className="text-[12.5px] text-[#5E665E] max-w-[260px] mt-0.5 leading-snug">
                  Waktu santai makan di luar atau menghabiskan masakan sebelumnya.
                </p>
              </div>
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

      {/* POPUP / MODAL GAMBAR LAUK LEBIH BESAR */}
      {isLaukModalOpen && sideImageSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsLaukModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl overflow-hidden max-w-[460px] w-full shadow-2xl border border-[#E6DED3] animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 px-5 flex items-center justify-between border-b border-[#E6DED3]/60 bg-[#FAF7F2]">
              <div>
                <span className="text-[11px] font-sans font-semibold text-[#B95D43] uppercase tracking-wider">
                  Lauk Utama
                </span>
                <h3 className="font-serif font-bold text-[19px] text-[#0D2214] leading-tight">
                  {sideName}
                </h3>
              </div>
              <button
                onClick={() => setIsLaukModalOpen(false)}
                className="w-9 h-9 rounded-full bg-white hover:bg-[#F2ECE3] border border-[#E6DED3] flex items-center justify-center text-[#0D2214] transition cursor-pointer"
                title="Tutup"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Large Image */}
            <div className="w-full aspect-[4/3] bg-neutral-100 overflow-hidden">
              <img
                src={sideImageSrc}
                alt={sideName || 'Lauk'}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 px-5 bg-white flex items-center justify-between">
              <p className="text-[12.5px] text-[#5E665E]">
                Menu pendamping protein untuk {day.dayName}.
              </p>
              <button
                onClick={() => setIsLaukModalOpen(false)}
                className="bg-[#235235] hover:bg-[#1b432a] text-white text-[13px] font-medium py-1.5 px-4 rounded-xl transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
