import { useState } from "react";
import type { ChangeEvent } from "react";
import { User, Mail, Phone } from "lucide-react";

export interface CustomerData {
  fullName: string;
  email: string;
  phone: string;
}

interface CustomerInformationProps {
  onChange: (data: CustomerData, isValid: boolean) => void;
}

function CustomerInformation({ onChange }: CustomerInformationProps) {
  const [formData, setFormData] = useState<CustomerData>({
    fullName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof CustomerData, string>>
  >({});

  const validateField = (name: keyof CustomerData, value: string) => {
    if (!value.trim()) {
      return "This field is required.";
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(value.trim())) {
        return "Please enter a valid email address.";
      }
    }

    if (name === "phone") {
      const phoneRegex = /^\+?[0-9\s-]{7,15}$/;

      if (!phoneRegex.test(value.trim())) {
        return "Please enter a valid phone number.";
      }
    }

    return "";
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    const fieldName = name as keyof CustomerData;

    const updatedData = {
      ...formData,
      [fieldName]: value,
    };

    setFormData(updatedData);

    const error = validateField(fieldName, value);

    const updatedErrors = {
      ...errors,
      [fieldName]: error,
    };

    setErrors(updatedErrors);

    const isValid = Object.keys(updatedData).every((key) => {
      const field = key as keyof CustomerData;

      return validateField(field, updatedData[field]) === "";
    });

    onChange(updatedData, isValid);
  };

  const inputClass = (field: keyof CustomerData) =>
    `w-full rounded-xl border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary ${
      errors[field] ? "border-red-500" : "border-border"
    }`;

  return (
    <section
      aria-labelledby="customer-information-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"
          aria-hidden="true"
        >
          <User size={21} />
        </div>

        <div>
          <h2 id="customer-information-title" className="font-bold">
            Customer Information
          </h2>

          <p className="text-sm text-muted">Enter your personal details.</p>
        </div>
      </div>

      {/* Form fields */}
      <div className="mt-6 space-y-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="customer-full-name"
            className="mb-2 block text-sm font-medium"
          >
            Full Name
          </label>

          <div className="relative">
            <User
              size={18}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="customer-full-name"
              type="text"
              name="fullName"
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "full-name-error" : undefined}
              className={`${inputClass("fullName")} pl-11`}
            />
          </div>

          {errors.fullName && (
            <p
              id="full-name-error"
              role="alert"
              className="mt-2 text-xs text-red-500"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="customer-email"
            className="mb-2 block text-sm font-medium"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={18}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="customer-email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`${inputClass("email")} pl-11`}
            />
          </div>

          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-2 text-xs text-red-500"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="customer-phone"
            className="mb-2 block text-sm font-medium"
          >
            Phone Number
          </label>

          <div className="relative">
            <Phone
              size={18}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="customer-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+93 700 000 000"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={`${inputClass("phone")} pl-11`}
            />
          </div>

          {errors.phone && (
            <p
              id="phone-error"
              role="alert"
              className="mt-2 text-xs text-red-500"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default CustomerInformation;
