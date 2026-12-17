import { create } from "zustand";
import type { Product } from "../types";

// Cart item includes product information and quantity
interface CartItem extends Product {
  quantity: number;
}

// Define cart state and actions
interface CartState {
  items: CartItem[];

  addToCart: (product: Product) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;

  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// Check whether a product has valid stock
function hasStock(product: Product): boolean {
  if (product.stock === undefined) {
    return true;
  }

  return Number.isInteger(product.stock) && product.stock >= 1;
}

// Check whether quantity can increase
function canIncrease(item: CartItem): boolean {
  if (item.stock === undefined) return true;

  return item.quantity < item.stock;
}

// Create Zustand store
export const useCartStore = create<CartState>((set, get) => ({
  // Initial state
  items: [],

  // Add product to cart
  addToCart: (product) =>
    set((state) => {
      // Prevent invalid products
      if (
        !Number.isInteger(product.id) ||
        product.id <= 0 ||
        !Number.isFinite(product.price) ||
        product.price < 0 ||
        !hasStock(product)
      ) {
        return state;
      }

      const existingItem = state.items.find((item) => item.id === product.id);

      // If product already exists, increase quantity safely
      if (existingItem) {
        if (!canIncrease(existingItem)) {
          return state;
        }

        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      // Otherwise, add new product
      return {
        items: [...state.items, { ...product, quantity: 1 }],
      };
    }),

  // Increase product quantity
  increaseQuantity: (id) =>
    set((state) => ({
      items: state.items.map((item) => {
        if (item.id !== id || !canIncrease(item)) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }),
    })),

  // Decrease product quantity
  decreaseQuantity: (id) =>
    set((state) => ({
      items: state.items.map((item) => {
        if (item.id !== id) {
          return item;
        }

        return {
          ...item,
          quantity: Math.max(1, item.quantity - 1),
        };
      }),
    })),

  // Remove product completely
  removeFromCart: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  // Clear entire cart
  clearCart: () => set({ items: [] }),

  // Calculate total quantity
  getTotalItems: () =>
    get().items.reduce((total, item) => total + item.quantity, 0),

  // Calculate total price
  getTotalPrice: () =>
    get().items.reduce((total, item) => total + item.price * item.quantity, 0),
}));
