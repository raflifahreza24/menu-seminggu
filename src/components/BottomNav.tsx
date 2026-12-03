import React from 'react';

interface BottomNavProps {
  currentTab: 'menu' | 'belanja';
  onChangeTab: (tab: 'menu' | 'belanja') => void;
  shoppingBadgeCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onChangeTab,
  shoppingBadgeCount
}) => {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 max-w-[440px] mx-auto bg-[#FAF5ED]/95 backdrop-blur-md border-t border-[#E6DED3] z-40 px-8 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)]"
      aria-label="Navigasi Utama"
    >
      <div className="grid grid-cols-2 gap-4">
        {/* Tab 1: Menu */}
        <button
          onClick={() => onChangeTab('menu')}
          className="flex flex-col items-center justify-center py-1 group focus:outline-none"
        >
          {/* Custom Utensils (Fork & Spoon) Icon matching reference */}
          <svg
            className={`w-6 h-6 transition-colors ${
              currentTab === 'menu' ? 'text-[#235235]' : 'text-[#6B7269]'
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Fork */}
            <path d="M5 2v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V2" />
            <path d="M7 2v20" />
            <path d="M5 5h4" />
            {/* Spoon */}
            <path d="M17 2a3 3 0 0 0-3 3v3a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
            <path d="M17 11v11" />
          </svg>
          <span
            className={`text-[12px] font-sans font-medium mt-1 relative ${
              currentTab === 'menu' ? 'text-[#235235] font-semibold' : 'text-[#6B7269]'
            }`}
          >
            Menu
            {currentTab === 'menu' && (
              <span className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] bg-[#235235] rounded-full" />
            )}
          </span>
        </button>

        {/* Tab 2: Belanja */}
        <button
          data-tour="nav-belanja"
          onClick={() => onChangeTab('belanja')}
          className="flex flex-col items-center justify-center py-1 group focus:outline-none relative"
        >
          {/* Shopping Bag Icon */}
          <svg
            className={`w-6 h-6 transition-colors ${
              currentTab === 'belanja' ? 'text-[#235235]' : 'text-[#6B7269]'
            }`}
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
          <span
            className={`text-[12px] font-sans font-medium mt-1 relative ${
              currentTab === 'belanja' ? 'text-[#235235] font-semibold' : 'text-[#6B7269]'
            }`}
          >
            Belanja
            {currentTab === 'belanja' && (
              <span className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] bg-[#235235] rounded-full" />
            )}
          </span>
          {typeof shoppingBadgeCount === 'number' && shoppingBadgeCount > 0 && (
            <span className="absolute top-0 right-6 bg-[#B95D43] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center">
              {shoppingBadgeCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};
