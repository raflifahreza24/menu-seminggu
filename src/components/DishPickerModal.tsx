import React, { useState } from 'react';
import { X, Search, Check } from 'lucide-react';
import type { PlanDay } from '../types';
import { LAUK_RECIPES, SAYUR_RECIPES, LENGKAP_RECIPES } from '../data/recipes';

interface DishPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  day: PlanDay;
  onSaveDay: (updatedDay: PlanDay) => void;
}

type PickerTab = 'sayur' | 'lauk' | 'lengkap' | 'tidak_masak';

export const DishPickerModal: React.FC<DishPickerModalProps> = ({
  isOpen,
  onClose,
  day,
  onSaveDay
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<PickerTab>(
    !day.isCook ? 'tidak_masak' : day.dishType === 'single' ? 'lengkap' : 'sayur'
  );
  // selectedLaukId can be string id or 'none' (Tanpa lauk)
  const [selectedLaukId, setSelectedLaukId] = useState<string>(day.laukId || 'none');
  const [selectedSayurId, setSelectedSayurId] = useState<string>(day.sayurId || 'sayur-bening-bayam');
  const [selectedSingleId, setSelectedSingleId] = useState<string>(day.singleId || 'nasi-goreng-telur');
  const [isCookDraft, setIsCookDraft] = useState<boolean>(day.isCook);
  const [searchQuery, setSearchQuery] = useState('');

  const handleTabSelect = (tab: PickerTab) => {
    setActiveTab(tab);
    if (tab === 'tidak_masak') {
      setIsCookDraft(false);
    } else {
      setIsCookDraft(true);
    }
  };

  const query = searchQuery.toLowerCase().trim();

  const filteredLauk = LAUK_RECIPES.filter(r => r.name.toLowerCase().includes(query));
  const filteredSayur = SAYUR_RECIPES.filter(r => r.name.toLowerCase().includes(query));
  const filteredLengkap = LENGKAP_RECIPES.filter(r => r.name.toLowerCase().includes(query));

  const handleSave = () => {
    let updatedDay: PlanDay;

    if (!isCookDraft || activeTab === 'tidak_masak') {
      updatedDay = {
        ...day,
        isCook: false,
        dishType: 'none',
        laukId: undefined,
        sayurId: undefined,
        singleId: undefined
      };
    } else if (activeTab === 'lengkap') {
      updatedDay = {
        ...day,
        isCook: true,
        dishType: 'single',
        singleId: selectedSingleId,
        laukId: undefined,
        sayurId: undefined
      };
    } else {
      // Menu kombinasi Sayur & Lauk
      // Rule: Sayur WAJIB ada (selectedSayurId)
      // Lauk opsional: jika 'none', maka laukId undefined (hanya sayur)
      const finalLaukId = selectedLaukId && selectedLaukId !== 'none' ? selectedLaukId : undefined;

      updatedDay = {
        ...day,
        isCook: true,
        dishType: 'combo',
        sayurId: selectedSayurId || 'sayur-bening-bayam',
        laukId: finalLaukId,
        singleId: undefined
      };
    }

    onSaveDay(updatedDay);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-[440px] max-h-[90vh] bg-[#FAF5ED] rounded-t-3xl sm:rounded-2xl border border-[#E6DED3] flex flex-col overflow-hidden shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-picker-title"
      >
        <div className="p-4 border-b border-[#E6DED3] bg-white sticky top-0 z-10">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-[11px] font-sans font-medium text-[#B95D43]">
                {day.fullDateLabel}
              </span>
              <h2
                id="dish-picker-title"
                className="font-serif font-bold text-[19px] text-[#0D2214] leading-tight"
              >
                Pilih atau Ganti Masakan
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-100 text-[#5E665E] hover:text-[#0D2214] transition"
              aria-label="Batalkan"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {activeTab !== 'tidak_masak' && (
            <div className="relative mt-2">
              <Search className="w-4 h-4 text-[#7A7E78] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari masakan (misal: ayam, sop, tahu)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#FAF5ED] border border-[#D5CCC0] rounded-xl text-[13px] font-sans placeholder:text-[#8D928B] text-[#0D2214] focus:outline-none focus:border-[#235235]"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-4 border-b border-[#E6DED3] bg-[#F4EFE6] text-center text-[11.5px] font-medium font-sans">
          <button
            onClick={() => handleTabSelect('sayur')}
            className={`py-2.5 transition border-b-2 ${
              activeTab === 'sayur'
                ? 'bg-white text-[#235235] border-[#235235] font-semibold'
                : 'text-[#5E665E] border-transparent hover:text-[#0D2214]'
            }`}
          >
            Sayur
          </button>
          <button
            onClick={() => handleTabSelect('lauk')}
            className={`py-2.5 transition border-b-2 ${
              activeTab === 'lauk'
                ? 'bg-white text-[#235235] border-[#235235] font-semibold'
                : 'text-[#5E665E] border-transparent hover:text-[#0D2214]'
            }`}
          >
            Lauk
          </button>
          <button
            onClick={() => handleTabSelect('lengkap')}
            className={`py-2.5 transition border-b-2 ${
              activeTab === 'lengkap'
                ? 'bg-white text-[#235235] border-[#235235] font-semibold'
                : 'text-[#5E665E] border-transparent hover:text-[#0D2214]'
            }`}
          >
            Lengkap
          </button>
          <button
            onClick={() => handleTabSelect('tidak_masak')}
            className={`py-2.5 transition border-b-2 ${
              activeTab === 'tidak_masak'
                ? 'bg-white text-[#B95D43] border-[#B95D43] font-semibold'
                : 'text-[#5E665E] border-transparent hover:text-[#0D2214]'
            }`}
          >
            Libur Masak
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {activeTab === 'tidak_masak' && (
            <div className="bg-white rounded-xl border border-[#E6DED3] p-5 text-center my-4 space-y-2">
              <span className="text-4xl block">🥗</span>
              <h3 className="font-serif font-bold text-[17px] text-[#0D2214]">
                Tandai Hari Bebas Masak
              </h3>
              <p className="text-[12.5px] text-[#5E665E] max-w-[280px] mx-auto leading-relaxed">
                Cocok untuk jadwal makan di luar, jajan akhir pekan, atau menghabiskan masakan hari sebelumnya. Hari ini tidak akan menambahkan bahan ke daftar belanja.
              </p>
            </div>
          )}

          {activeTab === 'sayur' && (
            <div className="space-y-1.5">
              <p className="text-[11.5px] text-[#5E665E] mb-2">
                Pilih menu sayur wajib:{' '}
                <strong className="text-[#235235]">
                  (Menu sayur harus dipilih)
                </strong>
              </p>
              {filteredSayur.map((recipe) => {
                const isSelected = selectedSayurId === recipe.id;
                return (
                  <button
                    key={recipe.id}
                    onClick={() => setSelectedSayurId(recipe.id)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#EBF3ED] border-[#235235] text-[#235235] shadow-xs'
                        : 'bg-white border-[#E6DED3] text-[#1D2A20] hover:bg-[#FAF5ED]'
                    }`}
                  >
                    <div>
                      <span className="font-sans font-semibold text-[13.5px] block">
                        {recipe.name}
                      </span>
                      <span className="text-[11px] text-[#5E665E]">
                        {recipe.ingredients.length} bahan resep
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#235235] flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'lauk' && (
            <div className="space-y-1.5">
              <p className="text-[11.5px] text-[#5E665E] mb-2">
                Pilih lauk pendamping sayur (opsional):
              </p>

              {/* Opsi Tanpa Lauk */}
              <button
                onClick={() => setSelectedLaukId('none')}
                className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                  selectedLaukId === 'none'
                    ? 'bg-[#EBF3ED] border-[#235235] text-[#235235] shadow-xs'
                    : 'bg-white border-[#E6DED3] text-[#1D2A20] hover:bg-[#FAF5ED]'
                }`}
              >
                <div>
                  <span className="font-sans font-semibold text-[13.5px] block text-[#B95D43]">
                    Tanpa lauk (Hanya sayur saja)
                  </span>
                  <span className="text-[11px] text-[#5E665E]">
                    Masak menu sayur saja tanpa lauk pendamping
                  </span>
                </div>
                {selectedLaukId === 'none' && <Check className="w-4 h-4 text-[#235235] flex-shrink-0" />}
              </button>

              {filteredLauk.map((recipe) => {
                const isSelected = selectedLaukId === recipe.id;
                return (
                  <button
                    key={recipe.id}
                    onClick={() => setSelectedLaukId(recipe.id)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#EBF3ED] border-[#235235] text-[#235235] shadow-xs'
                        : 'bg-white border-[#E6DED3] text-[#1D2A20] hover:bg-[#FAF5ED]'
                    }`}
                  >
                    <div>
                      <span className="font-sans font-semibold text-[13.5px] block">
                        {recipe.name}
                      </span>
                      <span className="text-[11px] text-[#5E665E]">
                        {recipe.ingredients.length} bahan resep
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#235235] flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'lengkap' && (
            <div className="space-y-1.5">
              <p className="text-[11.5px] text-[#5E665E] mb-2">
                Pilih satu hidangan lengkap (menu utama tunggal):
              </p>
              {filteredLengkap.map((recipe) => {
                const isSelected = selectedSingleId === recipe.id;
                return (
                  <button
                    key={recipe.id}
                    onClick={() => setSelectedSingleId(recipe.id)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#EBF3ED] border-[#235235] text-[#235235] shadow-xs'
                        : 'bg-white border-[#E6DED3] text-[#1D2A20] hover:bg-[#FAF5ED]'
                    }`}
                  >
                    <div>
                      <span className="font-sans font-semibold text-[13.5px] block">
                        {recipe.name}
                      </span>
                      <span className="text-[11px] text-[#5E665E]">
                        {recipe.ingredients.length} bahan resep
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#235235] flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-3.5 border-t border-[#E6DED3] bg-white grid grid-cols-2 gap-2.5">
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
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  );
};
