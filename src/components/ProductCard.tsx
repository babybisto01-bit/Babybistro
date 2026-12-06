import { Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice, MenuItem } from '../data/menuData';
import { DietSymbol } from './DietSymbol';
import { FoodImage } from './FoodImage';

interface ProductCardProps {
  item: MenuItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#432719]/10 overflow-hidden transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(67,39,25,0.12)]">
      <div className="relative aspect-[4/3] w-full bg-[#FFF4E8] overflow-hidden">
        <FoodImage
          src={item.image}
          alt={item.name}
          objectPosition={item.imagePosition || 'object-center'}
          label={item.name}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 mb-2 text-xs text-[#292522]/65">
          <div className="flex items-center gap-2 min-w-0">
            <DietSymbol diet={item.diet} detail={item.dietDetail} />
            <span aria-hidden="true">·</span>
            <span className="truncate">{item.servingNote || item.category}</span>
          </div>
          {item.isBestseller && (
            <span className="font-semibold text-[#C85310] whitespace-nowrap shrink-0">
              Bestseller
            </span>
          )}
        </div>

        <h3 className="font-display font-bold text-lg text-[#292522] leading-snug mb-1.5">
          {item.name}
        </h3>

        <p className="text-sm text-[#292522]/75 leading-relaxed line-clamp-2 mb-5 flex-1">
          {item.description}
        </p>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#432719]/10">
          <span className="font-display font-bold text-base text-[#432719] tabular-nums whitespace-nowrap">
            {formatPrice(item.price)}
          </span>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#F47B35] text-[#292522] font-semibold text-sm transition-colors duration-150 hover:bg-[#e56b24] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#432719] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <div className="inline-flex items-center rounded-xl bg-[#432719] text-[#FFFCF8] p-1 gap-1 shrink-0">
              <button
                type="button"
                onClick={() => updateQuantity(item.id, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-[1.5rem] text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
