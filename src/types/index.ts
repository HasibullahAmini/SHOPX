// Product structure
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  stock?: number; // Important: add this property
}

// Cart Item structure
export interface CartItem extends Product {
  quantity: number;
}

// Category structure
export interface Category {
  id: number;
  name: string;
  image: string;
}

// Product structure received from DummyJSON API
// Product structure received from DummyJSON API
export interface ApiProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string; // Add this line
  thumbnail: string;
  images: string[];
}

// Overall API response structure
export interface ProductsApiResponse {
  products: ApiProduct[];
  total: number;
  skip: number;
  limit: number;
}

// Order structure
export interface Order {
  id: string;

  customer: {
    fullName: string;
    email: string;
    phone: string;
  };

  shipping: {
    address: string;
    city: string;
    province: string;
    postalCode: string;
    deliveryNotes: string;
  };

  items: CartItem[];

  paymentMethod: "cash" | "demo";

  subtotal: number;
  shippingCost: number;
  total: number;

  createdAt: string;
}
