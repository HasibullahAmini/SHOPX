import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  RefreshCw,
} from "lucide-react";

import { getProductById, getProducts } from "../services/productService";

import ProductCard from "../components/common/ProductCard";

import { useCartStore } from "../store/cartStore";
import { useWishlistStore } from "../store/wishlistStore";

import type { ApiProduct, Product } from "../types";

function ProductDetails() {
  const { productId } = useParams();

  const [product, setProduct] = useState<ApiProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  const [retryCount, setRetryCount] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [relatedLoading, setRelatedLoading] = useState(false);

  const addToCart = useCartStore((state) => state.addToCart);

  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  const isInWishlist = useWishlistStore((state) =>
    product ? state.isInWishlist(product.id) : false,
  );

  // Fetch Product
  useEffect(() => {
    let isCancelled = false;

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setSelectedImage("");
        setQuantity(1);
        setAddedToCart(false);
        setRelatedProducts([]);

        const id = Number(productId);

        if (!productId || !Number.isInteger(id) || id <= 0) {
          throw new Error("Invalid product ID. Please check the product URL.");
        }

        const data = await getProductById(id);

        if (isCancelled) return;

        setProduct(data);

        const firstImage = data.images?.[0] || data.thumbnail;

        setSelectedImage(firstImage || "");
      } catch (err) {
        if (isCancelled) return;

        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong. Please try again.");
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isCancelled = true;
    };
  }, [productId, retryCount]);

  // Fetch Related Products
  useEffect(() => {
    if (!product) return;

    // Save the product after checking that it is not null
    const currentProduct = product;

    let isCancelled = false;

    async function fetchRelatedProducts() {
      try {
        setRelatedLoading(true);
        setRelatedProducts([]);

        const products = await getProducts();

        if (isCancelled) return;

        const similarProducts = products
          .filter(
            (item) =>
              item.id !== currentProduct.id &&
              item.category === currentProduct.category,
          )
          .slice(0, 4);

        const formattedProducts: Product[] = similarProducts.map((item) => {
          const discountedPrice =
            item.price - (item.price * item.discountPercentage) / 100;

          return {
            id: item.id,
            name: item.title,
            category: item.category,
            price: discountedPrice,
            oldPrice: item.discountPercentage > 0 ? item.price : undefined,
            rating: item.rating,
            reviews: 0,
            image: item.thumbnail,
            badge:
              item.discountPercentage > 0
                ? `${Math.round(item.discountPercentage)}% OFF`
                : undefined,
            stock: item.stock,
          };
        });

        setRelatedProducts(formattedProducts);
      } catch (error) {
        console.error("Failed to load related products:", error);

        if (!isCancelled) {
          setRelatedProducts([]);
        }
      } finally {
        if (!isCancelled) {
          setRelatedLoading(false);
        }
      }
    }

    fetchRelatedProducts();

    return () => {
      isCancelled = true;
    };
  }, [product]);

  // Retry API Request
  function handleRetry() {
    setRetryCount((prev) => prev + 1);
  }

  // Calculate Discount Price
  const discountPrice = product
    ? product.price - (product.price * product.discountPercentage) / 100
    : 0;

  // Add Product to Cart
  function handleAddToCart() {
    if (!product || product.stock <= 0) return;

    const cartProduct: Product = {
      id: product.id,
      name: product.title,
      category: product.category,
      price: discountPrice,
      rating: product.rating,
      reviews: 0,
      image: product.thumbnail,
      stock: product.stock,
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct);
    }

    setAddedToCart(true);
  }

  // Toggle Wishlist
  function handleToggleWishlist() {
    if (!product) return;

    const wishlistProduct: Product = {
      id: product.id,
      name: product.title,
      category: product.category,
      price: discountPrice,
      oldPrice: product.price,
      rating: product.rating,
      reviews: 0,
      image: product.thumbnail,
      badge: `${Math.round(product.discountPercentage)}% OFF`,
      stock: product.stock,
    };

    toggleWishlist(wishlistProduct);
  }

  // Loading State
  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-background px-4">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />

          <p className="mt-4 text-sm font-medium text-muted">
            Loading product...
          </p>
        </div>
      </main>
    );
  }

  // Error State
  if (error || !product) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 text-text">
        <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
            <ShoppingBag size={30} />
          </div>

          <h2 className="mt-5 text-xl font-bold sm:text-2xl">
            {error.includes("404")
              ? "Product Not Found"
              : "Unable to Load Product"}
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted">
            {error || "We could not find this product."}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              <RefreshCw size={16} />
              Try Again
            </button>

            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-text transition hover:border-primary hover:text-primary"
            >
              <ArrowLeft size={17} />
              Back to Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Product Images
  const productImages =
    product.images?.length > 0 ? product.images : [product.thumbnail];

  return (
    <main className="min-h-screen bg-background px-3 py-7 text-text transition-colors duration-300 sm:px-5 sm:py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs font-semibold text-muted backdrop-blur-xl transition hover:border-primary hover:text-primary sm:mb-8 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Product Images */}
          <section className="min-w-0">
            <div className="relative flex aspect-square max-h-[620px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 shadow-sm backdrop-blur-xl sm:rounded-3xl sm:p-8 md:p-10">
              {product.discountPercentage > 0 && (
                <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold text-white shadow-lg sm:left-5 sm:top-5 sm:px-4 sm:py-2 sm:text-xs">
                  {Math.round(product.discountPercentage)}% OFF
                </span>
              )}

              <img
                src={selectedImage || product.thumbnail}
                alt={product.title}
                className="h-full w-full object-contain transition duration-500 hover:scale-105"
              />
            </div>

            {/* Image Gallery */}
            <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-5 sm:gap-3">
              {productImages.slice(0, 4).map((image, index) => {
                const isSelected = selectedImage === image;

                return (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View product image ${index + 1}`}
                    aria-pressed={isSelected}
                    className={`flex aspect-square items-center justify-center overflow-hidden rounded-xl border bg-surface p-2 transition sm:rounded-2xl sm:p-3 ${
                      isSelected
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Product Information */}
          <section className="flex min-w-0 flex-col">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs sm:tracking-[0.2em]">
              {product.category.replaceAll("-", " ")}
            </p>

            <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl md:text-4xl">
              {product.title}
            </h1>

            {/* Rating and Stock */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-5">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={17} className="fill-current" />

                <span className="text-sm font-bold text-text">
                  {product.rating.toFixed(1)}
                </span>
              </div>

              <span className="text-xs text-muted sm:text-sm">
                Customer rating
              </span>

              <span className="hidden h-4 w-px bg-border sm:block" />

              <span
                className={`text-xs font-medium sm:text-sm ${
                  product.stock > 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-500"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} available`
                  : "Out of stock"}
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <span className="text-2xl font-bold text-primary sm:text-3xl">
                ${discountPrice.toFixed(2)}
              </span>

              {product.discountPercentage > 0 && (
                <span className="text-base text-muted line-through sm:text-lg">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mt-6 border-y border-border py-5 sm:mt-8 sm:py-7">
              <h2 className="text-xs font-bold uppercase tracking-wider sm:text-sm">
                Product Description
              </h2>

              <p className="mt-3 text-xs leading-6 text-muted sm:text-sm sm:leading-7">
                {product.description}
              </p>
            </div>

            {/* Brand */}
            {product.brand && (
              <div className="mt-5 flex items-center justify-between gap-4 sm:mt-6">
                <span className="text-xs text-muted sm:text-sm">Brand</span>

                <span className="text-xs font-semibold sm:text-sm">
                  {product.brand}
                </span>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-6 sm:mt-8">
              <p className="mb-3 text-xs font-semibold sm:text-sm">Quantity</p>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  className="p-3 transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 sm:p-3.5"
                  aria-label="Decrease quantity"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-12 text-center text-sm font-bold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.min(product.stock, prev + 1))
                  }
                  disabled={quantity >= product.stock}
                  className="p-3 transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 sm:p-3.5"
                  aria-label="Increase quantity"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50 sm:py-4"
              >
                {addedToCart ? (
                  <>
                    <Check size={19} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={19} />
                    {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label="Toggle wishlist"
                aria-pressed={isInWishlist}
                className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-5 py-3.5 transition sm:px-6 sm:py-4 ${
                  isInWishlist
                    ? "border-red-500 bg-red-500/10 text-red-500"
                    : "border-border bg-surface text-text hover:border-red-400 hover:text-red-500"
                }`}
              >
                <Heart
                  size={20}
                  className={isInWishlist ? "fill-current" : ""}
                />

                <span className="text-sm font-semibold">
                  {isInWishlist ? "Saved" : "Wishlist"}
                </span>
              </button>
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:mt-10 sm:grid-cols-2 sm:gap-5 sm:pt-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
                  <Truck size={21} />
                </div>

                <div>
                  <p className="text-xs font-bold sm:text-sm">Fast Delivery</p>
                  <p className="mt-1 text-[11px] text-muted sm:text-xs">
                    Quick and reliable shipping
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <p className="text-xs font-bold sm:text-sm">
                    Secure Shopping
                  </p>
                  <p className="mt-1 text-[11px] text-muted sm:text-xs">
                    Safe and protected checkout
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
                  <Check size={21} />
                </div>

                <div>
                  <p className="text-xs font-bold sm:text-sm">
                    Quality Products
                  </p>
                  <p className="mt-1 text-[11px] text-muted sm:text-xs">
                    Carefully selected products
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Related Products */}
        <section className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-14">
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Discover More
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                You May Also Like
              </h2>

              <p className="mt-2 text-sm text-muted">
                Explore more products from this category.
              </p>
            </div>

            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark"
            >
              View All Products
              <ArrowLeft size={16} className="rotate-180" />
            </Link>
          </div>

          {relatedLoading && (
            <div className="flex min-h-40 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />

                <p className="mt-3 text-sm text-muted">
                  Finding similar products...
                </p>
              </div>
            </div>
          )}

          {!relatedLoading && relatedProducts.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          )}

          {!relatedLoading && relatedProducts.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface px-5 py-10 text-center">
              <p className="text-sm font-medium text-muted">
                No similar products are available right now.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ProductDetails;
