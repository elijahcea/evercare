import type { Metadata } from "next";
import { ContactForm } from "@/components/form";

export const metadata: Metadata = {
  title: "Contact Us | EverCare Agency",
  description:
    "Get in touch with a licensed insurance agent at EverCare Agency.",
};

export default function Contact() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-(--color-brand-blue-dark) sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-slate-600">
          Share your details and a licensed agent will follow up with you shortly.
        </p>
      </div>

      <ContactForm />
    </main>
  );
}
