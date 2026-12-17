import { useState } from "react";
import { Link } from "react-router-dom";

import { Heart, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";

import { useWishlistStore } from "../store/wishlistStore";
import ConfirmDialog from "../components/common/ConfirmDialog";

interface PendingAction {
  type: "single" | "all";
  productId?: number;
  productName?: string;
}

function Wishlist() {
  const items = useWishlistStore((state) => state.items);

  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist,
  );

  const clearWishlist = useWishlistStore((state) => state.clearWishlist);

  // Dialog state
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null,
  );

  // Open confirmation for one product
  const handleRemoveProduct = (productId: number, productName: string) => {
    setPendingAction({
      type: "single",
      productId,
      productName,
    });
  };

  // Open confirmation for all products
  const handleClearWishlist = () => {
    setPendingAction({
      type: "all",
    });
  };

  // Confirm deletion
  const handleConfirm = () => {
    if (!pendingAction) return;

    if (pendingAction.type === "single") {
      if (pendingAction.productId !== undefined) {
        removeFromWishlist(pendingAction.productId);
      }
    }

    if (pendingAction.type === "all") {
      clearWishlist();
    }

    setPendingAction(null);
  };

  // Cancel deletion
  const handleCancel = () => {
    setPendingAction(null);
  };

  // Empty Wishlist
  if (items.length === 0) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-background px-4 text-text">
        <div className="w-full max-w-md rounded-3xl border border-border bg-surface/80 p-8 text-center shadow-sm backdrop-blur-xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Heart size={34} />
          </div>

          <h1 className="mt-6 text-2xl font-bold">Your Wishlist is Empty</h1>

          <p className="mt-3 text-sm leading-6 text-muted">
            You haven't saved any products yet. Explore our collection and save
            your favorites.
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Explore Products
            <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-text transition-colors duration-300 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <Heart size={22} className="fill-current" />

              <span className="text-xs font-bold uppercase tracking-widest">
                Your Collection
              </span>
            </div>

            <h1 className="mt-2 text-3xl font-bold">My Wishlist</h1>

            <p className="mt-2 text-sm text-muted">
              {items.length} saved {items.length === 1 ? "product" : "products"}
            </p>
          </div>

          {/* Clear Wishlist */}
          <button
            onClick={handleClearWishlist}
            className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Clear Wishlist
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-border bg-surface/80 p-2 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden rounded-xl bg-[#f1f3ef] dark:bg-[#26332b]">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-40 w-full object-contain p-3 transition duration-500 group-hover:scale-105 sm:h-52"
                  />
                </Link>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemoveProduct(product.id, product.name)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute right-2 top-2 rounded-full border border-white/70 bg-white/90 p-2 text-red-500 shadow-sm backdrop-blur-xl transition hover:scale-110 dark:border-white/10 dark:bg-[#17251d]/90"
                >
                  <Heart size={17} className="fill-current" />
                </button>
              </div>

              {/* Product Information */}
              <div className="px-2 pb-2 pt-3">
                <p className="text-[11px] font-medium capitalize text-muted">
                  {product.category.replaceAll("-", " ")}
                </p>

                <Link to={`/products/${product.id}`}>
                  <h2 className="mt-1.5 line-clamp-1 text-sm font-semibold text-text transition hover:text-primary">
                    {product.name}
                  </h2>
                </Link>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-primary dark:text-green-400">
                    ${product.price.toFixed(2)}
                  </span>

                  {product.oldPrice && (
                    <span className="text-xs text-muted line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* View Product */}
                <Link
                  to={`/products/${product.id}`}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                >
                  <ShoppingBag size={15} />
                  View Product
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={pendingAction !== null}
        title={
          pendingAction?.type === "all"
            ? "Clear your Wishlist?"
            : "Remove this product?"
        }
        message={
          pendingAction?.type === "all"
            ? "Are you sure you want to remove all saved products from your Wishlist? This action cannot be undone."
            : "Are you sure you want to remove this product from your Wishlist?"
        }
        itemName={
          pendingAction?.type === "single"
            ? pendingAction.productName
            : undefined
        }
        confirmText={pendingAction?.type === "all" ? "Clear All" : "Remove"}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </main>
  );
}

export default Wishlist;
