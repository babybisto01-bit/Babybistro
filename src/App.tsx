import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { ActiveView, Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { CartProvider, useCart } from './context/CartContext';
import { MenuCategory } from './data/menuData';

function BabyBistroApp() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const { totalItems, isCartOpen, openCart, lastAddedName } = useCart();

  const handleNavigate = (view: ActiveView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'menu') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId && sectionId !== 'top') {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreMenu = (category: MenuCategory | 'All' = 'All') => {
    setSelectedCategory(category);
    setActiveView('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FFFCF8] text-[#292522]">
      <Header activeView={activeView} onNavigate={handleNavigate} />

      <div className="flex-1">
        {activeView === 'home' ? (
          <HomePage onExploreMenu={handleExploreMenu} />
        ) : (
          <MenuPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />

      {/* Subtle Add-to-Cart confirmation toast */}
      {lastAddedName && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#432719] text-[#FFFCF8] shadow-xl border border-white/10"
        >
          <span className="text-sm font-medium">
            Added <strong className="font-semibold">{lastAddedName}</strong>
          </span>
          <button
            type="button"
            onClick={openCart}
            className="text-xs font-bold text-[#F47B35] hover:underline whitespace-nowrap cursor-pointer"
          >
            View Cart ({totalItems})
          </button>
        </div>
      )}

      {/* Mobile Sticky Bottom Order Bar (compact <= 56px height) */}
      {!isCartOpen && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFCF8]/95 backdrop-blur-md border-t border-[#432719]/10 px-4 py-2">
          {totalItems > 0 ? (
            <button
              type="button"
              onClick={openCart}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#432719] text-[#FFFCF8] font-bold text-sm flex items-center justify-between cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#F47B35]" aria-hidden="true" />
                <span className="tabular-nums">
                  View Cart · {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
              </span>
              <span className="text-[#F47B35]">Checkout →</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleExploreMenu('All')}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F47B35] text-[#292522] font-bold text-sm flex items-center justify-center cursor-pointer"
            >
              Order Now
            </button>
          )}
        </div>
      )}

      <CartDrawer onBrowseMenu={() => handleExploreMenu('All')} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BabyBistroApp />
    </CartProvider>
  );
}
