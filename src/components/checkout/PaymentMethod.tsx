import { useState } from "react";

import { CreditCard, Banknote, CheckCircle2, ShieldCheck } from "lucide-react";

export type PaymentMethodType = "cash" | "demo" | "";

interface PaymentMethodProps {
  onChange: (method: PaymentMethodType) => void;
}

function PaymentMethod({ onChange }: PaymentMethodProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>("");

  // Handle payment selection
  const handleSelect = (method: PaymentMethodType) => {
    setSelectedMethod(method);
    onChange(method);
  };

  return (
    <section
      aria-labelledby="payment-method-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"
        >
          <CreditCard size={21} />
        </div>

        <div>
          <h2 id="payment-method-title" className="font-bold">
            Payment Method
          </h2>

          <p className="text-sm text-muted">Choose how you want to pay.</p>
        </div>
      </div>

      {/* Payment Options */}
      <fieldset className="mt-6 space-y-4">
        <legend className="sr-only">
          Select your preferred payment method
        </legend>

        {/* Cash on Delivery */}
        <label
          className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 dark:focus-within:ring-offset-[#1b2921] ${
            selectedMethod === "cash"
              ? "border-primary bg-primary/5 dark:bg-primary/10"
              : "border-border hover:border-primary/50"
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="cash"
            checked={selectedMethod === "cash"}
            onChange={() => handleSelect("cash")}
            className="sr-only"
          />

          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
          >
            <Banknote size={24} />
          </div>

          <div className="min-w-0 flex-1">
            <span className="block font-semibold">Cash on Delivery</span>

            <span className="mt-1 block text-xs text-muted">
              Pay when your order arrives.
            </span>
          </div>

          {selectedMethod === "cash" && (
            <CheckCircle2
              size={21}
              aria-hidden="true"
              className="shrink-0 text-primary"
            />
          )}
        </label>

        {/* Demo Payment */}
        <label
          className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 dark:focus-within:ring-offset-[#1b2921] ${
            selectedMethod === "demo"
              ? "border-primary bg-primary/5 dark:bg-primary/10"
              : "border-border hover:border-primary/50"
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="demo"
            checked={selectedMethod === "demo"}
            onChange={() => handleSelect("demo")}
            className="sr-only"
          />

          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
          >
            <CreditCard size={24} />
          </div>

          <div className="min-w-0 flex-1">
            <span className="block font-semibold">Demo Online Payment</span>

            <span className="mt-1 block text-xs text-muted">
              Simulated payment for testing purposes.
            </span>
          </div>

          {selectedMethod === "demo" && (
            <CheckCircle2
              size={21}
              aria-hidden="true"
              className="shrink-0 text-primary"
            />
          )}
        </label>
      </fieldset>

      {/* Security Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-xl bg-primary/5 p-4 text-primary dark:bg-primary/10 dark:text-green-400">
        <ShieldCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0" />

        <p className="text-xs leading-5">
          Your payment selection is for this demo checkout. No real card
          information or payment will be processed.
        </p>
      </div>

      {/* Selection Status */}
      {selectedMethod && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400"
        >
          <CheckCircle2 size={17} aria-hidden="true" />
          Payment method selected successfully.
        </div>
      )}
    </section>
  );
}

export default PaymentMethod;
