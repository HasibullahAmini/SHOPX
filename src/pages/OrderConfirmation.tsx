import { useState } from "react";
import type { Order } from "../types";
import { CheckCircle2, PackageCheck, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

// Check whether a value is a valid object
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Validate product image URL
function isSafeImageUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;

  try {
    const url = new URL(value);

    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

// Validate the order before displaying it
function isValidOrder(value: unknown): value is Order {
  if (!isObject(value)) return false;

  const customer = value.customer;
  const shipping = value.shipping;
  const items = value.items;

  if (
    (typeof value.id !== "string" && typeof value.id !== "number") ||
    typeof value.createdAt !== "string" ||
    Number.isNaN(Date.parse(value.createdAt)) ||
    !isObject(customer) ||
    !isObject(shipping) ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return false;
  }

  // Validate customer information
  if (
    typeof customer.fullName !== "string" ||
    typeof customer.email !== "string" ||
    typeof customer.phone !== "string"
  ) {
    return false;
  }

  // Validate shipping information
  if (
    typeof shipping.address !== "string" ||
    typeof shipping.city !== "string" ||
    typeof shipping.province !== "string"
  ) {
    return false;
  }

  // Validate purchased products
  const validItems = items.every(
    (item) =>
      isObject(item) &&
      (typeof item.id === "string" || typeof item.id === "number") &&
      typeof item.name === "string" &&
      isSafeImageUrl(item.image) &&
      typeof item.category === "string" &&
      typeof item.price === "number" &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      typeof item.quantity === "number" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0,
  );

  if (!validItems) return false;

  // Validate order prices
  return (
    typeof value.subtotal === "number" &&
    Number.isFinite(value.subtotal) &&
    value.subtotal >= 0 &&
    typeof value.shippingCost === "number" &&
    Number.isFinite(value.shippingCost) &&
    value.shippingCost >= 0 &&
    typeof value.total === "number" &&
    Number.isFinite(value.total) &&
    value.total >= 0 &&
    (value.paymentMethod === "cash" || value.paymentMethod === "demo")
  );
}

// Load and validate the saved order
function getSavedOrder(): Order | null {
  try {
    const savedOrder = localStorage.getItem("shopx-last-order");

    if (!savedOrder) {
      return null;
    }

    const parsedOrder: unknown = JSON.parse(savedOrder);

    if (isValidOrder(parsedOrder)) {
      return parsedOrder;
    }

    console.error("Invalid order information found in LocalStorage.");

    localStorage.removeItem("shopx-last-order");

    return null;
  } catch (error) {
    console.error("Could not load order information:", error);

    try {
      localStorage.removeItem("shopx-last-order");
    } catch (storageError) {
      console.error("Could not access LocalStorage:", storageError);
    }

    return null;
  }
}

function OrderConfirmation() {
  // Load the saved order when the component initializes
  const [order] = useState<Order | null>(getSavedOrder);

  // No order or invalid order
  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4 text-text">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <ShoppingBag size={38} className="text-primary" />
          </div>

          <h1 className="mt-6 text-2xl font-bold">No Order Found</h1>

          <p className="mt-2 text-muted">
            We couldn't find valid order information. Please place an order
            first.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-text transition-colors duration-300">
      <div className="mx-auto max-w-4xl">
        {/* Success Section */}
        <section className="rounded-3xl border border-border bg-surface p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle2
              size={45}
              className="text-green-600 dark:text-green-400"
            />
          </div>

          <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
            Order Placed Successfully!
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-muted">
            Thank you for shopping with SHOPX. Your order has been received and
            is being prepared.
          </p>

          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-border bg-background p-5">
            <p className="text-sm text-muted">Your Order Number</p>

            <h2 className="mt-2 text-2xl font-bold tracking-wide text-primary">
              {order.id}
            </h2>
          </div>

          <p className="mt-5 text-sm text-muted">
            Order Date: {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </section>

        {/* Customer Information */}
        <section className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">Customer Information</h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted">Full Name</p>
              <p className="mt-1 font-semibold">{order.customer.fullName}</p>
            </div>

            <div>
              <p className="text-sm text-muted">Email Address</p>
              <p className="mt-1 font-semibold">{order.customer.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted">Phone Number</p>
              <p className="mt-1 font-semibold">{order.customer.phone}</p>
            </div>
          </div>
        </section>

        {/* Shipping Information */}
        <section className="mt-6 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <PackageCheck size={22} />
            </div>

            <h2 className="text-xl font-bold">Shipping Information</h2>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted">Delivery Address</p>
              <p className="mt-1 font-semibold">{order.shipping.address}</p>
            </div>

            <div>
              <p className="text-sm text-muted">City</p>
              <p className="mt-1 font-semibold">{order.shipping.city}</p>
            </div>

            <div>
              <p className="text-sm text-muted">Province</p>
              <p className="mt-1 font-semibold">{order.shipping.province}</p>
            </div>

            <div>
              <p className="text-sm text-muted">Postal Code</p>
              <p className="mt-1 font-semibold">
                {order.shipping.postalCode || "Not provided"}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-sm text-muted">Delivery Notes</p>
              <p className="mt-1 font-semibold">
                {order.shipping.deliveryNotes || "No additional notes"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted">Payment Method</p>
              <p className="mt-1 font-semibold capitalize">
                {order.paymentMethod === "cash"
                  ? "Cash on Delivery"
                  : "Demo Payment"}
              </p>
            </div>
          </div>
        </section>

        {/* Purchased Products */}
        <section className="mt-6 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShoppingBag size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Purchased Products</h2>

              <p className="mt-1 text-sm text-muted">
                {order.items.length} different products in your order
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-border p-4 sm:flex-row sm:items-center"
              >
                <div className="flex h-24 w-full items-center justify-center rounded-xl bg-background p-3 sm:w-24">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>

                  <p className="mt-1 text-sm capitalize text-muted">
                    {item.category}
                  </p>

                  <p className="mt-2 text-sm text-muted">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="text-sm text-muted">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>

                  <p className="mt-1 text-lg font-bold text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Order Summary */}
        <section className="mt-6 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">Order Summary</h2>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-muted">Subtotal</p>
              <p className="font-semibold">${order.subtotal.toFixed(2)}</p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-muted">Shipping Fee</p>

              <p className="font-semibold">
                {order.shippingCost === 0
                  ? "Free"
                  : `$${order.shippingCost.toFixed(2)}`}
              </p>
            </div>

            <div className="border-t border-border" />

            <div className="flex items-center justify-between">
              <p className="text-lg font-bold">Total Paid / Due</p>

              <p className="text-2xl font-bold text-primary">
                ${order.total.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-primary/5 p-4 dark:bg-primary/10">
            <p className="text-sm text-muted">
              Thank you for choosing SHOPX. We appreciate your order!
            </p>
          </div>
        </section>

        {/* Continue Shopping */}
        <div className="mt-8 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-semibold text-white transition hover:bg-primary-dark"
          >
            <ShoppingBag size={19} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default OrderConfirmation;
