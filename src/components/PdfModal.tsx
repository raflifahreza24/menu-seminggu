import React, { useState } from 'react';
import { X, FileText, ShoppingCart, Download, Check } from 'lucide-react';
import type { WeeklyPlan, UserShoppingState } from '../types';
import { generatePdf } from '../utils/pdfGenerator';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: WeeklyPlan;
  shoppingState: UserShoppingState;
}

export const PdfModal: React.FC<PdfModalProps> = ({
  isOpen,
  onClose,
  plan,
  shoppingState
}) => {
  if (!isOpen) return null;

  const [selectedType, setSelectedType] = useState<'menu' | 'menu_and_shopping'>('menu');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = () => {
    setIsGenerating(true);
    try {
      generatePdf(plan, shoppingState, selectedType);
      setTimeout(() => {
        setIsGenerating(false);
        onClose();
      }, 500);
    } catch (e) {
      console.error('Error generating PDF', e);
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-[420px] bg-[#FAF5ED] rounded-t-3xl sm:rounded-2xl border border-[#E6DED3] p-5 flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-modal-title"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#E6DED3]">
          <div>
            <span className="text-[11px] font-sans font-medium text-[#B95D43]">
              Ekspor Dokumen Siap Cetak
            </span>
            <h2
              id="pdf-modal-title"
              className="font-serif font-bold text-[19px] text-[#0D2214] leading-tight"
            >
              Unduh Berkas PDF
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

        <div className="my-4 space-y-3">
          <label className="text-[12px] font-medium text-[#5E665E] block">
            Pilih format dokumen yang diinginkan:
          </label>

          <button
            onClick={() => setSelectedType('menu')}
            className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition ${
              selectedType === 'menu'
                ? 'bg-white border-[#235235] shadow-xs'
                : 'bg-[#F5EFE5] border-transparent hover:bg-white'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-[#EBF3ED] flex items-center justify-center flex-shrink-0 text-[#235235] mt-0.5">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <span className="font-serif font-bold text-[15px] text-[#0D2214] block leading-tight">
                Menu Mingguan
              </span>
              <p className="text-[11.5px] text-[#5E665E] mt-1 leading-relaxed">
                Jadwal 7 hari lengkap dengan nama masakan, komponen lauk/sayur, porsi per hari, dan catatan libur masak. Rapi dalam 1 halaman A4.
              </p>
            </div>
            {selectedType === 'menu' && (
              <Check className="w-4 h-4 text-[#235235] flex-shrink-0 mt-1" />
            )}
          </button>

          <button
            onClick={() => setSelectedType('menu_and_shopping')}
            className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition ${
              selectedType === 'menu_and_shopping'
                ? 'bg-white border-[#235235] shadow-xs'
                : 'bg-[#F5EFE5] border-transparent hover:bg-white'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-[#EBF3ED] flex items-center justify-center flex-shrink-0 text-[#235235] mt-0.5">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <span className="font-serif font-bold text-[15px] text-[#0D2214] block leading-tight">
                Menu + Daftar Belanja
              </span>
              <p className="text-[11.5px] text-[#5E665E] mt-1 leading-relaxed">
                Jadwal mingguan diikuti rincian belanja bahan yang belum dibeli, dikelompokkan menurut kategori pasar, lengkap dengan kotak centang cetak [  ].
              </p>
            </div>
            {selectedType === 'menu_and_shopping' && (
              <Check className="w-4 h-4 text-[#235235] flex-shrink-0 mt-1" />
            )}
          </button>
        </div>

        <div className="pt-2 grid grid-cols-2 gap-2.5">
          <button
            onClick={onClose}
            className="w-full bg-[#FAF5ED] border border-[#D5CCC0] text-[#1D3324] font-sans font-medium text-[13.5px] py-2.5 rounded-xl hover:bg-neutral-100 transition text-center"
          >
            Batal
          </button>
          <button
            onClick={handleDownload}
            disabled={isGenerating}
            className="w-full bg-[#235235] text-white font-sans font-semibold text-[13.5px] py-2.5 rounded-xl hover:bg-[#1b432a] active:scale-95 transition text-center flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isGenerating ? 'Membuat PDF...' : 'Unduh Sekarang'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
