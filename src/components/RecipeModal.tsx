import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { PlanDay } from '../types';
import { RECIPES_BY_ID } from '../data/recipes';

interface RecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  day: PlanDay;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({
  isOpen,
  onClose,
  day
}) => {
  if (!isOpen) return null;

  const lauk = day.laukId ? RECIPES_BY_ID[day.laukId] : null;
  const sayur = day.sayurId ? RECIPES_BY_ID[day.sayurId] : null;
  const single = day.singleId ? RECIPES_BY_ID[day.singleId] : null;

  const availableRecipes = [];
  if (day.dishType === 'single' && single) {
    availableRecipes.push(single);
  } else {
    // Sayur first, then Lauk (if available)
    if (sayur) availableRecipes.push(sayur);
    if (lauk) availableRecipes.push(lauk);
  }

  const [activeRecipeId, setActiveRecipeId] = useState<string>(
    availableRecipes[0]?.id || ''
  );

  const currentRecipe = availableRecipes.find(r => r.id === activeRecipeId) || availableRecipes[0];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-[440px] max-h-[88vh] bg-[#FAF5ED] rounded-t-3xl sm:rounded-2xl border border-[#E6DED3] flex flex-col overflow-hidden shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
      >
        <div className="flex items-center justify-between p-4 px-5 border-b border-[#E6DED3] bg-white sticky top-0 z-10">
          <div>
            <span className="text-[11px] font-sans font-medium text-[#B95D43]">
              {day.fullDateLabel} · {day.servings} porsi
            </span>
            <h2
              id="recipe-modal-title"
              className="font-serif font-bold text-[19px] text-[#0D2214] leading-tight"
            >
              Detail Resep & Takaran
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

        {availableRecipes.length > 1 && (
          <div className="flex border-b border-[#E6DED3] bg-[#F4EFE6] px-4 pt-2 gap-2">
            {availableRecipes.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveRecipeId(r.id)}
                className={`py-2 px-3 text-[13px] font-sans font-medium rounded-t-lg transition border-b-2 ${
                  currentRecipe?.id === r.id
                    ? 'bg-white text-[#235235] border-[#235235] font-semibold shadow-xs'
                    : 'text-[#5E665E] border-transparent hover:text-[#0D2214]'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {currentRecipe ? (
            <>
              <div>
                <h3 className="font-serif font-bold text-[20px] text-[#0D2214]">
                  {currentRecipe.name}
                </h3>
                <p className="text-[12px] text-[#5E665E] mt-0.5">
                  Takaran bahan di bawah disesuaikan otomatis untuk{' '}
                  <strong className="text-[#0D2214]">{day.servings} porsi</strong>.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#E6DED3] p-4">
                <h4 className="font-serif font-semibold text-[15px] text-[#0D2214] mb-3">
                  Bahan-bahan yang Dibutuhkan
                </h4>
                <ul className="space-y-2">
                  {currentRecipe.ingredients.map((ing) => {
                    const scale = day.servings / currentRecipe.defaultServings;
                    const scaledAmount = Number((ing.amount * scale).toFixed(1));

                    return (
                      <li
                        key={ing.id}
                        className="flex items-center justify-between text-[13px] border-b border-neutral-100 pb-1.5 last:border-0"
                      >
                        <span className="text-[#1D2A20] font-medium">{ing.name}</span>
                        <span className="text-[#235235] font-semibold">
                          {ing.isNotes ? 'secukupnya' : `${scaledAmount} ${ing.unit}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-[#E6DED3] p-4">
                <h4 className="font-serif font-semibold text-[15px] text-[#0D2214] mb-3">
                  Langkah Memasak Singkat
                </h4>
                <ol className="space-y-2.5">
                  {currentRecipe.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-2.5 text-[13px] leading-relaxed text-[#353A35]">
                      <span className="w-5 h-5 rounded-full bg-[#EBF3ED] text-[#235235] font-bold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="flex-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          ) : (
            <p className="text-center text-sm text-[#5E665E] py-8">
              Tidak ada resep untuk hari ini (Hari bebas masak).
            </p>
          )}
        </div>

        <div className="p-3.5 border-t border-[#E6DED3] bg-white">
          <button
            onClick={onClose}
            className="w-full bg-[#235235] text-white font-sans font-medium text-[14px] py-2.5 rounded-xl hover:bg-[#1b432a] transition text-center"
          >
            Kembali ke Menu
          </button>
        </div>
      </div>
    </div>
  );
};
