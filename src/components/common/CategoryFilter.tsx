import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, LayoutGrid } from "lucide-react";

interface CategoryFilterProps {
  categories: string[];
  value: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedCategory = value === "all" ? "All Categories" : value;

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

  const options = [
    { label: "All Categories", value: "all" },
    ...categories.map((category) => ({
      label: category,
      value: category,
    })),
  ];

  return (
    <div className="w-full" ref={dropdownRef}>
      <label className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-text">
        <LayoutGrid size={16} className="text-primary" />
        Category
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
          <span className="truncate">{selectedCategory}</span>

          <ChevronDown
            size={17}
            className={`shrink-0 text-muted transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-label="Product categories"
            className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-border bg-surface/95 p-1.5 shadow-xl shadow-black/10 backdrop-blur-2xl"
          >
            {options.map((option) => {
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
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm capitalize transition-all duration-200 ${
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
  