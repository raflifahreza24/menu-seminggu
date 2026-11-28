import React, { useState } from 'react';
import { X, Calendar, AlertTriangle, ArrowDownToLine } from 'lucide-react';
import type { WeeklyPlan, UserShoppingState } from '../types';
import { generateWeeklyPlan, toDateString } from '../utils/planHelper';
import { generatePdf } from '../utils/pdfGenerator';

interface PeriodModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePlan: WeeklyPlan;
  shoppingState: UserShoppingState;
  onApplyNewPlan: (newPlan: WeeklyPlan) => void;
}

export const PeriodModal: React.FC<PeriodModalProps> = ({
  isOpen,
  onClose,
  activePlan,
  shoppingState,
  onApplyNewPlan
}) => {
  if (!isOpen) return null;

  const [isConfirmingReset, setIsConfirmingReset] = useState(false);
  const [newStartDate, setNewStartDate] = useState(toDateString(new Date()));
  const [newServings, setNewServings] = useState(activePlan.defaultServings);

  const handleDownloadOldPdf = () => {
    generatePdf(activePlan, shoppingState, 'menu_and_shopping');
  };

  const handleConfirmNewWeek = () => {
    const newPlan = generateWeeklyPlan(newStartDate, newServings);
    onApplyNewPlan(newPlan);
    setIsConfirmingReset(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-[430px] bg-[#FAF5ED] rounded-t-3xl sm:rounded-2xl border border-[#E6DED3] p-5 flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="period-modal-title"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#E6DED3]">
          <div>
            <span className="text-[11px] font-sans font-medium text-[#B95D43]">
              Pengaturan Periode & Jadwal
            </span>
            <h2
              id="period-modal-title"
              className="font-serif font-bold text-[19px] text-[#0D2214] leading-tight"
            >
              Periode Menu Seminggu
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-100 text-[#5E665E] hover:text-[#0D2214] transition"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isConfirmingReset ? (
          <div className="py-4 space-y-4">
            <div className="bg-white rounded-xl border border-[#E6DED3] p-4">
              <span className="text-[11px] font-sans text-[#5E665E] uppercase tracking-wider block mb-1">
                Periode Aktif Saat Ini
              </span>
              <p className="font-serif font-bold text-lg text-[#0D2214]">
                {activePlan.periodLabel}
              </p>
              <p className="text-[12.5px] text-[#5E665E] mt-1">
                Standar: {activePlan.defaultServings} porsi · 7 hari terencana
              </p>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleDownloadOldPdf}
                className="w-full bg-white border border-[#D5CCC0] rounded-xl p-3 flex items-center justify-center gap-2 text-[13px] font-sans font-medium text-[#1D3324] hover:bg-[#F4EFE6] transition"
              >
                <ArrowDownToLine className="w-4 h-4 text-[#235235]" />
                <span>Simpan / Unduh PDF Periode Ini</span>
              </button>

              <button
                onClick={() => setIsConfirmingReset(true)}
                className="w-full bg-[#235235] text-white rounded-xl p-3.5 flex items-center justify-center gap-2 text-[13.5px] font-sans font-semibold hover:bg-[#1b432a] active:scale-95 transition shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Mulai Minggu Baru</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-4">
            <div className="bg-[#FFF6F4] border border-[#F2C4B8] rounded-xl p-4 flex gap-3 text-left">
              <AlertTriangle className="w-5 h-5 text-[#B95D43] flex-shrink-0 mt-0.5" />
              <div className="text-[12px] text-[#7A3626] leading-relaxed">
                <strong className="block font-semibold text-[13px] mb-0.5">
                  Konfirmasi Mulai Minggu Baru
                </strong>
                Rencana menu dan daftar belanja aktif akan diperbarui. Jika masih ada catatan belanja yang dipakai di pasar, Anda dapat mengunduh PDF terlebih dahulu.
              </div>
            </div>

            <button
              onClick={handleDownloadOldPdf}
              className="text-[12px] font-sans text-[#235235] font-semibold underline flex items-center gap-1 hover:text-[#173a25]"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              Unduh cadangan PDF jadwal lama sekarang
            </button>

            <div className="bg-white rounded-xl border border-[#E6DED3] p-4 space-y-3">
              <div>
                <label className="text-[12px] font-sans font-medium text-[#0D2214] block mb-1">
                  Pilih Tanggal Mulai (7 Hari):
                </label>
                <input
                  type="date"
                  value={newStartDate}
                  onChange={(e) => setNewStartDate(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF5ED] border border-[#D5CCC0] rounded-xl text-[13px] text-[#0D2214] font-sans focus:outline-none focus:border-[#235235]"
                />
              </div>

              <div>
                <label className="text-[12px] font-sans font-medium text-[#0D2214] block mb-1">
                  Porsi Standar:
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((p) => (
                    <button
                      key={p}
                      onClick={() => setNewServings(p)}
                      className={`flex-1 py-1.5 rounded-lg border text-[13px] font-sans transition ${
                        newServings === p
                          ? 'bg-[#235235] text-white border-[#235235] font-semibold'
                          : 'bg-[#FAF5ED] text-[#1D3324] border-[#D5CCC0] hover:bg-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                onClick={() => setIsConfirmingReset(false)}
                className="w-full bg-[#FAF5ED] border border-[#D5CCC0] text-[#1D3324] font-sans font-medium text-[13.5px] py-2.5 rounded-xl hover:bg-neutral-100 transition text-center"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmNewWeek}
                className="w-full bg-[#235235] text-white font-sans font-semibold text-[13.5px] py-2.5 rounded-xl hover:bg-[#1b432a] transition text-center shadow-sm"
              >
                Susunkan Menu
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
