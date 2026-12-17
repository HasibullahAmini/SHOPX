import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { categories } from "../data/categories";

const categorySlugs: Record<string, string> = {
  Electronics: "electronics",
  Fashion: "fashion",
  "Home & Living": "home-living",
  Accessories: "accessories",
};

function Categories() {
  return (
    <section
      id="categories"
      className="bg-[#f1f4ef] py-14 transition-colors duration-300 sm:py-16 md:py-20 dark:bg-[#151f19]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-green-400 sm:text-sm">
              Explore Our Collection
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-text dark:text-white sm:mt-3 sm:text-3xl md:text-4xl">
              Shop by Category
            </h2>

            <p className="mt-2 max-w-md text-xs leading-6 text-muted dark:text-gray-400 sm:mt-3 sm:text-sm md:text-base">
              Find exactly what you're looking for across our carefully selected
              collections.
            </p>
          </div>

          <Link
            to="/products"
            className="mb-1 hidden shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3 dark:text-green-400 sm:flex"
          >
            View All
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${categorySlugs[category.name]}`}
              className="group relative isolate overflow-hidden rounded-xl border border-white/50 bg-white/20 shadow-md shadow-black/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:rounded-2xl md:hover:-translate-y-2 md:hover:shadow-2xl dark:border-white/10"
            >
              {/* Category Image */}
              <div className="overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:aspect-[4/5] md:aspect-[3/4]"
                />
              </div>

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              {/* Glass Information */}
              <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-lg border border-white/20 bg-white/15 p-2.5 text-white shadow-lg backdrop-blur-xl transition-all duration-300 group-hover:bg-white/20 sm:inset-x-3 sm:bottom-3 sm:rounded-xl sm:p-3 md:inset-x-4 md:bottom-4 md:p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-xs font-semibold sm:text-base md:text-lg">
                    {category.name}
                  </h3>

                  <p className="mt-1 hidden text-xs text-white/75 min-[380px]:block">
                    Explore Collection
                  </p>
                </div>

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-primary sm:h-9 sm:w-9 md:h-10 md:w-10">
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/50 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-green-400"
          >
            View All Categories
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Categories;
