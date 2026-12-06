import { DietType } from '../data/menuData';

interface DietSymbolProps {
  diet: DietType;
  detail?: string;
  showLabel?: boolean;
}

export function DietSymbol({ diet, detail, showLabel = true }: DietSymbolProps) {
  const isVeg = diet === 'veg';
  const label = isVeg ? 'Veg' : detail ? `Non-Veg · ${detail}` : 'Non-Veg';

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#292522]/75 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[3px] border-[1.5px] ${
          isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]'
        }`}
        aria-hidden="true"
      >
        {isVeg ? (
          <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
        ) : (
          <span className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-b-[6px] border-b-[#B91C1C]" />
        )}
      </span>
      {showLabel && <span>{label}</span>}
    </span>
  );
}
