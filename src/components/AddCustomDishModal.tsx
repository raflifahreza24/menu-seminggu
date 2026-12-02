import React, { useState } from 'react';
import { X, Plus, Trash2, Upload, Sparkles, Check } from 'lucide-react';
import type { DishCategory, IngredientCategory, Recipe, RecipeIngredient } from '../types';
import { saveCustomRecipe } from '../utils/customRecipeStorage';

interface AddCustomDishModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: DishCategory;
  onDishCreated: (newRecipe: Recipe) => void;
}

interface TempIngredient {
  id: string;
  name: string;
  amount: number | '';
  unit: string;
  category: IngredientCategory;
  isNotes?: boolean;
}

// Preset default images per category so user doesn't have to upload if they don't want to
const CATEGORY_PRESETS: Record<DishCategory, { label: string; image: string }[]> = {
  lauk: [
    { label: 'Ayam / Daging', image: '/images/dishes/ayam-kecap.jpg?v=2' },
    { label: 'Telur', image: '/images/dishes/telur-dadar.jpg?v=2' },
    { label: 'Tahu / Tempe', image: '/images/dishes/tempe-orek.jpg?v=2' },
    { label: 'Ikan', image: '/images/dishes/ikan-kembung-goreng.jpg?v=2' },
  ],
  sayur: [
    { label: 'Sayur Sop / Kuah', image: '/images/dishes/sayur-sop.jpg?v=2' },
    { label: 'Sayur Bening', image: '/images/dishes/sayur-bening-bayam.jpg?v=2' },
    { label: 'Tumisan', image: '/images/dishes/tumis-kangkung.jpg?v=2' },
    { label: 'Sayur Lodeh / Santan', image: '/images/dishes/sayur-lodeh.jpg?v=2' },
  ],
  lengkap: [
    { label: 'Nasi Goreng', image: '/images/dishes/nasi-goreng-telur.jpg?v=2' },
    { label: 'Soto / Kuah Komplit', image: '/images/dishes/soto-ayam.jpg?v=2' },
    { label: 'Mie / Kwetiau', image: '/images/dishes/kwetiau-kuah-telur.jpg?v=2' },
    { label: 'Olahan Nasi Campur', image: '/images/dishes/nasi-gila.jpg?v=2' },
  ]
};

function resizeImageFile(file: File, maxWidth = 500, maxHeight = 400): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        } else {
          resolve(e.target?.result as string);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export const AddCustomDishModal: React.FC<AddCustomDishModalProps> = ({
  isOpen,
  onClose,
  defaultCategory = 'lauk',
  onDishCreated
}) => {
  if (!isOpen) return null;

  const [category, setCategory] = useState<DishCategory>(defaultCategory);
  const [dishName, setDishName] = useState('');
  const [selectedImage, setSelectedImage] = useState<string>(CATEGORY_PRESETS[defaultCategory][0].image);
  const [customImageUploaded, setCustomImageUploaded] = useState(false);
  const [ingredients, setIngredients] = useState<TempIngredient[]>([]);
  const [stepsText, setStepsText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Quick ingredient draft
  const [tempIngName, setTempIngName] = useState('');
  const [tempIngAmount, setTempIngAmount] = useState<number | ''>(1);
  const [tempIngUnit, setTempIngUnit] = useState('buah');
  const [tempIngCategory, setTempIngCategory] = useState<IngredientCategory>(
    category === 'lauk' ? 'lauk_protein' : category === 'sayur' ? 'sayur_buah' : 'lauk_protein'
  );

  const handleCategoryChange = (newCat: DishCategory) => {
    setCategory(newCat);
    if (!customImageUploaded) {
      setSelectedImage(CATEGORY_PRESETS[newCat][0].image);
    }
    setTempIngCategory(
      newCat === 'lauk' ? 'lauk_protein' : newCat === 'sayur' ? 'sayur_buah' : 'lauk_protein'
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const resized = await resizeImageFile(file);
      setSelectedImage(resized);
      setCustomImageUploaded(true);
    } catch (err) {
      console.error('Failed to resize image', err);
    }
  };

  const handleAddIngredient = () => {
    const name = tempIngName.trim();
    if (!name) return;

    const newIng: TempIngredient = {
      id: `ing-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name,
      amount: tempIngAmount === '' ? 1 : Number(tempIngAmount),
      unit: tempIngUnit,
      category: tempIngCategory,
      isNotes: tempIngUnit === 'secukupnya'
    };

    setIngredients(prev => [...prev, newIng]);
    setTempIngName('');
    setTempIngAmount(1);
    setTempIngUnit('buah');
  };

  const handleRemoveIngredient = (id: string) => {
    setIngredients(prev => prev.filter(i => i.id !== id));
  };

  const handleSave = () => {
    const trimmedName = dishName.trim();
    if (!trimmedName) {
      setErrorMsg('Harap masukkan nama menu masakan.');
      return;
    }

    const cleanSteps = stepsText
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const finalIngredients: RecipeIngredient[] = ingredients.map(ing => ({
      id: ing.id,
      name: ing.name,
      amount: typeof ing.amount === 'number' ? ing.amount : 1,
      unit: ing.unit,
      category: ing.category,
      isNotes: ing.isNotes
    }));

    const cleanId = `custom-${Date.now()}-${trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .substring(0, 20)}`;

    const newRecipe: Recipe = {
      id: cleanId,
      name: trimmedName,
      category,
      defaultServings: 2,
      image: selectedImage,
      ingredients: finalIngredients,
      steps: cleanSteps.length > 0 ? cleanSteps : ['Masak bahan sesuai selera hingga matang.'],
      description: `Menu kustom buatan Anda sendiri: ${trimmedName}.`,
      isCustom: true
    };

    saveCustomRecipe(newRecipe);
    onDishCreated(newRecipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-60 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-[450px] max-h-[92vh] bg-[#FAF5ED] rounded-t-3xl sm:rounded-2xl border border-[#E6DED3] flex flex-col overflow-hidden shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-dish-modal-title"
      >
        {/* Header */}
        <div className="p-4 px-5 border-b border-[#E6DED3] bg-white sticky top-0 z-10 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-sans font-medium text-[#B95D43]">
              Menu Kustom Pribadi
            </span>
            <h2
              id="add-dish-modal-title"
              className="font-serif font-bold text-[18px] text-[#0D2214] leading-tight"
            >
              Tambah Menu Masakan Baru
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

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {errorMsg && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-sans">
              {errorMsg}
            </div>
          )}

          {/* Kategori Pilihan */}
          <div>
            <label className="text-[12px] font-sans font-medium text-[#0D2214] block mb-1.5">
              Jenis / Kategori Masakan:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange('sayur')}
                className={`py-2 px-1 rounded-xl text-[12.5px] font-sans font-medium border flex items-center justify-center gap-1.5 transition ${
                  category === 'sayur'
                    ? 'bg-[#235235] text-white border-[#235235] shadow-xs'
                    : 'bg-white text-[#1D2A20] border-[#D5CCC0] hover:bg-[#FAF5ED]'
                }`}
              >
                <span>🥗</span>
                <span>Sayur</span>
              </button>
              <button
                type="button"
                onClick={() => handleCategoryChange('lauk')}
                className={`py-2 px-1 rounded-xl text-[12.5px] font-sans font-medium border flex items-center justify-center gap-1.5 transition ${
                  category === 'lauk'
                    ? 'bg-[#235235] text-white border-[#235235] shadow-xs'
                    : 'bg-white text-[#1D2A20] border-[#D5CCC0] hover:bg-[#FAF5ED]'
                }`}
              >
                <span>🍗</span>
                <span>Lauk</span>
              </button>
              <button
                type="button"
                onClick={() => handleCategoryChange('lengkap')}
                className={`py-2 px-1 rounded-xl text-[12.5px] font-sans font-medium border flex items-center justify-center gap-1.5 transition ${
                  category === 'lengkap'
                    ? 'bg-[#235235] text-white border-[#235235] shadow-xs'
                    : 'bg-white text-[#1D2A20] border-[#D5CCC0] hover:bg-[#FAF5ED]'
                }`}
              >
                <span>🍲</span>
                <span>Lengkap</span>
              </button>
            </div>
          </div>

          {/* Nama Menu */}
          <div>
            <label className="text-[12px] font-sans font-medium text-[#0D2214] block mb-1">
              Nama Menu Masakan: <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Misal: Ayam Bakar Madu, Sayur Asem, Nasi Uduk..."
              value={dishName}
              onChange={(e) => {
                setDishName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              className="w-full px-3 py-2.5 bg-white border border-[#D5CCC0] rounded-xl text-[13.5px] font-sans text-[#0D2214] placeholder:text-[#8D928B] focus:outline-none focus:border-[#235235]"
            />
          </div>

          {/* Pilihan Foto / Gambar */}
          <div className="bg-white p-3.5 rounded-xl border border-[#E6DED3] space-y-2.5">
            <label className="text-[12px] font-sans font-medium text-[#0D2214] block">
              Foto / Tampilan Menu:
            </label>
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#D5CCC0] bg-neutral-100 flex-shrink-0">
                <img
                  src={selectedImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4EFE6] hover:bg-[#EBE4D8] text-[#1D2A20] text-[12px] font-sans font-medium rounded-lg cursor-pointer border border-[#D5CCC0] transition">
                  <Upload className="w-3.5 h-3.5 text-[#235235]" />
                  <span>Unggah Foto Sendiri</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-[11px] text-[#7A7E78] mt-1 leading-tight">
                  Atau pilih salah satu ilustrasi di bawah:
                </p>
              </div>
            </div>

            {/* Preset thumbnails */}
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {CATEGORY_PRESETS[category].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedImage(preset.image);
                    setCustomImageUploaded(false);
                  }}
                  className={`relative rounded-lg overflow-hidden border transition aspect-square group ${
                    selectedImage === preset.image
                      ? 'border-[#235235] ring-2 ring-[#235235]'
                      : 'border-transparent hover:border-[#8D928B]'
                  }`}
                  title={preset.label}
                >
                  <img
                    src={preset.image}
                    alt={preset.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  {selectedImage === preset.image && (
                    <div className="absolute inset-0 bg-[#235235]/40 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Bahan Belanjaan (Opsional) */}
          <div className="bg-white p-3.5 rounded-xl border border-[#E6DED3] space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-[12px] font-sans font-medium text-[#0D2214] block">
                Bahan Masakan untuk Belanja (Opsional):
              </label>
              <span className="text-[10.5px] text-[#7A7E78]">
                Otomatis masuk ke tab Belanja
              </span>
            </div>

            {/* List of added ingredients */}
            {ingredients.length > 0 && (
              <div className="divide-y divide-neutral-100 border border-[#E6DED3] rounded-lg overflow-hidden max-h-36 overflow-y-auto">
                {ingredients.map((ing) => (
                  <div
                    key={ing.id}
                    className="flex items-center justify-between px-2.5 py-1.5 bg-[#FAF5ED] text-xs font-sans"
                  >
                    <span className="font-medium text-[#1D2A20] truncate pr-2">
                      {ing.name}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[#235235] font-semibold">
                        {ing.isNotes ? 'secukupnya' : `${ing.amount} ${ing.unit}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(ing.id)}
                        className="text-neutral-400 hover:text-red-600 p-0.5"
                        aria-label="Hapus bahan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Input row for adding ingredient */}
            <div className="space-y-1.5 pt-1">
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Nama bahan (misal: Daging ayam, Santan)"
                  value={tempIngName}
                  onChange={(e) => setTempIngName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddIngredient();
                    }
                  }}
                  className="flex-1 px-2.5 py-1.5 bg-[#FAF5ED] border border-[#D5CCC0] rounded-lg text-xs font-sans focus:outline-none focus:border-[#235235]"
                />
                <input
                  type="number"
                  placeholder="Jml"
                  value={tempIngAmount}
                  onChange={(e) => setTempIngAmount(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-14 px-2 py-1.5 bg-[#FAF5ED] border border-[#D5CCC0] rounded-lg text-xs font-sans text-center focus:outline-none focus:border-[#235235]"
                />
                <select
                  value={tempIngUnit}
                  onChange={(e) => setTempIngUnit(e.target.value)}
                  className="px-2 py-1.5 bg-[#FAF5ED] border border-[#D5CCC0] rounded-lg text-xs font-sans focus:outline-none focus:border-[#235235]"
                >
                  <option value="gram">gram</option>
                  <option value="buah">buah</option>
                  <option value="butir">butir</option>
                  <option value="ikat">ikat</option>
                  <option value="bungkus">bungkus</option>
                  <option value="sdm">sdm</option>
                  <option value="sdt">sdt</option>
                  <option value="siung">siung</option>
                  <option value="secukupnya">secukupnya</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <select
                  value={tempIngCategory}
                  onChange={(e) => setTempIngCategory(e.target.value as IngredientCategory)}
                  className="text-[11px] font-sans bg-transparent text-[#5E665E] focus:outline-none"
                >
                  <option value="lauk_protein">Kategori: Lauk / Protein</option>
                  <option value="sayur_buah">Kategori: Sayur / Buah</option>
                  <option value="bumbu_dapur">Kategori: Bumbu / Dapur</option>
                </select>

                <button
                  type="button"
                  onClick={handleAddIngredient}
                  className="text-[11.5px] font-sans font-semibold text-[#235235] hover:text-[#173a25] flex items-center gap-1 py-0.5 px-2 rounded-md hover:bg-[#EBF3ED] transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Bahan</span>
                </button>
              </div>
            </div>
          </div>

          {/* Langkah Masak Singkat (Opsional) */}
          <div>
            <label className="text-[12px] font-sans font-medium text-[#0D2214] block mb-1">
              Langkah Memasak / Catatan (Opsional):
            </label>
            <textarea
              rows={2}
              placeholder="Misal: Tumis bumbu halus hingga harum, masukkan daging dan masak hingga matang..."
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              className="w-full p-2.5 bg-white border border-[#D5CCC0] rounded-xl text-xs font-sans text-[#0D2214] placeholder:text-[#8D928B] focus:outline-none focus:border-[#235235]"
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="p-3.5 px-5 border-t border-[#E6DED3] bg-white grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#FAF5ED] border border-[#D5CCC0] text-[#1D3324] font-sans font-medium text-[13.5px] py-2.5 rounded-xl hover:bg-neutral-100 transition text-center"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="w-full bg-[#235235] text-white font-sans font-medium text-[13.5px] py-2.5 rounded-xl hover:bg-[#1b432a] active:scale-95 transition text-center shadow-sm flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Simpan Menu Baru</span>
          </button>
        </div>
      </div>
    </div>
  );
};
