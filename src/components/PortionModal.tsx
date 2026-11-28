import React, { useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import type { PlanDay } from '../types';

interface PortionModalProps {
  isOpen: boolean;
  onClose: () => void;
  day: PlanDay;
  defaultServings: number;
  onSaveDayPortion: (newServings: number) => void;
  onSaveWeeklyPortion: (newServings: number) => void;
}

export const PortionModal: React.FC<PortionModalProps> = ({
  isOpen,
  onClose,
  day,
  defaultServings,
  onSaveDayPortion,
  onSaveWeeklyPortion
}) => {
  if (!isOpen) return null;

  const [scope, setScope] = useState<'day' | 'week'>('day');
  const [servings, setServings] = useState<number>(scope === 'day' ? day.servings : defaultServings);

  const handleScopeChange = (newScope: 'day' | 'week') => {
    setScope(newScope);
    setServings(newScope === 'day' ? day.servings : defaultServings);
  };

  const increment = () => {
    if (servings < 12) setServings(s => s + 1);
  };

  const decrement = () => {
    if (servings > 1) setServings(s => s - 1);
  };

  const handleSave = () => {
    if (scope === 'day') {
      onSaveDayPortion(servings);
    } else {
      onSaveWeeklyPortion(servings);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-[420px] bg-[#FAF5ED] rounded-t-3xl sm:rounded-2xl border border-[#E6DED3] p-5 flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="portion-modal-title"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#E6DED3]">
          <div>
            <span className="text-[11px] font-sans font-medium text-[#B95D43]">
              Pengaturan Porsi Masakan
            </span>
            <h2
              id="portion-modal-title"
              className="font-serif font-bold text-[19px] text-[#0D2214] leading-tight"
            >
              Ubah Jumlah Porsi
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

        <div className="my-4 space-y-2">
          <label className="text-[12px] font-medium text-[#5E665E] block">
            Pilih cakupan perubahan:
          </label>

          <button
            onClick={() => handleScopeChange('day')}
            className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition ${
              scope === 'day'
                ? 'bg-white border-[#235235] shadow-xs'
                : 'bg-[#F5EFE5] border-transparent hover:bg-white'
            }`}
          >
            <div>
              <span className="font-sans font-semibold text-[13.5px] text-[#0D2214] block">
                Hari ini saja ({day.fullDateLabel})
              </span>
              <span className="text-[11px] text-[#5E665E]">
                Cocok jika ada teman/tamu berkunjung pada hari tertentu
              </span>
            </div>
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                scope === 'day' ? 'border-[#235235] bg-[#235235]' : 'border-neutral-400'
              }`}
            >
              {scope === 'day' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
            </span>
          </button>

          <button
            onClick={() => handleScopeChange('week')}
            className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition ${
              scope === 'week'
                ? 'bg-white border-[#235235] shadow-xs'
                : 'bg-[#F5EFE5] border-transparent hover:bg-white'
            }`}
          >
            <div>
              <span className="font-sans font-semibold text-[13.5px] text-[#0D2214] block">
                Porsi standar seluruh minggu
              </span>
              <span className="text-[11px] text-[#5E665E]">
                Mengubah default semua hari (hari yang diatur khusus tetap dipertahankan)
              </span>
            </div>
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                scope === 'week' ? 'border-[#235235] bg-[#235235]' : 'border-neutral-400'
              }`}
            >
              {scope === 'week' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
            </span>
          </button>
        </div>

        <div className="bg-white rounded-xl border border-[#E6DED3] p-4 text-center my-2">
          <span className="text-[11.5px] text-[#5E665E] block mb-2">
            {scope === 'day'
              ? `Jumlah porsi untuk ${day.fullDateLabel}:`
              : 'Jumlah porsi standar per hari:'}
          </span>
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={decrement}
              disabled={servings <= 1}
              className="w-10 h-10 rounded-full border border-[#D5CCC0] flex items-center justify-center text-[#1D3324] hover:bg-[#FAF5ED] active:scale-95 disabled:opacity-40 transition"
              aria-label="Kurangi porsi"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="min-w-[80px]">
              <span className="font-serif font-bold text-3xl text-[#0D2214] block">
                {servings}
              </span>
              <span className="text-[11.5px] text-[#5E665E] font-sans">porsi orang</span>
            </div>
            <button
              onClick={increment}
              disabled={servings >= 12}
              className="w-10 h-10 rounded-full border border-[#D5CCC0] flex items-center justify-center text-[#1D3324] hover:bg-[#FAF5ED] active:scale-95 disabled:opacity-40 transition"
              aria-label="Tambah porsi"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-4 grid grid-cols-2 gap-2.5">
          <button
            onClick={onClose}
            className="w-full bg-[#FAF5ED] border border-[#D5CCC0] text-[#1D3324] font-sans font-medium text-[13.5px] py-2.5 rounded-xl hover:bg-neutral-100 transition text-center"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            className="w-full bg-[#235235] text-white font-sans font-medium text-[13.5px] py-2.5 rounded-xl hover:bg-[#1b432a] transition text-center shadow-sm"
          >
            Terapkan Porsi
          </button>
        </div>
      </div>
    </div>
  );
};
