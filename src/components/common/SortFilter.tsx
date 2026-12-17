import { useEffect, useRef, useState } from "react";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";

interface SortFilterProps {
  value: string;
  onChange: (value: string) => void;
}

const sortOptions = [
  { label: "Recommended", value: "default" },
  { label: "Price: Low to High", value: "low-to-high" },
  { label: "Price: High to Low", value: "high-to-low" },
  { label: "Highest Rated", value: "rating-high-to-low" },
  { label: "Lowest Rated", value: "rating-low-to-high" },
];

export default function SortFilter({ value, onChange }: SortFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    sortOptions.find((option) => option.value === value) ?? sortOptions[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full" ref={dropdownRef}>
      <label className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-text">
        <ArrowUpDown size={16} className="text-primary" />
        Sort Products
      </label>

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`flex w-full items-center justify-between rounded-xl border bg-surface/70 px-4 py-3.5 text-left text-sm font-medium text-text shadow-sm backdrop-blur-xl transition-all duration-300 ${
            isOpen
              ? "border-primary/60 ring-4 ring-primary/10"
              : "border-border hover:border-primary/40"
          }`}
        >
          <span>{selectedOption.label}</span>

          <ChevronDown
            size={17}
            className={`text-muted transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-label="Sort products"
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface/95 p-1.5 shadow-xl shadow-black/10 backdrop-blur-2xl"
          >
            {sortOptions.map((option) => {
              const isSelected = value === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm transition-all duration-200 ${
                    isSelected
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-text hover:bg-background"
                  }`}
                >
                  {option.label}

                  {isSelected && <Check size={16} />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
