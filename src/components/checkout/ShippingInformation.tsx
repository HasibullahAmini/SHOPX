import { useState, type ChangeEvent } from "react";
import { Truck, MapPin } from "lucide-react";

export interface ShippingData {
  address: string;
  city: string;
  province: string;
  postalCode: string;
  deliveryNotes: string;
}

interface ShippingInformationProps {
  onChange: (data: ShippingData, isValid: boolean) => void;
}

function ShippingInformation({ onChange }: ShippingInformationProps) {
  const [formData, setFormData] = useState<ShippingData>({
    address: "",
    city: "",
    province: "",
    postalCode: "",
    deliveryNotes: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ShippingData, string>>
  >({});

  // Validate required fields
  const validateField = (name: keyof ShippingData, value: string) => {
    const requiredFields: (keyof ShippingData)[] = [
      "address",
      "city",
      "province",
    ];

    if (requiredFields.includes(name) && !value.trim()) {
      return "This field is required.";
    }

    return "";
  };

  // Handle input changes
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    const fieldName = name as keyof ShippingData;

    const updatedData = {
      ...formData,
      [fieldName]: value,
    };

    setFormData(updatedData);

    const updatedErrors = {
      ...errors,
      [fieldName]: validateField(fieldName, value),
    };

    setErrors(updatedErrors);

    const isValid = (["address", "city", "province"] as const).every(
      (field) => validateField(field, updatedData[field]) === "",
    );

    onChange(updatedData, isValid);
  };

  // Input styling
  const inputClass = (field: keyof ShippingData) =>
    `w-full rounded-xl border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary ${
      errors[field] ? "border-red-500" : "border-border"
    }`;

  return (
    <section
      aria-labelledby="shipping-information-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"
        >
          <Truck size={21} />
        </div>

        <div>
          <h2 id="shipping-information-title" className="font-bold">
            Shipping Information
          </h2>

          <p className="text-sm text-muted">
            Where should we deliver your order?
          </p>
        </div>
      </div>

      {/* Address */}
      <div className="mt-6 space-y-5">
        {/* Street Address */}
        <div>
          <label
            htmlFor="shipping-address"
            className="mb-2 block text-sm font-medium"
          >
            Street Address <span aria-hidden="true">*</span>
          </label>

          <div className="relative">
            <MapPin
              size={18}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="shipping-address"
              type="text"
              name="address"
              autoComplete="street-address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your full address"
              required
              aria-invalid={Boolean(errors.address)}
              aria-describedby={
                errors.address ? "shipping-address-error" : undefined
              }
              className={`${inputClass("address")} pl-11`}
            />
          </div>

          {errors.address && (
            <p
              id="shipping-address-error"
              role="alert"
              className="mt-2 text-xs text-red-500"
            >
              {errors.address}
            </p>
          )}
        </div>

        {/* City and Province */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* City */}
          <div>
            <label
              htmlFor="shipping-city"
              className="mb-2 block text-sm font-medium"
            >
              City <span aria-hidden="true">*</span>
            </label>

            <input
              id="shipping-city"
              type="text"
              name="city"
              autoComplete="address-level2"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Kabul"
              required
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "shipping-city-error" : undefined}
              className={inputClass("city")}
            />

            {errors.city && (
              <p
                id="shipping-city-error"
                role="alert"
                className="mt-2 text-xs text-red-500"
              >
                {errors.city}
              </p>
            )}
          </div>

          {/* Province */}
          <div>
            <label
              htmlFor="shipping-province"
              className="mb-2 block text-sm font-medium"
            >
              Province <span aria-hidden="true">*</span>
            </label>

            <input
              id="shipping-province"
              type="text"
              name="province"
              autoComplete="address-level1"
              value={formData.province}
              onChange={handleChange}
              placeholder="e.g. Kabul"
              required
              aria-invalid={Boolean(errors.province)}
              aria-describedby={
                errors.province ? "shipping-province-error" : undefined
              }
              className={inputClass("province")}
            />

            {errors.province && (
              <p
                id="shipping-province-error"
                role="alert"
                className="mt-2 text-xs text-red-500"
              >
                {errors.province}
              </p>
            )}
          </div>
        </div>

        {/* Postal Code */}
        <div>
          <label
            htmlFor="shipping-postal-code"
            className="mb-2 block text-sm font-medium"
          >
            Postal Code
            <span className="ml-2 text-xs text-muted">(Optional)</span>
          </label>

          <input
            id="shipping-postal-code"
            type="text"
            name="postalCode"
            autoComplete="postal-code"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="Enter postal code"
            className={inputClass("postalCode")}
          />
        </div>

        {/* Delivery Notes */}
        <div>
          <label
            htmlFor="shipping-delivery-notes"
            className="mb-2 block text-sm font-medium"
          >
            Delivery Notes
            <span className="ml-2 text-xs text-muted">(Optional)</span>
          </label>

          <textarea
            id="shipping-delivery-notes"
            name="deliveryNotes"
            value={formData.deliveryNotes}
            onChange={handleChange}
            placeholder="Any special instructions for delivery?"
            rows={3}
            aria-describedby="delivery-notes-description"
            className={`${inputClass("deliveryNotes")} resize-none`}
          />

          <p
            id="delivery-notes-description"
            className="mt-2 text-xs text-muted"
          >
            Add instructions that may help the delivery person find your
            location.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ShippingInformation;
