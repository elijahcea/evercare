"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import * as z from "zod";

const nameSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(50, `${label} must be under 50 characters`)
    .regex(/^[A-Za-z][A-Za-z'\-\s]*$/, `Enter a valid ${label.toLowerCase()}`);

export const contactFormSchema = z.object({
  firstName: nameSchema("First name"),
  lastName: nameSchema("Last name"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .regex(/^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/, "Enter a valid phone number"),
  zip: z
    .string()
    .trim()
    .min(1, "ZIP code is required")
    .regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),
  email: z.union([z.literal(""), z.email("Enter a valid email address")]).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const initialValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  phone: "",
  zip: "",
  email: "",
};

const ZAPIER_WEBHOOK_URL = process.env.NEXT_PUBLIC_ZAPIER_WEBHOOK_URL;

const inputClasses =
  "w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-(--foreground) placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-(--color-brand-blue) focus:border-transparent";

const labelClasses = "mb-1.5 block text-sm font-medium text-slate-700";

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function handleChange(field: keyof ContactFormValues) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const result = contactFormSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactFormValues;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    if (!ZAPIER_WEBHOOK_URL) {
      console.error(
        "Missing NEXT_PUBLIC_ZAPIER_WEBHOOK_URL environment variable.",
      );
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(ZAPIER_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);

      setStatus("success");
      setValues(initialValues);
    } catch (error) {
      console.error("Failed to submit contact form", error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-slate-100 bg-white p-6 text-center shadow-sm">
        <p className="text-lg font-semibold text-(--color-brand-blue-dark)">
          Thanks — we&apos;ve received your information.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          A licensed agent will reach out to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelClasses}>
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            value={values.firstName}
            onChange={handleChange("firstName")}
            className={inputClasses}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
          />
          {errors.firstName && (
            <p id="firstName-error" className="mt-1.5 text-sm text-red-600">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lastName" className={labelClasses}>
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            value={values.lastName}
            onChange={handleChange("lastName")}
            className={inputClasses}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
          />
          {errors.lastName && (
            <p id="lastName-error" className="mt-1.5 text-sm text-red-600">
              {errors.lastName}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange("phone")}
          className={inputClasses}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1.5 text-sm text-red-600">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="zip" className={labelClasses}>
          ZIP code
        </label>
        <input
          id="zip"
          name="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          value={values.zip}
          onChange={handleChange("zip")}
          className={inputClasses}
          aria-invalid={!!errors.zip}
          aria-describedby={errors.zip ? "zip-error" : undefined}
        />
        {errors.zip && (
          <p id="zip-error" className="mt-1.5 text-sm text-red-600">
            {errors.zip}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          Email <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          className={inputClasses}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-sm text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong submitting your information. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-lg bg-(--color-brand-blue) px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}
