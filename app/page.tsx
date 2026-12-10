import { CarrierCarousel } from "@/components/carrier-carousel";
import { Expertise } from "@/components/expertise";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { WhyEverCare } from "@/components/why-evercare";
import { PHONE_LABEL, SITE } from "@/lib/site";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <CarrierCarousel />
      <Expertise />
      <WhyEverCare />
      <Faq />
      <section className="border-t border-slate-100 bg-slate-100">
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
    </main>
  );
}
