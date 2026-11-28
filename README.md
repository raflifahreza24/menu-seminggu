# Menu Seminggu (Weekly Meal Planner)

A modern, responsive, and offline-first Indonesian weekly meal planning and grocery list web application. Designed with pixel-perfect precision based on "Menata Bareng" design guidelines, featuring dual-screen optimization for mobile smartphones and desktop laptops.

---

## 🌟 Key Features

- **7-Day Meal Planning**: Automatically generates balanced weekly meal plans featuring authentic Indonesian home-cooked dishes (e.g., *Ayam Kecap & Sayur Bening*, *Soto Ayam*, *Tempe Orek & Sayur Sop*).
- **Pixel-Perfect Responsive UI**:
  - **Mobile View**: Optimized single-column layout with horizontal date selectors, dish preview cards, next-menu quick links, and bottom navigation bar.
  - **Desktop View**: Side-by-side split grid with interactive dish card (left) and 7-day schedule matrix with active sage highlights (right).
- **Dynamic Portion Scaling**: Seamlessly toggle between 1, 2, 3, 4, 5, or 6 portions. Ingredient quantities adjust automatically across all recipes and grocery calculations.
- **Recipe & Cooking Guide**: In-depth modal dialogs showing clear ingredient measurements and step-by-step cooking instructions for main dishes, side dishes, and vegetables.
- **Smart Dish Replacement**: Easily swap main dishes or side dishes on any day while keeping the rest of the week intact.
- **Automated Grocery Aggregator**:
  - Automatically calculates total shopping quantities based on planned recipes and portions.
  - Categorized under fresh produce, protein, seasonings, and pantry staples.
  - Household inventory tracker: deducts on-hand items to determine exact net purchase quantities.
  - Custom item addition & checklist management.
- **Offline Vector PDF Export**: Download crisp, print-ready PDFs for:
  1. *Weekly Meal Schedule*
  2. *Weekly Meal Schedule + Complete Categorized Grocery Checklist*
- **Offline-First & Privacy Focused**:
  - No account registration or server backend required.
  - All plan data and shopping states are stored securely in the browser's `localStorage`.
  - Offline Service Worker support.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography**: Google Fonts (*Lora SemiBold* for serif headings, *Inter* for clean UI body text) hosted locally
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) + [jspdf-autotable](https://github.com/simonbengtsson/jsPDF-AutoTable)
- **Quality & Testing**: ESLint, Puppeteer Core (E2E headless verification)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or newer recommended)
- `npm` or `pnpm` / `yarn`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/raflifahreza24/menu-seminggu.git
   cd menu-seminggu
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

### Production Build

To build the static production bundle:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📱 Visual Testing / Demo Mode

To view the reference preview matching the design specification (frozen simulation for 23–29 November 2026, 2 portions, with Friday 27 November active):
- Navigate to `http://localhost:5173/?demo=1` or `http://localhost:5173/?test=1`
- Demo mode operates in memory and will never overwrite your saved personal meal plans.

---

## 👤 Author

**Rafli Fahreza**
- GitHub: [@raflifahreza24](https://github.com/raflifahreza24)

---

## 📄 License

This project is created for personal and educational use. Design reference inspired by **Menata Bareng**.
