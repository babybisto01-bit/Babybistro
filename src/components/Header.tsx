import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export type ActiveView = 'home' | 'menu';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView, sectionId?: string) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: ActiveView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFCF8]/95 backdrop-blur-md border-b border-[#432719]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          className="font-display font-extrabold text-xl md:text-2xl tracking-tight text-[#432719] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B35] rounded"
        >
          Baby <span className="text-[#D95E1A]">Bistro</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#292522]/80"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'top');
            }}
            className={`py-1 transition-colors hover:text-[#432719] hover:underline underline-offset-4 decoration-[#F47B35] decoration-2 whitespace-nowrap shrink-0 ${
              activeView === 'home' ? 'text-[#432719] font-semibold' : ''
            }`}
          >
            Home
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('menu');
            }}
            className={`py-1 transition-colors hover:text-[#432719] hover:underline underline-offset-4 decoration-[#F47B35] decoration-2 whitespace-nowrap shrink-0 ${
              activeView === 'menu' ? 'text-[#432719] font-semibold' : ''
            }`}
          >
            Our Menu
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'about');
            }}
            className="py-1 transition-colors hover:text-[#432719] hover:underline underline-offset-4 decoration-[#F47B35] decoration-2 whitespace-nowrap shrink-0"
          >
            About Us
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'contact');
            }}
            className="py-1 transition-colors hover:text-[#432719] hover:underline underline-offset-4 decoration-[#F47B35] decoration-2 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Cart & Primary Order Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping cart, ${totalItems} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFF4E8] text-[#432719] hover:bg-[#F47B35]/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#432719] cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#432719] text-[#FFFCF8] text-[11px] font-bold flex items-center justify-center tabular-nums">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('menu')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#432719] text-[#FFFCF8] text-sm font-semibold hover:bg-[#593522] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B35] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#432719]/15 text-[#432719] hover:bg-[#FFF4E8] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#432719]/10 bg-[#FFFCF8] px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'top')}
            className="w-full text-left px-3 py-3 rounded-xl text-base font-medium text-[#292522] hover:bg-[#FFF4E8] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('menu')}
            className="w-full text-left px-3 py-3 rounded-xl text-base font-medium text-[#292522] hover:bg-[#FFF4E8] transition-colors cursor-pointer"
          >
            Our Menu
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'about')}
            className="w-full text-left px-3 py-3 rounded-xl text-base font-medium text-[#292522] hover:bg-[#FFF4E8] transition-colors cursor-pointer"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'contact')}
            className="w-full text-left px-3 py-3 rounded-xl text-base font-medium text-[#292522] hover:bg-[#FFF4E8] transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
