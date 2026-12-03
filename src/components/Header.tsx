import React from 'react';
import { Compass } from 'lucide-react';

interface HeaderProps {
  currentTab?: 'menu' | 'belanja';
  onChangeTab?: (tab: 'menu' | 'belanja') => void;
  shoppingBadgeCount?: number;
  onStartTour?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab = 'menu',
  onChangeTab,
  shoppingBadgeCount,
  onStartTour
}) => {
  return (
    <header className="w-full border-b border-[#E6DED3] bg-[#FAF5ED] py-3 px-4 lg:px-6">
      <div className="max-w-[1024px] mx-auto flex items-center justify-between gap-2">
        {/* Left: Brand Identity */}
        <div className="flex items-center">
          {/* Logo Leaf */}
          <img
            src="/images/logo-leaf.png"
            alt="Logo Menu Seminggu"
            className="w-8 h-8 object-contain flex-shrink-0"
          />

          {/* Desktop Divider */}
          <div className="hidden lg:block w-[1px] h-6 bg-[#D5CCC0] mx-3 flex-shrink-0" />

          {/* Brand Text */}
          <div className="flex flex-col ml-2.5 lg:ml-0">
            <span className="font-serif font-bold text-[18.5px] leading-[1.15] text-[#0D2214] tracking-tight">
              Menu Seminggu
            </span>
            <span className="font-sans text-[11.5px] leading-tight text-[#5E665E]">
              oleh Menata Bareng
            </span>
          </div>
        </div>

        {/* Right: Panduan (Mobile + Desktop left of Menu) & Desktop Navigation */}
        <div className="flex items-center gap-2.5">
          {onStartTour && (
            <button
              onClick={onStartTour}
              className="flex items-center gap-1.5 px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-xl text-[12.5px] lg:text-[13.5px] font-sans font-medium bg-[#F7ECE4] hover:bg-[#F0DFD3] border border-[#E6CBB9] text-[#8F432C] active:scale-95 transition cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              title="Mulai panduan singkat cara memakai aplikasi"
            >
              <Compass className="w-4 h-4 text-[#B95D43] flex-shrink-0" />
              <span>Panduan</span>
            </button>
          )}

          {onChangeTab && (
            <nav className="hidden lg:flex items-center gap-2.5" aria-label="Navigasi Desktop">
              {/* Menu Button */}
              <button
                onClick={() => onChangeTab('menu')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13.5px] font-sans font-medium transition cursor-pointer ${
                  currentTab === 'menu'
                    ? 'bg-[#235235] text-white shadow-xs'
                    : 'bg-white border border-[#D5CCC0] text-[#1D3324] hover:bg-[#FAF5ED]'
                }`}
              >
                {/* Fork & Spoon / Utensils Icon */}
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 2v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V2" />
                  <path d="M7 2v20" />
                  <path d="M5 5h4" />
                  <path d="M17 2a3 3 0 0 0-3 3v3a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
                  <path d="M17 11v11" />
                </svg>
                <span>Menu</span>
              </button>

              {/* Belanja Button */}
              <button
                data-tour="nav-belanja"
                onClick={() => onChangeTab('belanja')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13.5px] font-sans font-medium transition cursor-pointer relative ${
                  currentTab === 'belanja'
                    ? 'bg-[#235235] text-white shadow-xs'
                    : 'bg-white border border-[#D5CCC0] text-[#1D3324] hover:bg-[#FAF5ED]'
                }`}
              >
                {/* Shopping Bag Icon */}
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>Belanja</span>
                {typeof shoppingBadgeCount === 'number' && shoppingBadgeCount > 0 && (
                  <span className="ml-1 bg-[#B95D43] text-white text-[10.5px] font-bold px-1.5 py-0.2 rounded-full">
                    {shoppingBadgeCount}
                  </span>
                )}
              </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};
