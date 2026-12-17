import { Search, X } from "lucide-react";

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <div className="group relative w-full">
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-primary"
        aria-hidden="true"
      />

      <input
        type="search"
        value={value}
        maxLength={100}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full rounded-2xl border border-border bg-surface/70 py-4 pl-12 pr-12 text-sm text-text shadow-sm backdrop-blur-xl outline-none transition-all duration-300 placeholder:text-muted focus:border-primary/50 focus:bg-surface focus:ring-4 focus:ring-primary/10"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted transition hover:bg-background hover:text-text"
        >
          <X size={17} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
