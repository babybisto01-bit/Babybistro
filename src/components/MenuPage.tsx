import { Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import {
  DietType,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  SPECIAL_OFFERS,
} from '../data/menuData';
import { SITE_CONFIG } from '../data/siteConfig';
import { ProductCard } from './ProductCard';

interface MenuPageProps {
  selectedCategory: MenuCategory | 'All';
  onSelectCategory: (category: MenuCategory | 'All') => void;
}

type DietFilter = 'all' | DietType;

export function MenuPage({ selectedCategory, onSelectCategory }: MenuPageProps) {
  const { totalItems, openCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (dietFilter !== 'all' && item.diet !== dietFilter) {
        return false;
      }
      if (normalizedQuery) {
        const matchName = item.name.toLowerCase().includes(normalizedQuery);
        const matchDesc = item.description.toLowerCase().includes(normalizedQuery);
        const matchCat = item.category.toLowerCase().includes(normalizedQuery);
        const matchSub = item.subGroup?.toLowerCase().includes(normalizedQuery);
        return matchName || matchDesc || matchCat || Boolean(matchSub);
      }
      return true;
    });
  }, [selectedCategory, dietFilter, normalizedQuery]);

  const categoriesToDisplay = useMemo(() => {
    if (selectedCategory !== 'All') {
      return MENU_CATEGORIES.filter((c) => c.id === selectedCategory);
    }
    return MENU_CATEGORIES.filter((c) =>
      filteredItems.some((item) => item.category === c.id)
    );
  }, [selectedCategory, filteredItems]);

  const resetFilters = () => {
    setSearchQuery('');
    setDietFilter('all');
    onSelectCategory('All');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Page Title & Search / Diet Controls */}
      <div className="bg-[#FFF4E8] rounded-3xl border border-[#432719]/10 p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#C85310] mb-1">
              {SITE_CONFIG.brandName} · {SITE_CONFIG.shortLocation}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#432719] tracking-tight">
              Our Complete Menu
            </h1>
            <p className="text-sm sm:text-base text-[#292522]/75 mt-2 max-w-xl">
              Freshly cooked burgers, fries, sandwiches, Maggi, Indo-Chinese, and 300 ml shakes.
              Add items to your bag and send your order directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#432719]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, fries, Maggi..."
                aria-label="Search menu items"
                className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-xl bg-white border border-[#432719]/15 text-sm text-[#292522] placeholder:text-[#292522]/45 focus:outline-none focus:border-[#F47B35]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#292522]/50 hover:text-[#432719] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Segmented Veg / Non-Veg Filter */}
            <div
              className="inline-flex items-center p-1 rounded-xl bg-white border border-[#432719]/15 shrink-0"
              role="group"
              aria-label="Dietary filter"
            >
              <button
                type="button"
                onClick={() => setDietFilter('all')}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  dietFilter === 'all'
                    ? 'bg-[#432719] text-[#FFFCF8]'
                    : 'text-[#292522]/75 hover:text-[#432719]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setDietFilter('veg')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  dietFilter === 'veg'
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#292522]/75 hover:text-[#15803D]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    dietFilter === 'veg' ? 'bg-white' : 'bg-[#15803D]'
                  }`}
                  aria-hidden="true"
                />
                <span>Veg</span>
              </button>
              <button
                type="button"
                onClick={() => setDietFilter('non-veg')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  dietFilter === 'non-veg'
                    ? 'bg-[#B91C1C] text-white'
                    : 'text-[#292522]/75 hover:text-[#B91C1C]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    dietFilter === 'non-veg' ? 'bg-white' : 'bg-[#B91C1C]'
                  }`}
                  aria-hidden="true"
                />
                <span>Non-Veg</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Navigation Tabs */}
      <div className="flex items-center justify-between gap-4 mb-8 pb-2 overflow-x-auto">
        <div className="flex items-center gap-2" role="tablist" aria-label="Menu categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => onSelectCategory('All')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#432719] text-[#FFFCF8]'
                : 'bg-[#FFF4E8] text-[#432719] hover:bg-[#F47B35]/20'
            }`}
          >
            All Items
          </button>

          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-[#432719] text-[#FFFCF8]'
                  : 'bg-[#FFF4E8] text-[#432719] hover:bg-[#F47B35]/20'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {totalItems > 0 && (
          <button
            type="button"
            onClick={openCart}
            className="hidden md:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#F47B35] text-[#292522] text-sm font-bold hover:bg-[#e56b24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">View Cart ({totalItems})</span>
          </button>
        )}
      </div>

      {/* Menu Grid Grouped by Category */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#FFF4E8] rounded-3xl border border-[#432719]/10 p-10 text-center">
          <h2 className="font-display font-bold text-xl text-[#432719] mb-2">
            No matching dishes found
          </h2>
          <p className="text-sm text-[#292522]/75 mb-5">
            Try clearing your search or switching back to all categories and dietary choices.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#432719] text-[#FFFCF8] text-sm font-semibold hover:bg-[#593522] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {categoriesToDisplay.map((category) => {
            const categoryItems = filteredItems.filter((item) => item.category === category.id);
            if (categoryItems.length === 0) return null;

            const subGroups = Array.from(
              new Set(categoryItems.map((item) => item.subGroup).filter(Boolean))
            ) as string[];

            return (
              <section key={category.id} aria-labelledby={`heading-${category.id}`}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#432719]/10">
                  <div>
                    <h2
                      id={`heading-${category.id}`}
                      className="font-display font-bold text-2xl text-[#432719]"
                    >
                      {category.title}
                    </h2>
                    <p className="text-sm text-[#292522]/65 mt-0.5">{category.subtitle}</p>
                  </div>
                  <span className="text-xs font-medium text-[#292522]/60 tabular-nums">
                    {categoryItems.length} {categoryItems.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {subGroups.length > 0 ? (
                  <div className="space-y-10">
                    {subGroups.map((group) => {
                      const groupItems = categoryItems.filter((item) => item.subGroup === group);
                      return (
                        <div key={group}>
                          <h3 className="font-display font-bold text-base text-[#C85310] mb-4">
                            {group}
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                            {groupItems.map((item) => (
                              <ProductCard key={item.id} item={item} />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {categoryItems.map((item) => (
                      <ProductCard key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {selectedCategory === 'All' && dietFilter !== 'non-veg' && !normalizedQuery && (
            <section aria-labelledby="heading-combos">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#432719]/10">
                <div>
                  <h2 id="heading-combos" className="font-display font-bold text-2xl text-[#432719]">
                    Meal Combos & Offers
                  </h2>
                  <p className="text-sm text-[#292522]/65 mt-0.5">
                    Curated pairings for solo cravings and group hangouts (combo prices editable)
                  </p>
                </div>
                <span className="text-xs font-medium text-[#292522]/60 tabular-nums">
                  {SPECIAL_OFFERS.length} combos
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {SPECIAL_OFFERS.map((combo) => (
                  <ProductCard key={combo.id} item={combo} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
