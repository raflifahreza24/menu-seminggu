import React, { useState, useEffect } from 'react';
import type { WeeklyPlan, UserShoppingState, PlanDay } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { MenuPage } from './pages/MenuPage';
import { ShoppingPage } from './pages/ShoppingPage';
import { RecipeModal } from './components/RecipeModal';
import { DishPickerModal } from './components/DishPickerModal';
import { PortionModal } from './components/PortionModal';
import { PeriodModal } from './components/PeriodModal';
import { PdfModal } from './components/PdfModal';
import { OnboardingTour, TOUR_COMPLETED_KEY } from './components/OnboardingTour';
import {
  loadWeeklyPlan,
  saveWeeklyPlan,
  loadShoppingState,
  saveShoppingState
} from './utils/storage';
import { createReferenceDemoPlan } from './utils/planHelper';
import { calculateShoppingList } from './utils/shoppingCalc';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'menu' | 'belanja'>(() => {
    return window.location.pathname === '/belanja' ? 'belanja' : 'menu';
  });

  // Check URL param for isolated test condition: ?demo=1 or ?test=1
  const isTestMode = new URLSearchParams(window.location.search).get('demo') === '1' ||
                     new URLSearchParams(window.location.search).get('test') === '1';

  // In test mode: use memory-isolated reference demo plan so user plan in localStorage is never overwritten
  const [testPlan, setTestPlan] = useState<WeeklyPlan>(() => createReferenceDemoPlan());
  const [userPlan, setUserPlan] = useState<WeeklyPlan | null>(() => loadWeeklyPlan());

  const activePlan = isTestMode ? testPlan : userPlan;

  const [shoppingState, setShoppingState] = useState<UserShoppingState>(() => loadShoppingState());

  // Modal States
  const [isRecipeOpen, setIsRecipeOpen] = useState(false);
  const [isDishPickerOpen, setIsDishPickerOpen] = useState(false);
  const [isPortionOpen, setIsPortionOpen] = useState(false);
  const [isPeriodOpen, setIsPeriodOpen] = useState(false);
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);

  // Auto-show animated tour once for first-time visitors
  useEffect(() => {
    if (isTestMode) return;
    try {
      const completed = localStorage.getItem(TOUR_COMPLETED_KEY);
      if (!completed && currentTab === 'menu') {
        const timer = window.setTimeout(() => setIsTourOpen(true), 500);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // ignore storage errors
    }
  }, [isTestMode]);

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/belanja') {
        setCurrentTab('belanja');
      } else {
        setCurrentTab('menu');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleChangeTab = (tab: 'menu' | 'belanja') => {
    setCurrentTab(tab);
    const targetPath = tab === 'belanja' ? '/belanja' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath + window.location.search);
    }
  };

  const handleSelectDay = (index: number) => {
    if (!activePlan) return;
    const updated: WeeklyPlan = {
      ...activePlan,
      selectedDayIndex: index
    };
    if (isTestMode) {
      setTestPlan(updated);
    } else {
      setUserPlan(updated);
      saveWeeklyPlan(updated);
    }
  };

  const handleSaveDay = (updatedDay: PlanDay) => {
    if (!activePlan) return;
    const updatedDays = activePlan.days.map((d, idx) =>
      idx === activePlan.selectedDayIndex ? updatedDay : d
    );
    const updatedPlan: WeeklyPlan = {
      ...activePlan,
      days: updatedDays
    };
    if (isTestMode) {
      setTestPlan(updatedPlan);
    } else {
      setUserPlan(updatedPlan);
      saveWeeklyPlan(updatedPlan);
    }
  };

  const handleSaveDayPortion = (newServings: number) => {
    if (!activePlan) return;
    const updatedDays = activePlan.days.map((d, idx) =>
      idx === activePlan.selectedDayIndex ? { ...d, servings: newServings } : d
    );
    const updatedPlan: WeeklyPlan = {
      ...activePlan,
      days: updatedDays
    };
    if (isTestMode) {
      setTestPlan(updatedPlan);
    } else {
      setUserPlan(updatedPlan);
      saveWeeklyPlan(updatedPlan);
    }
  };

  const handleSaveWeeklyPortion = (newServings: number) => {
    if (!activePlan) return;
    const oldDefault = activePlan.defaultServings;
    const updatedDays = activePlan.days.map((d) =>
      d.servings === oldDefault ? { ...d, servings: newServings } : d
    );
    const updatedPlan: WeeklyPlan = {
      ...activePlan,
      defaultServings: newServings,
      days: updatedDays
    };
    if (isTestMode) {
      setTestPlan(updatedPlan);
    } else {
      setUserPlan(updatedPlan);
      saveWeeklyPlan(updatedPlan);
    }
  };

  const handleApplyNewPlan = (newPlan: WeeklyPlan) => {
    if (isTestMode) {
      setTestPlan(newPlan);
    } else {
      setUserPlan(newPlan);
      saveWeeklyPlan(newPlan);
    }
  };

  const handleUpdateShoppingState = (newState: UserShoppingState) => {
    setShoppingState(newState);
    if (!isTestMode) {
      saveShoppingState(newState);
    }
  };

  const shoppingItems = calculateShoppingList(activePlan, shoppingState);
  const pendingCount = shoppingItems.filter((i) => !i.isCompleted).length;

  const selectedDay = activePlan ? activePlan.days[activePlan.selectedDayIndex] || activePlan.days[0] : null;

  const handleStartTour = () => {
    if (currentTab !== 'menu') {
      handleChangeTab('menu');
    }
    setIsTourOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF5ED] flex flex-col text-[#0D2214] selection:bg-[#235235] selection:text-white">
      {/* Top Header (Full width on desktop) */}
      <Header
        currentTab={currentTab}
        onChangeTab={handleChangeTab}
        shoppingBadgeCount={pendingCount}
        onStartTour={handleStartTour}
      />

      {/* Main Content Area: Responsive container (430px on mobile, 1024px on desktop) */}
      <main className="w-full max-w-[430px] lg:max-w-[1024px] mx-auto min-h-[calc(100vh-60px)] px-0 lg:px-4 flex flex-col">
        {currentTab === 'menu' && activePlan ? (
          <MenuPage
            plan={activePlan}
            onSelectDay={handleSelectDay}
            onOpenPeriodModal={() => setIsPeriodOpen(true)}
            onOpenPdfModal={() => setIsPdfOpen(true)}
            onOpenPortionModal={() => setIsPortionOpen(true)}
            onViewRecipe={() => setIsRecipeOpen(true)}
            onChangeDish={() => setIsDishPickerOpen(true)}
          />
        ) : (
          <ShoppingPage
            plan={activePlan}
            shoppingState={shoppingState}
            onUpdateShoppingState={handleUpdateShoppingState}
            onGoToMenu={() => handleChangeTab('menu')}
          />
        )}

        {/* Bottom Navigation (Mobile Only, hidden on desktop) */}
        <div className="lg:hidden">
          <BottomNav
            currentTab={currentTab}
            onChangeTab={handleChangeTab}
            shoppingBadgeCount={pendingCount}
          />
        </div>

        {/* Modals & Dialogs */}
        {activePlan && selectedDay && (
          <>
            <RecipeModal
              isOpen={isRecipeOpen}
              onClose={() => setIsRecipeOpen(false)}
              day={selectedDay}
            />

            <DishPickerModal
              isOpen={isDishPickerOpen}
              onClose={() => setIsDishPickerOpen(false)}
              day={selectedDay}
              onSaveDay={handleSaveDay}
            />

            <PortionModal
              isOpen={isPortionOpen}
              onClose={() => setIsPortionOpen(false)}
              day={selectedDay}
              defaultServings={activePlan.defaultServings}
              onSaveDayPortion={handleSaveDayPortion}
              onSaveWeeklyPortion={handleSaveWeeklyPortion}
            />

            <PeriodModal
              isOpen={isPeriodOpen}
              onClose={() => setIsPeriodOpen(false)}
              activePlan={activePlan}
              shoppingState={shoppingState}
              onApplyNewPlan={handleApplyNewPlan}
            />

            <PdfModal
              isOpen={isPdfOpen}
              onClose={() => setIsPdfOpen(false)}
              plan={activePlan}
              shoppingState={shoppingState}
            />
          </>
        )}

        {/* Animated Onboarding Tour */}
        <OnboardingTour
          isOpen={isTourOpen}
          onClose={() => setIsTourOpen(false)}
        />
      </main>
    </div>
  );
};

export default App;
