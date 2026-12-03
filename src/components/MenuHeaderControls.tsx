import React from 'react';
import { ChevronDown, ArrowDownToLine, Users } from 'lucide-react';

interface MenuHeaderControlsProps {
  periodLabel: string;
  servings: number;
  onOpenPeriodModal: () => void;
  onOpenPdfModal: () => void;
  onOpenPortionModal: () => void;
}

export const MenuHeaderControls: React.FC<MenuHeaderControlsProps> = ({
  periodLabel,
  servings,
  onOpenPeriodModal,
  onOpenPdfModal,
  onOpenPortionModal
}) => {
  return (
    <div className="px-4 lg:px-0 pt-4 lg:pt-[19px] pb-3 lg:pb-[18px]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 lg:gap-4">
        {/* Left: Title & Date Range */}
        <div className="flex flex-col">
          <h1 className="font-serif font-bold text-[28px] lg:text-[32px] text-[#0D2214] leading-[1.1] tracking-tight">
            Menu minggu ini
          </h1>
          <button
            onClick={onOpenPeriodModal}
            className="text-left font-sans font-medium text-[13.5px] lg:text-[14px] text-[#585753] hover:text-[#0D2214] transition truncate mt-1.5 cursor-pointer"
            title="Ketuk untuk mengatur periode atau mulai minggu baru"
          >
            {periodLabel}
          </button>
        </div>

        {/* Right: Action Buttons */}
        <div data-tour="header-controls" className="flex items-center justify-end gap-2.5 flex-shrink-0">
          {/* Unduh PDF Button */}
          <button
            onClick={onOpenPdfModal}
            className="flex items-center gap-2 bg-white lg:bg-[#FAF5ED] lg:hover:bg-white border border-[#D5CCC0] rounded-xl px-3.5 py-2 text-[12.5px] lg:text-[13px] font-sans font-medium text-[#1D3324] hover:bg-neutral-50 active:scale-95 transition shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer"
            title="Unduh jadwal atau daftar belanja sebagai PDF"
          >
            <ArrowDownToLine className="w-4 h-4 text-[#1D3324]" />
            <span>Unduh PDF</span>
          </button>

          {/* Porsi Selector Button */}
          <button
            onClick={onOpenPortionModal}
            className="flex items-center gap-2 bg-white lg:bg-[#FAF5ED] lg:hover:bg-white border border-[#D5CCC0] rounded-xl px-3.5 py-2 text-[12.5px] lg:text-[13px] font-sans font-medium text-[#1D3324] hover:bg-neutral-50 active:scale-95 transition shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer"
            title="Ubah jumlah porsi"
          >
            <Users className="w-4 h-4 text-[#1D3324] hidden lg:block" />
            <span>{servings} porsi</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#1D3324]" />
          </button>
        </div>
      </div>
    </div>
  );
};
