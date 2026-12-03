import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronRight, ChevronLeft, Sparkles, Check } from 'lucide-react';

export const TOUR_COMPLETED_KEY = 'menu_seminggu_tour_completed_v1';

interface TourStep {
  id: string;
  selector?: string;
  title: string;
  description: string;
  emoji: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    emoji: '🌿',
    title: 'Selamat Datang di Menu Seminggu!',
    description:
      'Rencanakan masakan harian keluarga tanpa bingung lagi. Yuk ikuti panduan singkat 30 detik untuk mengenal fitur utamanya.'
  },
  {
    id: 'schedule',
    selector: '[data-tour="schedule"]',
    emoji: '📅',
    title: 'Pilih Hari & Jadwal Seminggu',
    description:
      'Ketuk hari apa saja (Senin–Minggu) untuk melihat menu masakan hari tersebut. Tanggal otomatis mengikuti kalender real minggu ini.'
  },
  {
    id: 'dish-actions',
    selector: '[data-tour="dish-actions"]',
    emoji: '🍲',
    title: 'Lihat Resep & Ganti Menu',
    description:
      'Tekan "Lihat resep" untuk membaca takaran bahan & langkah memasak. Tekan "Ganti sayur dan lauk" untuk mengganti menu atau menambahkan resep buatan Anda sendiri.'
  },
  {
    id: 'header-controls',
    selector: '[data-tour="header-controls"]',
    emoji: '👥',
    title: 'Atur Porsi & Unduh PDF',
    description:
      'Sesuaikan jumlah porsi (1–5 orang) agar takaran bumbu otomatis terhitung. Anda juga bisa mengunduh jadwal & daftar belanja ke PDF.'
  },
  {
    id: 'nav-belanja',
    selector: '[data-tour="nav-belanja"]',
    emoji: '🛍️',
    title: 'Daftar Belanja Otomatis',
    description:
      'Semua bahan dari menu seminggu langsung dirangkum di tab Belanja. Tinggal centang stok di rumah atau bahan yang sudah dibeli di pasar!'
  }
];

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface OnboardingTourProps {
  isOpen: boolean;
  onClose: () => void;
}

function findVisibleElement(selector?: string): HTMLElement | null {
  if (!selector) return null;
  const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
  return (
    elements.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }) || null
  );
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ isOpen, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768
  });

  const currentStep = TOUR_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  const updateTargetPosition = useCallback(() => {
    setViewport({ width: window.innerWidth, height: window.innerHeight });

    if (!currentStep?.selector) {
      setTargetRect(null);
      return;
    }

    const el = findVisibleElement(currentStep.selector);
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    const pad = 6;
    setTargetRect({
      top: r.top - pad,
      left: r.left - pad,
      width: r.width + pad * 2,
      height: r.height + pad * 2
    });
  }, [currentStep]);

  // Reset to step 0 whenever reopened
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen]);

  // Scroll target into view and measure on step change / resize / scroll
  useEffect(() => {
    if (!isOpen) return;

    const el = findVisibleElement(currentStep?.selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    // Measure immediately and again after smooth scroll settles
    updateTargetPosition();
    const t1 = window.setTimeout(updateTargetPosition, 160);
    const t2 = window.setTimeout(updateTargetPosition, 380);

    window.addEventListener('resize', updateTargetPosition);
    window.addEventListener('scroll', updateTargetPosition, true);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', updateTargetPosition);
      window.removeEventListener('scroll', updateTargetPosition, true);
    };
  }, [isOpen, stepIndex, currentStep, updateTargetPosition]);

  const finishTour = useCallback(() => {
    try {
      localStorage.setItem(TOUR_COMPLETED_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    onClose();
  }, [onClose]);

  const handleNext = useCallback(() => {
    if (isLast) {
      finishTour();
    } else {
      setStepIndex((i) => i + 1);
    }
  }, [isLast, finishTour]);

  const handlePrev = useCallback(() => {
    if (!isFirst) {
      setStepIndex((i) => i - 1);
    }
  }, [isFirst]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishTour();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, finishTour, handleNext, handlePrev]);

  if (!isOpen) return null;

  // Compute responsive tooltip position
  const tooltipWidth = Math.min(340, viewport.width - 32);
  const estimatedTooltipHeight = 235;
  const margin = 14;

  let tooltipStyle: React.CSSProperties;
  if (!targetRect) {
    // Centered welcome card
    tooltipStyle = {
      top: '50%',
      left: '50%',
      width: `${tooltipWidth}px`,
      transform: 'translate(-50%, -50%)'
    };
  } else {
    const spaceBelow = viewport.height - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;

    let top: number;
    if (spaceBelow >= estimatedTooltipHeight + margin) {
      top = targetRect.top + targetRect.height + margin;
    } else if (spaceAbove >= estimatedTooltipHeight + margin) {
      top = targetRect.top - estimatedTooltipHeight - margin;
    } else {
      // Fallback: place cleanly inside viewport without clipping
      top = Math.max(
        16,
        Math.min(
          viewport.height - estimatedTooltipHeight - 16,
          spaceBelow >= spaceAbove
            ? targetRect.top + targetRect.height + 10
            : targetRect.top - estimatedTooltipHeight - 10
        )
      );
    }

    const centeredLeft = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
    const left = Math.max(16, Math.min(viewport.width - tooltipWidth - 16, centeredLeft));

    tooltipStyle = {
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      width: `${tooltipWidth}px`
    };
  }

  return (
    <div
      className="fixed inset-0 z-[70] pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-step-title"
    >
      {/* Backdrop when no spotlight target (Step 0) */}
      {!targetRect && (
        <div
          className="fixed inset-0 bg-[#0D2214]/55 backdrop-blur-[2px] transition-opacity duration-300"
          onClick={finishTour}
        />
      )}

      {/* Animated Spotlight Cutout */}
      {targetRect && (
        <>
          {/* Click-outside blocker */}
          <div className="fixed inset-0" onClick={finishTour} />
          <div
            className="fixed rounded-2xl pointer-events-none transition-all duration-300 ease-out ring-2 ring-[#F2C4B0] ring-offset-2 ring-offset-transparent"
            style={{
              top: `${targetRect.top}px`,
              left: `${targetRect.left}px`,
              width: `${targetRect.width}px`,
              height: `${targetRect.height}px`,
              boxShadow: '0 0 0 9999px rgba(13, 34, 20, 0.58)'
            }}
          />
        </>
      )}

      {/* Animated Tooltip Card */}
      <div
        className="fixed z-[75] bg-[#FAF5ED] border border-[#E6DED3] rounded-2xl shadow-2xl p-4 sm:p-5 transition-all duration-300 ease-out"
        style={tooltipStyle}
      >
        {/* Top Row: Step Pill & Close */}
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold text-[#9C4A33] bg-[#F6E8E0] border border-[#E9CFC2] px-2.5 py-0.5 rounded-full">
            <Sparkles className="w-3 h-3" />
            <span>
              Panduan {stepIndex + 1} / {TOUR_STEPS.length}
            </span>
          </span>
          <button
            onClick={finishTour}
            className="p-1 rounded-full text-[#5E665E] hover:text-[#0D2214] hover:bg-[#EFE8DC] transition cursor-pointer"
            aria-label="Tutup panduan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#E6DED3] flex items-center justify-center text-xl flex-shrink-0 shadow-2xs">
            {currentStep.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <h3
              id="tour-step-title"
              className="font-serif font-bold text-[17px] text-[#0D2214] leading-snug"
            >
              {currentStep.title}
            </h3>
            <p className="text-[12.5px] font-sans text-[#4A4E49] leading-relaxed mt-1.5">
              {currentStep.description}
            </p>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-4 mb-3.5">
          {TOUR_STEPS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setStepIndex(idx)}
              aria-label={`Langkah ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === stepIndex
                  ? 'w-6 bg-[#235235]'
                  : idx < stepIndex
                  ? 'w-2 bg-[#8FB39A]'
                  : 'w-2 bg-[#DDD4C6]'
              }`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6DED3]">
          {isFirst ? (
            <button
              onClick={finishTour}
              className="text-[12.5px] font-sans font-medium text-[#6B7269] hover:text-[#0D2214] px-2 py-1.5 rounded-lg transition cursor-pointer"
            >
              Lewati
            </button>
          ) : (
            <button
              onClick={handlePrev}
              className="inline-flex items-center gap-1 text-[12.5px] font-sans font-medium text-[#1D3324] bg-white border border-[#D5CCC0] hover:bg-[#F4EFE6] px-3 py-1.5 rounded-xl transition cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          )}

          <button
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-sans font-semibold text-white bg-[#235235] hover:bg-[#1b432a] active:scale-95 px-4 py-2 rounded-xl shadow-xs transition cursor-pointer"
          >
            {isLast ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Mulai Memasak</span>
              </>
            ) : (
              <>
                <span>{isFirst ? 'Mulai Panduan' : 'Lanjut'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
