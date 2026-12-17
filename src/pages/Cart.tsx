import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  ShieldCheck,
} from "lucide-react";

import { useCartStore } from "../store/cartStore";
import ConfirmDialog from "../components/common/ConfirmDialog";

type PendingAction =
  | { type: "remove"; productId: number; productTitle: string }
  | { type: "clear" }
  | null;

function Cart() {
  const {
    items,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getTotalItems,
    getTotalPrice,
  } = useCartStore();

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const shipping = totalPrice >= 100 ? 0 : 10;
  const finalTotal = totalPrice + shipping;

  // Confirm Actions
  const handleConfirm = () => {
    if (!pendingAction) return;

    if (pendingAction.type === "remove") {
      removeFromCart(pendingAction.productId);
    }

    if (pendingAction.type === "clear") {
      clearCart();
    }

    setPendingAction(null);
  };

  return (
    <main className="min-h-screen bg-background px-3 py-7 text-text transition-colors duration-300 sm:px-5 sm:py-10 md:px-8 lg:px-10">
      {/* Header */}
      <div className="mx-auto mb-7 max-w-7xl sm:mb-10">
        <Link
          to="/products"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs font-semibold text-muted backdrop-blur-xl transition hover:border-primary hover:text-primary sm:mb-6 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Shopping Cart
            </h1>

            <p className="mt-2 text-xs text-muted sm:text-sm">
              Review your selected products before checkout.
            </p>
          </div>

          {items.length > 0 && (
            <div className="rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm">
              {totalItems} {totalItems === 1 ? "Item" : "Items"}
            </div>
          )}
        </div>
      </div>

      {/* Empty Cart */}
      {items.length === 0 ? (
        <section className="mx-auto flex max-w-7xl flex-col items-center justify-center rounded-2xl border border-border bg-surface px-5 py-14 text-center shadow-sm sm:rounded-3xl sm:px-6 sm:py-20">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary-light text-primary sm:mb-6 sm:h-24 sm:w-24">
            <ShoppingBag size={36} />
          </div>

          <h2 className="text-xl font-bold sm:text-2xl">Your cart is empty</h2>

          <p className="mt-3 max-w-md text-xs leading-6 text-muted sm:text-sm">
            Looks like you haven't added anything to your cart yet. Explore our
            products and find something you love.
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark sm:mt-8 sm:px-7 sm:py-3.5"
          >
            Explore Products
            <ArrowRight size={17} />
          </Link>
        </section>
      ) : (
        /* Cart Content */
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Cart Items */}
          <section className="min-w-0 space-y-4 lg:col-span-2 sm:space-y-5">
            {/* Items Heading */}
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold sm:text-xl">Your Items</h2>

              <button
                type="button"
                onClick={() => setPendingAction({ type: "clear" })}
                className="text-xs font-semibold text-red-500 transition hover:text-red-600 sm:text-sm"
              >
                Clear Cart
              </button>
            </div>

            {/* Cart Product List */}
            {items.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-[88px_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-surface p-3 shadow-sm transition-colors duration-300 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:rounded-3xl sm:p-5"
              >
                {/* Product Image */}
                <Link
                  to={`/products/${item.id}`}
                  className="flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-background sm:rounded-2xl"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition duration-300 hover:scale-105 sm:p-3"
                  />
                </Link>

                {/* Product Information */}
                <div className="min-w-0 self-center">
                  <Link
                    to={`/products/${item.id}`}
                    className="line-clamp-2 text-sm font-semibold leading-snug transition hover:text-primary sm:text-base lg:text-lg"
                  >
                    {item.name}
                  </Link>

                  <p className="mt-1.5 truncate text-[11px] capitalize text-muted sm:mt-2 sm:text-sm">
                    {item.category.replaceAll("-", " ")}
                  </p>

                  <p className="mt-2 text-sm font-bold text-primary sm:mt-3 sm:text-lg">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity and Actions */}
                <div className="col-span-2 flex items-center justify-between gap-3 border-t border-border pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center sm:gap-4 sm:border-0 sm:pt-0">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 rounded-full border border-border bg-background p-1 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="min-w-5 text-center text-xs font-semibold sm:text-sm">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-primary-light hover:text-primary"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-3">
                    {/* Item Total */}
                    <p className="text-xs font-bold sm:text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() =>
                        setPendingAction({
                          type: "remove",
                          productId: item.id,
                          productTitle: item.name,
                        })
                      }
                      className="flex items-center gap-1.5 text-[11px] font-medium text-red-500 transition hover:text-red-600 sm:text-xs"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors duration-300 sm:rounded-3xl sm:p-6 lg:sticky lg:top-28">
            <h2 className="text-lg font-bold sm:text-xl">Order Summary</h2>

            <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
              {/* Subtotal */}
              <div className="flex justify-between gap-3 text-xs sm:text-sm">
                <span className="text-muted">
                  Subtotal ({totalItems} items)
                </span>

                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>

              {/* Shipping */}
              <div className="flex justify-between gap-3 text-xs sm:text-sm">
                <span className="text-muted">Shipping</span>

                <span className="font-semibold">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {/* Free Shipping Message */}
              {shipping > 0 && (
                <p className="rounded-xl bg-primary/5 p-3 text-[11px] leading-5 text-muted sm:text-xs">
                  Add ${(100 - totalPrice).toFixed(2)} more to get free
                  shipping.
                </p>
              )}

              {/* Total */}
              <div className="border-t border-border pt-4 sm:pt-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold">Total</span>

                  <span className="text-xl font-bold text-primary sm:text-2xl">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <Link
              to="/checkout"
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-dark sm:mt-7 sm:py-4"
            >
              Checkout
              <ArrowRight size={17} />
            </Link>

            <p className="mt-3 text-center text-[11px] text-muted sm:text-xs">
              Secure checkout experience.
            </p>

            {/* Benefits */}
            <div className="mt-6 space-y-4 border-t border-border pt-5 sm:mt-8 sm:pt-6">
              <div className="flex items-center gap-3 text-xs text-muted sm:text-sm">
                <Truck size={18} className="shrink-0 text-primary" />
                <span>Reliable shipping service</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted sm:text-sm">
                <ShieldCheck size={18} className="shrink-0 text-primary" />
                <span>Safe and secure shopping</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={pendingAction !== null}
        title={
          pendingAction?.type === "clear"
            ? "Clear Shopping Cart?"
            : "Remove Product?"
        }
        message={
          pendingAction?.type === "clear"
            ? "Are you sure you want to remove all products from your cart?"
            : `Are you sure you want to remove "${
                pendingAction?.type === "remove"
                  ? pendingAction.productTitle
                  : ""
              }" from your cart?`
        }
        confirmText={pendingAction?.type === "clear" ? "Clear Cart" : "Remove"}
        onConfirm={handleConfirm}
        onCancel={() => setPendingAction(null)}
      />
    </main>
  );
}

export default Cart;
