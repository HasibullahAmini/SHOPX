import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Star, Check, ShoppingBag } from "lucide-react";
import type { Product } from "../../types";
import { useWishlistStore } from "../../store/wishlistStore";
import { useCartStore } from "../../store/cartStore";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  // Wishlist Store
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  const isInWishlist = useWishlistStore((state) =>
    state.isInWishlist(product.id),
  );

  // Cart Store
  const addToCart = useCartStore((state) => state.addToCart);

  // Button feedback
  const [addedToCart, setAddedToCart] = useState(false);

  // Handle Add to Cart
  const handleAddToCart = () => {
    addToCart(product);

    setAddedToCart(true);

    window.setTimeout(() => {
      setAddedToCart(false);
    }, 1500);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface/80 p-1.5 shadow-[0_5px_20px_rgba(23,77,53,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_12px_30px_rgba(23,77,53,0.10)] sm:rounded-2xl sm:p-2 dark:shadow-black/20">
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-lg bg-[#f1f3ef] dark:bg-[#26332b] sm:rounded-xl">
        <Link
          to={`/products/${product.id}`}
          aria-label={`View ${product.name}`}
          className="block"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            width="400"
            height="400"
            className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Sale Badge */}
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-full border border-white/70 bg-white/85 px-2 py-1 text-[9px] font-bold text-primary shadow-sm backdrop-blur-xl sm:left-3 sm:top-3 sm:px-2.5 sm:text-[11px] dark:border-white/10 dark:bg-[#17251d]/90 dark:text-green-400">
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            isInWishlist
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isInWishlist}
          className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/85 shadow-sm backdrop-blur-xl transition-all duration-300 hover:scale-110 sm:right-3 sm:top-3 sm:h-10 sm:w-10 dark:border-white/10 dark:bg-[#17251d]/90 ${
            isInWishlist
              ? "text-red-500"
              : "text-text hover:text-red-500 dark:text-white"
          }`}
        >
          <Heart size={17} className={isInWishlist ? "fill-current" : ""} />
        </button>

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
          className="absolute inset-x-2 bottom-2 flex translate-y-0 items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-primary/95 py-2.5 text-[10px] font-semibold text-white opacity-100 shadow-lg backdrop-blur-xl transition-all duration-300 hover:bg-primary sm:inset-x-3 sm:bottom-3 sm:gap-2 sm:py-3 sm:text-xs md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          {addedToCart ? (
            <>
              Added to Cart
              <Check size={14} />
            </>
          ) : (
            <>
              Add to Cart
              <ShoppingBag size={14} />
            </>
          )}
        </button>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-3 sm:px-2 sm:pt-4">
        <Link to={`/products/${product.id}`}>
          {/* Category */}
          <p className="text-[9px] font-medium capitalize text-muted sm:text-[11px]">
            {product.category.replaceAll("-", " ")}
          </p>

          {/* Product Name */}
          <h3 className="mt-1.5 line-clamp-2 min-h-9 text-xs font-semibold leading-5 text-text transition-colors hover:text-primary sm:min-h-10 sm:text-sm sm:leading-5 dark:hover:text-green-400">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex flex-wrap items-center gap-1 sm:mt-2.5 sm:gap-1.5">
          <Star
            size={12}
            className="shrink-0 fill-yellow-400 text-yellow-400 sm:h-[13px] sm:w-[13px]"
          />

          <span className="text-[10px] font-medium text-text sm:text-xs">
            {product.rating}
          </span>

          <span className="text-[9px] text-muted sm:text-[11px]">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3 sm:gap-2">
          <span className="text-sm font-bold text-primary sm:text-base dark:text-green-400">
            ${product.price.toFixed(2)}
          </span>

          {product.oldPrice && (
            <span className="text-[10px] text-muted line-through sm:text-xs">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
