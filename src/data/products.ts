import type { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.8,
    reviews: 124,
    badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 2,
    name: "Classic Everyday Watch",
    category: "Accessories",
    price: 129.99,
    rating: 4.9,
    reviews: 86,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
  {
    id: 3,
    name: "Minimal Leather Backpack",
    category: "Fashion",
    price: 74.99,
    oldPrice: 94.99,
    rating: 4.7,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
  },
  {
    id: 4,
    name: "Modern Ceramic Lamp",
    category: "Home & Living",
    price: 59.99,
    rating: 4.8,
    reviews: 57,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
  },
];
