import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

import ProductCard from "../components/common/ProductCard";
import ProductSearch from "../components/common/ProductSearch";
import CategoryFilter from "../components/common/CategoryFilter";
import PriceFilter from "../components/common/PriceFilter";
import SortFilter from "../components/common/SortFilter";

import { getProducts } from "../services/productService";

import type { ApiProduct, Product } from "../types";

const PRODUCTS_PER_PAGE = 12;

type PageItem = number | "start-ellipsis" | "end-ellipsis";

// Generate compact pagination numbers
function getPageNumbers(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "end-ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "start-ellipsis",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "start-ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "end-ellipsis",
    totalPages,
  ];
}

// Category groups
const categoryGroups: Record<string, string[]> = {
  electronics: ["smartphones", "laptops", "tablets", "mobile-accessories"],

  fashion: [
    "mens-shirts",
    "mens-shoes",
    "womens-dresses",
    "womens-shoes",
    "tops",
  ],

  "home-living": ["furniture", "home-decoration", "kitchen-accessories"],

  accessories: [
    "sunglasses",
    "mens-watches",
    "womens-jewellery",
    "womens-bags",
    "sports-accessories",
  ],
};

const categoryNames: Record<string, string> = {
  electronics: "Electronics",
  fashion: "Fashion",
  "home-living": "Home & Living",
  accessories: "Accessories",
};

// Product Skeleton
function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-2xl bg-gray-200 dark:bg-gray-700" />

      <div className="mt-3 space-y-3 sm:mt-4">
        <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
}

interface FeaturedProductsProps {
  showBackButton?: boolean;
}

export default function FeaturedProducts({
  showBackButton = false,
}: FeaturedProductsProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL is the source of truth for search and category
  const searchTerm = searchParams.get("search") || "";

  const categorySlug = searchParams.get("category") || "all";
  const selectedCategory = categoryNames[categorySlug] || "all";

  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch products on initial render
  useEffect(() => {
    let isActive = true;

    getProducts()
      .then((data) => {
        if (isActive) {
          setProducts(data);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          console.error("Error loading products:", error);
          setError("We couldn't load products. Please try again.");
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  // Load products again when retrying
  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (error) {
      console.error("Error loading products:", error);
      setError("We couldn't load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRetry() {
    setLoading(true);
    setError(null);
    await loadProducts();
  }

  // Update search through URL
  function handleSearchChange(value: string) {
    const newParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      newParams.set("search", value);
    } else {
      newParams.delete("search");
    }

    setSearchParams(newParams);
    setCurrentPage(1);
  }

  // Change category while preserving search
  function handleCategoryChange(category: string) {
    const newParams = new URLSearchParams(searchParams);

    if (category === "all") {
      newParams.delete("category");
    } else {
      const slug = Object.keys(categoryNames).find(
        (key) => categoryNames[key] === category,
      );

      if (slug) {
        newParams.set("category", slug);
      }
    }

    setSearchParams(newParams);
    setCurrentPage(1);
  }

  // Handle price filter changes
  function handleMinPriceChange(value: number | "") {
    setMinPrice(value);
    setCurrentPage(1);
  }

  function handleMaxPriceChange(value: number | "") {
    setMaxPrice(value);
    setCurrentPage(1);
  }

  // Handle sorting changes
  function handleSortChange(value: string) {
    setSortOrder(value);
    setCurrentPage(1);
  }

  // Convert API products into UI format
  const displayProducts: Product[] = products.map((item) => {
    const hasDiscount = item.discountPercentage > 0;

    const oldPrice = hasDiscount
      ? Math.round((item.price / (1 - item.discountPercentage / 100)) * 100) /
        100
      : undefined;

    return {
      id: item.id,
      name: item.title,
      category: item.category,
      price: item.price,
      oldPrice,
      rating: item.rating,
      reviews: 0,
      image: item.thumbnail,
      badge: hasDiscount ? "Sale" : undefined,
    };
  });

  const categories = ["Electronics", "Fashion", "Home & Living", "Accessories"];

  // Search and filtering
  const filteredProducts = displayProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      categoryGroups[categorySlug]?.includes(product.category);

    const matchesMinPrice = minPrice === "" || product.price >= minPrice;
    const matchesMaxPrice = maxPrice === "" || product.price <= maxPrice;

    return (
      matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    );
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low-to-high") return a.price - b.price;
    if (sortOrder === "high-to-low") return b.price - a.price;
    if (sortOrder === "rating-high-to-low") return b.rating - a.rating;
    if (sortOrder === "rating-low-to-high") return a.rating - b.rating;

    return 0;
  });

  // Pagination calculations
  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);

  const safeCurrentPage = Math.max(
    1,
    Math.min(currentPage, Math.max(totalPages, 1)),
  );

  const startIndex = (safeCurrentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  const pageNumbers = getPageNumbers(safeCurrentPage, totalPages);

  // Change page
  function handlePageChange(page: number) {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section
      id="products"
      className="scroll-mt-24 bg-background px-3 py-10 text-text transition-colors duration-300 sm:px-5 sm:py-12 md:px-8 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-7 sm:mb-9">
          {showBackButton && (
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs font-semibold text-text shadow-sm backdrop-blur-xl transition hover:-translate-x-1 hover:border-primary hover:text-primary sm:mb-7 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          )}

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm">
            Our Collection
          </p>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl md:text-4xl">
            {selectedCategory === "all" ? "All Products" : selectedCategory}
          </h2>

          <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted sm:text-sm">
            Discover quality products selected to make your everyday life
            better.
          </p>
        </div>

        {/* Search */}
        <div className="mb-5 sm:mb-6">
          <ProductSearch value={searchTerm} onChange={handleSearchChange} />
        </div>

        {/* Filters */}
        <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          <CategoryFilter
            categories={categories}
            value={selectedCategory}
            onChange={handleCategoryChange}
          />

          <PriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinChange={handleMinPriceChange}
            onMaxChange={handleMaxPriceChange}
          />

          <SortFilter value={sortOrder} onChange={handleSortChange} />
        </div>

        {/* Products Area */}
        {error ? (
          <div className="rounded-2xl border border-border bg-surface px-4 py-12 text-center sm:px-8">
            <p className="mb-4 text-sm text-muted">{error}</p>

            <button
              onClick={handleRetry}
              disabled={loading}
              className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50"
            >
              Try Again
            </button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : sortedProducts.length > 0 ? (
          <>
            {/* Product Count */}
            <div className="mb-4 flex flex-col gap-1.5 border-b border-border pb-4 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted sm:text-sm">
                Showing{" "}
                <span className="font-semibold text-text">
                  {startIndex + 1}–{Math.min(endIndex, sortedProducts.length)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-text">
                  {sortedProducts.length}
                </span>{" "}
                products
              </p>

              <p className="text-xs font-medium text-muted sm:text-sm">
                Page {safeCurrentPage} of {totalPages}
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Product pagination"
                className="mt-9 flex justify-center sm:mt-14"
              >
                <div className="flex max-w-full items-center gap-1 rounded-2xl border border-border bg-surface/70 p-1.5 shadow-lg shadow-black/[0.03] backdrop-blur-2xl transition-colors duration-300 sm:gap-2 sm:p-2">
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(safeCurrentPage - 1)}
                    disabled={safeCurrentPage === 1}
                    aria-label="Previous page"
                    className="flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background/70 px-2.5 text-xs font-medium text-text transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <ChevronLeft size={16} />
                    <span className="hidden xs:inline sm:inline">Previous</span>
                  </button>

                  {/* Desktop Page Numbers */}
                  <div className="hidden items-center gap-1 sm:flex">
                    {pageNumbers.map((page, index) => {
                      if (typeof page !== "number") {
                        return (
                          <span
                            key={`${page}-${index}`}
                            className="flex h-10 w-8 items-center justify-center text-sm font-medium text-muted"
                          >
                            ...
                          </span>
                        );
                      }

                      const isActive = safeCurrentPage === page;

                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          aria-label={`Go to page ${page}`}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-all duration-300 ${
                            isActive
                              ? "bg-primary text-white shadow-md shadow-primary/25"
                              : "text-muted hover:bg-primary/10 hover:text-primary"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mobile Page Indicator */}
                  <div className="flex min-w-[65px] items-center justify-center rounded-xl bg-primary/10 px-2.5 py-2 text-xs font-semibold text-primary sm:hidden">
                    {safeCurrentPage} / {totalPages}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(safeCurrentPage + 1)}
                    disabled={safeCurrentPage === totalPages}
                    aria-label="Next page"
                    className="flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background/70 px-2.5 text-xs font-medium text-text transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </nav>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-border bg-surface px-4 py-12 text-center sm:px-8">
            <p className="text-base font-semibold text-text sm:text-lg">
              No matching products found.
            </p>

            <p className="mt-2 text-xs text-muted sm:text-sm">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
