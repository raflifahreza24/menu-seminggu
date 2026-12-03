import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import type { PlanDay } from '../types';
import { RECIPES_BY_ID } from '../data/recipes';

interface MainDishCardProps {
  day: PlanDay;
  isToday: boolean;
  onViewRecipe: () => void;
  onChangeDish: () => void;
}

interface ImageModalState {
  image: string;
  name: string;
  categoryLabel: string;
  description?: string;
}

export const MainDishCard: React.FC<MainDishCardProps> = ({
  day,
  isToday,
  onViewRecipe,
  onChangeDish
}) => {
  const [modalData, setModalData] = useState<ImageModalState | null>(null);

  // Close modal on Escape key & prevent body scroll on mobile
  useEffect(() => {
    if (!modalData) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalData(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalData]);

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
    imageSrc = singleRecipe?.image || '';
  } else {
    const lauk = day.laukId ? RECIPES_BY_ID[day.laukId] : null;
    const sayur = day.sayurId ? RECIPES_BY_ID[day.sayurId] : null;

    if (lauk && sayur) {
      dishName = `${sayur.name} & ${lauk.name.toLowerCase()}`;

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

  const handleOpenMainImageModal = () => {
    if (!imageSrc) return;
    setModalData({
      image: imageSrc,
      name: dishName,
      categoryLabel: day.dishType === 'single'
        ? 'Hidangan Lengkap'
        : (day.sayurId && day.laukId ? 'Menu Utama (Sayur)' : 'Menu Masakan'),
      description: `Menu masakan untuk hari ${day.dayName}, ${day.fullDateLabel}.`
    });
  };

  const handleOpenSideImageModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!sideImageSrc) return;
    setModalData({
      image: sideImageSrc,
      name: sideName || 'Lauk Utama',
      categoryLabel: 'Lauk Pendamping',
      description: `Menu pendamping protein untuk hari ${day.dayName}.`
    });
  };

  return (
    <>
      <div className="px-4 lg:px-0 mb-5 lg:mb-0">
        <div className="bg-white rounded-2xl border border-[#E6DED3] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col w-full lg:w-[557px] lg:min-h-[460px] lg:h-auto">
          {/* Photo Container */}
          {day.isCook ? (
            <div
              onClick={handleOpenMainImageModal}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenMainImageModal();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Perbesar foto ${dishName}`}
              className="relative w-full aspect-[2/1] lg:aspect-auto lg:h-[330px] overflow-hidden bg-[#FAF5ED] flex-shrink-0 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#235235] focus:ring-inset"
            >
              {imageSrc ? (
                <>
                  <img
                    src={imageSrc}
                    alt={dishName}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                  {/* Zoom Indicator: gently visible on mobile, smooth hover on desktop */}
                  <div className="absolute top-2.5 right-2.5 z-10 pointer-events-none">
                    <span className="bg-black/50 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 text-white backdrop-blur-xs text-[11px] font-medium py-1 px-2.5 rounded-full shadow-md flex items-center gap-1 border border-white/20">
                      <ZoomIn size={12} />
                      <span className="hidden xs:inline sm:inline">Lihat foto</span>
                    </span>
                  </div>

                  {/* Desktop Center Zoom Badge on Hover */}
                  <div className="hidden sm:flex absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-200 pointer-events-none items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/95 text-[#0D2214] backdrop-blur-xs text-[12.5px] font-medium py-1.5 px-4 rounded-full shadow-lg flex items-center gap-1.5 border border-[#E6DED3]">
                      <ZoomIn size={14} className="text-[#235235]" />
                      Lihat foto
                    </span>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-[#F4EFE6] flex flex-col items-center justify-center p-6 text-center border-b border-[#E6DED3]">
                  <span className="text-4xl mb-2">🍲</span>
                  <p className="font-serif font-bold text-[20px] text-[#0D2214]">
                    {dishName}
                  </p>
                  <p className="text-[12.5px] text-[#5E665E] max-w-[280px] mt-1 leading-snug">
                    Menu Hidangan Lengkap
                  </p>
                </div>
              )}

              {/* Side Lauk Badge Thumbnail - CLICKABLE TO OPEN MODAL */}
              {sideImageSrc && (
                <button
                  type="button"
                  onClick={handleOpenSideImageModal}
                  className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs hover:bg-white active:scale-95 p-1 rounded-xl shadow-md flex items-center gap-2 border border-[#E6DED3] max-w-[200px] transition cursor-pointer group/btn z-10"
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
            <div
              onClick={handleOpenMainImageModal}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenMainImageModal();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Perbesar foto ${dishName}`}
              className="relative w-full aspect-[2/1] lg:aspect-auto lg:h-[300px] overflow-hidden bg-[#F7F2E9] flex flex-col items-center justify-center p-6 text-center flex-shrink-0 cursor-pointer group"
            >
              <img
                src="/images/dishes/libur-masak.jpg"
                alt="Hari Bebas Masak"
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply group-hover:scale-102 transition-transform duration-300"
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
          <div className="p-4 pt-3.5 pb-4 lg:px-5 lg:pt-3.5 lg:pb-5 flex-1 flex flex-col justify-between gap-3">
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
            <div data-tour="dish-actions" className="grid grid-cols-2 gap-2.5 lg:flex lg:items-center lg:gap-3">
              <button
                onClick={onViewRecipe}
                disabled={!day.isCook}
                className="w-full lg:w-auto bg-[#235235] hover:bg-[#1b432a] active:scale-95 disabled:opacity-50 text-white font-sans font-medium text-[13px] lg:text-[14px] py-2 px-5 rounded-xl transition shadow-sm text-center cursor-pointer"
              >
                Lihat resep
              </button>

              <button
                onClick={onChangeDish}
                className="w-full lg:w-auto bg-white hover:bg-[#FAF5ED] active:scale-95 border border-[#235235] text-[#0D2214] font-sans font-medium text-[12px] sm:text-[13px] lg:text-[14px] py-2 px-3 sm:px-5 rounded-xl transition text-center cursor-pointer whitespace-nowrap"
              >
                Ganti sayur dan lauk
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP / MODAL DETAIL GAMBAR & NAMA MENU (RESPONSIF MOBILE & DESKTOP) */}
      {modalData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setModalData(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-title"
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden max-w-[500px] w-full shadow-2xl border border-[#E6DED3] animate-scale-up flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-3.5 px-4 sm:p-4 sm:px-5 flex items-center justify-between border-b border-[#E6DED3]/70 bg-[#FAF7F2]">
              <div className="pr-2 min-w-0 flex-1">
                <span className="inline-block text-[10.5px] sm:text-[11px] font-sans font-semibold text-[#B95D43] uppercase tracking-wider mb-0.5">
                  {modalData.categoryLabel}
                </span>
                <h3
                  id="image-modal-title"
                  className="font-serif font-bold text-[18px] sm:text-[20px] text-[#0D2214] leading-tight truncate sm:whitespace-normal"
                >
                  {modalData.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalData(null)}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-[#F2ECE3] active:scale-90 border border-[#E6DED3] flex items-center justify-center text-[#0D2214] transition cursor-pointer flex-shrink-0"
                title="Tutup"
                aria-label="Tutup"
              >
                <X size={17} />
              </button>
            </div>

            {/* Modal Image */}
            <div className="w-full aspect-[4/3] max-h-[55vh] sm:max-h-none bg-[#FAF5ED] overflow-hidden flex items-center justify-center">
              <img
                src={modalData.image}
                alt={modalData.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-3.5 px-4 sm:p-4 sm:px-5 bg-white flex items-center justify-between border-t border-[#E6DED3]/40 gap-3">
              <p className="text-[11.5px] sm:text-[12.5px] text-[#5E665E] leading-snug line-clamp-2 sm:line-clamp-none">
                {modalData.description}
              </p>
              <button
                type="button"
                onClick={() => setModalData(null)}
                className="bg-[#235235] hover:bg-[#1b432a] active:scale-95 text-white text-[12.5px] sm:text-[13px] font-medium py-1.5 px-4 sm:px-5 rounded-xl transition cursor-pointer flex-shrink-0"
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

