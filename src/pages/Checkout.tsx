import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { useCartStore } from "../store/cartStore";

import CustomerInformation, {
  type CustomerData,
} from "../components/checkout/CustomerInformation";

import ShippingInformation, {
  type ShippingData,
} from "../components/checkout/ShippingInformation";

import PaymentMethod, {
  type PaymentMethodType,
} from "../components/checkout/PaymentMethod";

import type { Order } from "../types";

// Validate customer information
function isValidCustomerData(data: CustomerData): boolean {
  return (
    typeof data.fullName === "string" &&
    data.fullName.trim().length > 0 &&
    typeof data.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) &&
    typeof data.phone === "string" &&
    data.phone.trim().length > 0
  );
}

// Validate shipping information
function isValidShippingData(data: ShippingData): boolean {
  return (
    typeof data.address === "string" &&
    data.address.trim().length > 0 &&
    typeof data.city === "string" &&
    data.city.trim().length > 0 &&
    typeof data.province === "string" &&
    data.province.trim().length > 0 &&
    typeof data.postalCode === "string" &&
    typeof data.deliveryNotes === "string"
  );
}

// Validate payment method
function isValidPaymentMethod(
  method: PaymentMethodType,
): method is "cash" | "demo" {
  return method === "cash" || method === "demo";
}

function Checkout() {
  const navigate = useNavigate();

  // Cart Data
  const items = useCartStore((state) => state.items);

  const totalItems = useCartStore((state) => state.getTotalItems());

  const totalPrice = useCartStore((state) => state.getTotalPrice());

  const clearCart = useCartStore((state) => state.clearCart);

  // Order Submission State
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Customer Information State
  const [customerData, setCustomerData] = useState<CustomerData>({
    fullName: "",
    email: "",
    phone: "",
  });

  const [isCustomerValid, setIsCustomerValid] = useState(false);

  // Shipping Information State
  const [shippingData, setShippingData] = useState<ShippingData>({
    address: "",
    city: "",
    province: "",
    postalCode: "",
    deliveryNotes: "",
  });

  const [isShippingValid, setIsShippingValid] = useState(false);

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("");

  // Customer Form Handler
  const handleCustomerChange = (data: CustomerData, isValid: boolean) => {
    setCustomerData(data);
    setIsCustomerValid(isValid);
  };

  // Shipping Form Handler
  const handleShippingChange = (data: ShippingData, isValid: boolean) => {
    setShippingData(data);
    setIsShippingValid(isValid);
  };

  // Shipping Calculation
  const shipping = totalPrice >= 100 ? 0 : 10;

  const finalTotal = totalPrice + shipping;

  // Validate all checkout sections
  const isCustomerDataValid = isValidCustomerData(customerData);

  const isShippingDataValid = isValidShippingData(shippingData);

  const isPaymentValid = isValidPaymentMethod(paymentMethod);

  const isCheckoutValid =
    isCustomerValid &&
    isShippingValid &&
    isCustomerDataValid &&
    isShippingDataValid &&
    isPaymentValid;

  // Place Order Handler
  const handlePlaceOrder = () => {
    // Prevent invalid or duplicate submissions
    if (!isCheckoutValid || items.length === 0 || isPlacingOrder) {
      return;
    }

    // Validate payment method again before creating the order
    if (!isValidPaymentMethod(paymentMethod)) {
      setOrderError("Please select a valid payment method.");
      return;
    }

    try {
      setIsPlacingOrder(true);
      setOrderError("");

      // Create New Order
      const newOrder: Order = {
        id: `SHOPX-${Date.now()}`,

        customer: {
          fullName: customerData.fullName.trim(),
          email: customerData.email.trim(),
          phone: customerData.phone.trim(),
        },

        shipping: {
          ...shippingData,
          address: shippingData.address.trim(),
          city: shippingData.city.trim(),
          province: shippingData.province.trim(),
          postalCode: shippingData.postalCode.trim(),
          deliveryNotes: shippingData.deliveryNotes.trim(),
        },

        items: items.map((item) => ({ ...item })),

        paymentMethod,

        subtotal: totalPrice,

        shippingCost: shipping,

        total: finalTotal,

        createdAt: new Date().toISOString(),
      };

      // Save Order in Local Storage
      localStorage.setItem("shopx-last-order", JSON.stringify(newOrder));

      // Clear Cart After Successfully Saving Order
      clearCart();

      console.log("Order successfully created:", newOrder);

      // Navigate to Order Confirmation
      navigate("/order-confirmation", { replace: true });
    } catch (error) {
      console.error("Order submission failed:", error);

      setOrderError("We couldn't save your order. Please try again.");

      setIsPlacingOrder(false);
    }
  };

  // Empty Cart Protection
  if (items.length === 0) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-background px-4 text-text">
        <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-8 text-center shadow-sm">
          <ShoppingBag size={45} className="mx-auto text-muted" />

          <h1 className="mt-5 text-2xl font-bold">Your Cart is Empty</h1>

          <p className="mt-3 text-sm text-muted">
            Add some products before proceeding to checkout.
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
    <main className="min-h-screen bg-background px-4 py-10 text-text transition-colors duration-300 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="mb-5 flex items-center gap-2 text-sm text-muted transition hover:text-primary"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </button>

          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Almost There
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Checkout</h1>

          <p className="mt-2 text-muted">
            Complete your information to place your order.
          </p>
        </div>

        {/* Checkout Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Section */}
          <section className="space-y-6 lg:col-span-2">
            {/* Customer Information */}
            <CustomerInformation onChange={handleCustomerChange} />

            {/* Shipping Information */}
            <ShippingInformation onChange={handleShippingChange} />

            {/* Payment Method */}
            <PaymentMethod onChange={setPaymentMethod} />

            {/* Checkout Progress */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h2 className="text-lg font-bold">Checkout Progress</h2>

              <div className="mt-5 space-y-5">
                {/* Customer Status */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">
                    Customer Information
                  </span>

                  <span
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      isCustomerValid && isCustomerDataValid
                        ? "text-green-600 dark:text-green-400"
                        : "text-yellow-600"
                    }`}
                  >
                    {isCustomerValid && isCustomerDataValid ? (
                      <>
                        <CheckCircle2 size={17} />
                        Completed
                      </>
                    ) : (
                      "Incomplete"
                    )}
                  </span>
                </div>

                {/* Shipping Status */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">
                    Shipping Information
                  </span>

                  <span
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      isShippingValid && isShippingDataValid
                        ? "text-green-600 dark:text-green-400"
                        : "text-yellow-600"
                    }`}
                  >
                    {isShippingValid && isShippingDataValid ? (
                      <>
                        <CheckCircle2 size={17} />
                        Completed
                      </>
                    ) : (
                      "Incomplete"
                    )}
                  </span>
                </div>

                {/* Payment Status */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Payment Method</span>

                  <span
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      isPaymentValid
                        ? "text-green-600 dark:text-green-400"
                        : "text-yellow-600"
                    }`}
                  >
                    {isPaymentValid ? (
                      <>
                        <CheckCircle2 size={17} />
                        Completed
                      </>
                    ) : (
                      "Incomplete"
                    )}
                  </span>
                </div>
              </div>

              {/* Information Preview */}
              {isCheckoutValid && (
                <div className="mt-6 space-y-3 border-t border-border pt-5">
                  <h3 className="font-bold">Order Information</h3>

                  <div className="space-y-2 text-sm text-muted">
                    <p>
                      <span className="font-semibold text-text">Customer:</span>{" "}
                      {customerData.fullName}
                    </p>

                    <p>
                      <span className="font-semibold text-text">Email:</span>{" "}
                      {customerData.email}
                    </p>

                    <p>
                      <span className="font-semibold text-text">Phone:</span>{" "}
                      {customerData.phone}
                    </p>

                    <p>
                      <span className="font-semibold text-text">Address:</span>{" "}
                      {shippingData.address}
                    </p>

                    <p>
                      <span className="font-semibold text-text">Location:</span>{" "}
                      {shippingData.city}, {shippingData.province}
                    </p>

                    <p>
                      <span className="font-semibold text-text">Payment:</span>{" "}
                      {paymentMethod === "cash"
                        ? "Cash on Delivery"
                        : "Demo Online Payment"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Order Summary */}
          <aside className="h-fit rounded-2xl border border-border bg-surface p-6 shadow-sm lg:sticky lg:top-28">
            <h2 className="text-xl font-bold">Order Summary</h2>

            <p className="mt-1 text-sm text-muted">
              {totalItems} products in your order
            </p>

            {/* Products */}
            <div className="my-6 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-xl bg-background object-contain p-1"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-semibold">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <span className="text-sm font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculation */}
            <div className="space-y-3 border-t border-border pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>

                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted">Shipping</span>

                <span className="font-semibold">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between border-t border-border pt-4">
                <span className="font-bold">Total</span>

                <span className="text-2xl font-bold text-primary">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Security */}
            <div className="mt-6 flex items-center gap-2 rounded-xl bg-primary/5 p-3 text-xs text-primary dark:bg-primary/10 dark:text-green-400">
              <ShieldCheck size={18} />
              Secure Checkout Experience
            </div>

            {/* Order Error */}
            {orderError && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"
              >
                {orderError}
              </p>
            )}

            {/* Place Order Button */}
            <button
              type="button"
              disabled={!isCheckoutValid || isPlacingOrder}
              onClick={handlePlaceOrder}
              className={`mt-6 w-full rounded-xl px-5 py-4 font-semibold text-white transition ${
                isCheckoutValid && !isPlacingOrder
                  ? "bg-primary hover:bg-primary-dark"
                  : "cursor-not-allowed bg-gray-400 opacity-60"
              }`}
            >
              {isPlacingOrder
                ? "Placing Your Order..."
                : isCheckoutValid
                  ? "Place Order"
                  : "Complete Your Information"}
            </button>

            <p className="mt-3 text-center text-xs text-muted">
              Demo checkout. No real payment is processed.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
