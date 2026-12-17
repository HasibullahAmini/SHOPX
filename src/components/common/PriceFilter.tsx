import { DollarSign } from "lucide-react";

interface PriceFilterProps {
  minPrice: number | "";
  maxPrice: number | "";
  onMinChange: (price: number | "") => void;
  onMaxChange: (price: number | "") => void;
}

export default function PriceFilter({
  minPrice,
  maxPrice,
  onMinChange,
  onMaxChange,
}: PriceFilterProps) {
  const inputClasses =
    "w-full min-w-0 rounded-xl border border-border bg-surface/70 py-3.5 pl-9 pr-3 text-sm font-medium text-text shadow-sm backdrop-blur-xl outline-none transition-all duration-300 placeholder:text-muted focus:border-primary/60 focus:bg-surface focus:ring-4 focus:ring-primary/10";

  return (
    <div className="w-full">
      <h3 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-text">
        <DollarSign size={16} className="text-primary" />
        Price Range
      </h3>

      <div className="flex items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <DollarSign
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(event) =>
              onMinChange(
                event.target.value === "" ? "" : Number(event.target.value),
              )
            }
            placeholder="Min"
            aria-label="Minimum price"
            className={inputClasses}
          />
        </div>

        <span className="text-muted">—</span>

        <div className="relative min-w-0 flex-1">
          <DollarSign
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(event) =>
              onMaxChange(
                event.target.value === "" ? "" : Number(event.target.value),
              )
            }
            placeholder="Max"
            aria-label="Maximum price"
            className={inputClasses}
          />
        </div>
      </div>
    </div>
  );
}
