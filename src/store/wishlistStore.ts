import { create } from "zustand";
import type { Product } from "../types";

// Define Wishlist State and Actions
interface WishlistState {
  items: Product[];

  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: number) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (id: number) => boolean;
  clearWishlist: () => void;
  getTotalItems: () => number;
}

// Validate product information
function isValidProduct(product: Product): boolean {
  if (!product || typeof product !== "object") {
    return false;
  }

  return (
    Number.isInteger(product.id) &&
    product.id > 0 &&
    typeof product.name === "string" &&
    product.name.trim().length > 0 &&
    Number.isFinite(product.price) &&
    product.price >= 0
  );
}

// Create Zustand Wishlist Store
export const useWishlistStore = create<WishlistState>((set, get) => ({
  // Initial State
  items: [],

  // Add Product to Wishlist
  addToWishlist: (product) =>
    set((state) => {
      if (!isValidProduct(product)) {
        return state;
      }

      const exists = state.items.some((item) => item.id === product.id);

      if (exists) {
        return state;
      }

      return {
        items: [...state.items, product],
      };
    }),

  // Remove Product
  removeFromWishlist: (id) => {
    if (!Number.isInteger(id) || id <= 0) {
      return;
    }

    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },

  // Add or Remove Product
  toggleWishlist: (product) =>
    set((state) => {
      if (!isValidProduct(product)) {
        return state;
      }

      const exists = state.items.some((item) => item.id === product.id);

      if (exists) {
        return {
          items: state.items.filter((item) => item.id !== product.id),
        };
      }

      return {
        items: [...state.items, product],
      };
    }),

  // Check Whether Product Exists
  isInWishlist: (id) =>
    Number.isInteger(id) &&
    id > 0 &&
    get().items.some((item) => item.id === id),

  // Clear Entire Wishlist
  clearWishlist: () => set({ items: [] }),

  // Get Total Wishlist Products
  getTotalItems: () => get().items.length,
}));
