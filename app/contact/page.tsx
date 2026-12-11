import type { Metadata } from "next";
import { PHONE_LABEL, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | EverCare Agency",
  description:
    "Get in touch with a licensed insurance agent at EverCare Agency.",
};

const cardClasses =
  "flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm";

export default function Contact() {
  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-(--color-brand-blue-dark) sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 text-slate-600">
            Have questions? Reach out and a licensed agent will be happy to
            help.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className={cardClasses}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Call Us
            </h2>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="mt-3 text-lg font-semibold text-brand-blue hover:text-brand-blue-dark"
            >
              {PHONE_LABEL}
            </a>
            <p className="mt-2 text-sm text-slate-600">{SITE.hours}</p>
          </div>

          <div className={cardClasses}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Email Us
            </h2>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 text-lg font-semibold break-all text-brand-blue hover:text-brand-blue-dark"
            >
              {SITE.email}
            </a>
            <p className="mt-2 text-sm text-slate-600">
              Send us your questions anytime.
            </p>
          </div>
        </div>
      </main>
      <section className="border-t border-slate-100 bg-brand-tint">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Ready to talk with a licensed agent?
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            We&apos;re here to help, at no cost to you.
          </p>
          <a
            href={`tel:${SITE.phoneTel}`}
            className="mt-6 inline-flex rounded-lg bg-brand-blue px-6 py-3 text-base font-semibold text-white hover:bg-brand-blue-dark"
          >
            Call {PHONE_LABEL}
          </a>
        </div>
      </section>
    </>
  );
}
