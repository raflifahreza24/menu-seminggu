import React, { useState } from 'react';
import {
  Check,
  Plus,
  ChevronDown,
  ChevronUp,
  PackageCheck,
  Trash2
} from 'lucide-react';
import type {
  WeeklyPlan,
  UserShoppingState,
  CustomShoppingItem,
  IngredientCategory,
  AggregatedShoppingItem
} from '../types';
import { calculateShoppingList, groupShoppingItems } from '../utils/shoppingCalc';

interface ShoppingPageProps {
  plan: WeeklyPlan | null;
  shoppingState: UserShoppingState;
  onUpdateShoppingState: (newState: UserShoppingState) => void;
  onGoToMenu: () => void;
}

export const ShoppingPage: React.FC<ShoppingPageProps> = ({
  plan,
  shoppingState,
  onUpdateShoppingState,
  onGoToMenu
}) => {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customAmount, setCustomAmount] = useState(1);
  const [customUnit, setCustomUnit] = useState('buah');
  const [customCategory, setCustomCategory] = useState<IngredientCategory>('bumbu_dapur');

  if (!plan) {
    return (
      <div className="px-6 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-[#EBF3ED] rounded-full flex items-center justify-center mx-auto text-3xl">
          🛒
        </div>
        <h2 className="font-serif font-bold text-2xl text-[#0D2214]">
          Belum Ada Rencana Menu
        </h2>
        <p className="text-[13px] text-[#5E665E] max-w-[280px] mx-auto leading-relaxed">
          Daftar belanja disusun otomatis dari menu 7 hari yang Anda pilih. Silakan susun menu terlebih dahulu.
        </p>
        <button
          onClick={onGoToMenu}
          className="bg-[#235235] text-white px-5 py-3 rounded-xl font-medium text-sm hover:bg-[#1b432a] transition shadow-sm"
        >
          Susun Menu Dulu
        </button>
      </div>
    );
  }

  const allItems = calculateShoppingList(plan, shoppingState);
  const pendingItems = allItems.filter(i => !i.isCompleted);
  const completedItems = allItems.filter(i => i.isCompleted);

  const pendingGroups = groupShoppingItems(pendingItems);

  const handleToggleCheck = (item: AggregatedShoppingItem) => {
    if (item.isCustom && item.customId) {
      const updated = shoppingState.customItems.map(c =>
        c.id === item.customId ? { ...c, isBought: !c.isBought } : c
      );
      onUpdateShoppingState({ ...shoppingState, customItems: updated });
      return;
    }

    const currentStock = shoppingState.stock[item.ingredientId] || 0;

    if (item.isCompleted) {
      const newBought = { ...shoppingState.bought };
      delete newBought[item.ingredientId];
      onUpdateShoppingState({ ...shoppingState, bought: newBought });
    } else {
      const neededToBuy = Math.max(0, item.neededAmount - currentStock);
      const newBought = { ...shoppingState.bought, [item.ingredientId]: neededToBuy };
      onUpdateShoppingState({ ...shoppingState, bought: newBought });
    }
  };

  const handleUpdateStock = (ingredientId: string, val: number) => {
    const stockVal = Math.max(0, Number(val));
    const newStock = { ...shoppingState.stock, [ingredientId]: stockVal };
    onUpdateShoppingState({ ...shoppingState, stock: newStock });
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newItem: CustomShoppingItem = {
      id: Date.now().toString(),
      name: customName.trim(),
      amount: Math.max(1, customAmount),
      unit: customUnit.trim() || 'buah',
      category: customCategory,
      isBought: false
    };

    onUpdateShoppingState({
      ...shoppingState,
      customItems: [...shoppingState.customItems, newItem]
    });

    setCustomName('');
    setCustomAmount(1);
    setIsAddingCustom(false);
  };

  const handleDeleteCustomItem = (id: string) => {
    onUpdateShoppingState({
      ...shoppingState,
      customItems: shoppingState.customItems.filter(c => c.id !== id)
    });
  };

  const totalCount = allItems.length;
  const completedCount = completedItems.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="pb-28 lg:pb-12">
      <div className="px-4 lg:px-0 pt-3 lg:pt-5 pb-2">
        <h1 className="font-serif font-bold text-[28px] lg:text-[32px] text-[#0D2214] leading-tight tracking-tight">
          Daftar Belanja
        </h1>
        <p className="text-[13px] lg:text-[14px] font-sans text-[#5E665E] mt-0.5">
          Otomatis dihitung dari rencana {plan.periodLabel}
        </p>

        <div className="bg-white rounded-2xl border border-[#E6DED3] p-4 lg:p-5 mt-3 shadow-xs">
          <div className="flex items-center justify-between text-[12.5px] lg:text-[13px] font-sans mb-1.5">
            <span className="text-[#0D2214] font-medium">Progres Belanja</span>
            <span className="text-[#235235] font-bold">
              {completedCount} dari {totalCount} bahan terpenuhi ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#FAF5ED] rounded-full overflow-hidden border border-[#E6DED3]">
            <div
              className="h-full bg-[#235235] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="px-4 lg:px-0 my-3">
        {!isAddingCustom ? (
          <button
            onClick={() => setIsAddingCustom(true)}
            className="w-full bg-[#FAF5ED] hover:bg-white border border-dashed border-[#235235] rounded-xl p-3 flex items-center justify-center gap-2 text-[13px] font-sans font-semibold text-[#235235] transition"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Barang Sendiri (Beras, Minyak, dll)</span>
          </button>
        ) : (
          <form
            onSubmit={handleAddCustomItem}
            className="bg-white border border-[#235235] rounded-2xl p-4 shadow-sm space-y-3 animate-in fade-in"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-semibold text-[15px] text-[#0D2214]">
                Tambah Barang Belanja Tambahan
              </h3>
              <button
                type="button"
                onClick={() => setIsAddingCustom(false)}
                className="text-[12px] text-[#5E665E] hover:text-[#0D2214]"
              >
                Batal
              </button>
            </div>

            <div>
              <label className="text-[11.5px] text-[#5E665E] block mb-1">Nama Barang:</label>
              <input
                type="text"
                placeholder="Contoh: Beras, Minyak goreng, Tisu"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full p-2 bg-[#FAF5ED] border border-[#D5CCC0] rounded-xl text-[13px] text-[#0D2214] focus:outline-none focus:border-[#235235]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11.5px] text-[#5E665E] block mb-1">Jumlah:</label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(Number(e.target.value))}
                  className="w-full p-2 bg-[#FAF5ED] border border-[#D5CCC0] rounded-xl text-[13px] text-[#0D2214] focus:outline-none focus:border-[#235235]"
                />
              </div>
              <div>
                <label className="text-[11.5px] text-[#5E665E] block mb-1">Satuan:</label>
                <input
                  type="text"
                  placeholder="kg, liter, botol, pcs"
                  value={customUnit}
                  onChange={(e) => setCustomUnit(e.target.value)}
                  className="w-full p-2 bg-[#FAF5ED] border border-[#D5CCC0] rounded-xl text-[13px] text-[#0D2214] focus:outline-none focus:border-[#235235]"
                />
              </div>
            </div>

            <div>
              <label className="text-[11.5px] text-[#5E665E] block mb-1">Kategori:</label>
              <select
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value as IngredientCategory)}
                className="w-full p-2 bg-[#FAF5ED] border border-[#D5CCC0] rounded-xl text-[13px] text-[#0D2214] focus:outline-none focus:border-[#235235]"
              >
                <option value="bumbu_dapur">Bumbu & Bahan Dapur</option>
                <option value="sayur_buah">Sayur & Buah</option>
                <option value="lauk_protein">Lauk & Protein</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#235235] text-white py-2.5 rounded-xl text-[13px] font-semibold hover:bg-[#1b432a] transition shadow-xs"
            >
              Simpan Barang
            </button>
          </form>
        )}
      </div>

      <div className="px-4 lg:px-0 space-y-5">
        {pendingGroups.map((group) => (
          <div key={group.category} className="space-y-2">
            <div className="flex items-center gap-2 pt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#235235]" />
              <h2 className="font-serif font-bold text-[17px] text-[#0D2214]">
                {group.categoryName}
              </h2>
              <span className="text-[11.5px] text-[#5E665E]">
                ({group.items.length} item)
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6DED3] divide-y divide-[#F0EAE1] overflow-hidden shadow-xs">
              {group.items.map((item) => {
                const isExpanded = expandedItemId === item.ingredientId;

                return (
                  <div key={item.ingredientId} className="p-3 transition hover:bg-[#FAF6EF]/50">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <button
                          onClick={() => handleToggleCheck(item)}
                          className="w-5 h-5 rounded-md border-2 border-[#235235] flex items-center justify-center flex-shrink-0 hover:bg-[#EBF3ED] transition active:scale-90"
                          aria-label={`Tandai sudah dibeli: ${item.name}`}
                        >
                          {item.isCompleted && <Check className="w-3.5 h-3.5 text-[#235235] stroke-[3]" />}
                        </button>

                        <div
                          onClick={() => setExpandedItemId(isExpanded ? null : item.ingredientId)}
                          className="flex-1 min-w-0 cursor-pointer"
                        >
                          <span className="font-sans font-medium text-[14px] text-[#0D2214] block leading-tight">
                            {item.name}
                          </span>
                          <span className="text-[12px] text-[#235235] font-semibold">
                            Beli {item.remainingToBuy} {item.unit}
                          </span>
                          {item.stockAmount > 0 && (
                            <span className="text-[11px] text-[#5E665E] ml-1.5 font-normal">
                              (ada {item.stockAmount} di rumah)
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => setExpandedItemId(isExpanded ? null : item.ingredientId)}
                        className="p-1.5 text-[#767C74] hover:text-[#0D2214] transition rounded-lg hover:bg-[#FAF5ED]"
                        aria-label="Lihat asal kebutuhan"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-[#F0EAE1] text-[12px] space-y-2.5 bg-[#FAF5ED] p-3 rounded-xl animate-in fade-in duration-150">
                        <div className="grid grid-cols-3 gap-2 text-center bg-white p-2.5 rounded-lg border border-[#E6DED3]">
                          <div>
                            <span className="text-[#5E665E] block text-[10.5px]">Total Butuh</span>
                            <span className="font-bold text-[#0D2214]">
                              {item.neededAmount} {item.unit}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5E665E] block text-[10.5px]">Stok Rumah</span>
                            <span className="font-bold text-[#B95D43]">
                              {item.stockAmount} {item.unit}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5E665E] block text-[10.5px]">Sisa Beli</span>
                            <span className="font-bold text-[#235235]">
                              {item.remainingToBuy} {item.unit}
                            </span>
                          </div>
                        </div>

                        {!item.isCustom && (
                          <div className="flex items-center justify-between gap-2 pt-1">
                            <label className="text-[#0D2214] font-medium text-[11.5px]">
                              Ubah stok di rumah:
                            </label>
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                min="0"
                                step="0.5"
                                value={item.stockAmount || ''}
                                placeholder="0"
                                onChange={(e) =>
                                  handleUpdateStock(item.ingredientId, Number(e.target.value))
                                }
                                className="w-16 p-1 text-center bg-white border border-[#D5CCC0] rounded-lg text-[12px] font-semibold text-[#0D2214]"
                              />
                              <span className="text-[11px] text-[#5E665E]">{item.unit}</span>
                            </div>
                          </div>
                        )}

                        <div>
                          <span className="text-[#5E665E] font-medium block mb-1">
                            Digunakan untuk masakan apa saja:
                          </span>
                          <ul className="space-y-1">
                            {item.sources.map((src, sIdx) => (
                              <li key={sIdx} className="text-[#0D2214] flex justify-between bg-white px-2 py-1 rounded border border-[#EDE5DA]">
                                <span>{src.dayLabel} · {src.recipeName}</span>
                                <span className="font-semibold text-[#235235]">{src.amount} {item.unit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {item.isCustom && item.customId && (
                          <button
                            onClick={() => handleDeleteCustomItem(item.customId!)}
                            className="text-red-600 text-[11.5px] flex items-center gap-1 pt-1 hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus barang tambahan ini</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {pendingItems.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#E6DED3] p-8 text-center my-4 space-y-2 shadow-xs">
            <span className="text-4xl block">🎉</span>
            <h3 className="font-serif font-bold text-[18px] text-[#235235]">
              Semua Bahan Sudah Terpenuhi!
            </h3>
            <p className="text-[12.5px] text-[#5E665E]">
              Seluruh bahan masakan minggu ini sudah ada di rumah atau telah dibeli.
            </p>
          </div>
        )}

        {completedItems.length > 0 && (
          <div className="pt-4 space-y-2">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-[#235235]" />
              <h2 className="font-serif font-bold text-[16px] text-[#0D2214]">
                Sudah Dibeli / Tersedia di Rumah ({completedItems.length})
              </h2>
            </div>

            <div className="bg-[#FAF5ED] rounded-2xl border border-[#E6DED3] divide-y divide-[#EAE3D8] overflow-hidden">
              {completedItems.map((item) => (
                <div
                  key={item.ingredientId}
                  className="p-3 flex items-center justify-between gap-3 opacity-75 hover:opacity-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleCheck(item)}
                      className="w-5 h-5 rounded-md bg-[#235235] border-2 border-[#235235] flex items-center justify-center flex-shrink-0"
                      aria-label={`Batalkan centang: ${item.name}`}
                    >
                      <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                    </button>
                    <div>
                      <span className="font-sans text-[13.5px] text-[#5E665E] line-through block leading-tight">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[#6B7269]">
                        {item.neededAmount} {item.unit} (terpenuhi)
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleCheck(item)}
                    className="text-[11px] text-[#235235] hover:underline"
                  >
                    Beli lagi
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
