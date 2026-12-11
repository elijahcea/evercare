import type { Metadata } from "next";
import Image from "next/image";
import { PHONE_LABEL, SITE } from "@/lib/site";
import { Faq } from "@/components/faq";
import { CARRIERS } from "@/lib/carriers";

export const metadata: Metadata = {
  title: "Carriers & Plans | EverCare Agency",
  description:
    "EverCare Agency's licensed agents help you compare Medicare plans from trusted insurance carriers and find coverage that fits your needs.",
};

const medicarePlans = [
  "Medicare Advantage (Part C)",
  "Medicare Supplement (Medigap)",
  "Prescription Drug Coverage (Part D)",
];

function CarrierGrid() {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
      {CARRIERS.slice(0, 6).map((carrier, index) => (
        <div
          key={index}
          className="flex h-24 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 text-center text-sm font-medium text-slate-400"
        >
          {carrier.logo ? (
            <Image
              src={carrier.logo}
              alt={carrier.name}
              width={144}
              height={48}
              className="h-12 w-auto max-w-full object-contain"
            />
          ) : (
            <span className="text-center text-sm font-semibold text-slate-600">
              {carrier.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function PlanList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </span>
          <span className="text-base text-slate-700">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Carriers() {
  return (
    <main className="flex-1">
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-blue-dark">
            MEDICARE EXPERTS
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-brand-blue-dark sm:text-4xl">
            Support You Can Trust
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Our licensed agents work with plans from a range of insurance
            carriers and help you compare your options side by side, so you can
            choose coverage with confidence.
          </p>
        </div>
      </section>

      <section
        id="medicare"
        className="scroll-mt-28 border-t border-slate-100 bg-slate-50 px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <p className="inline-flex rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-blue-dark">
            MEDICARE
          </p>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            Medicare Guidance
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            If you qualify for Medicare, our licensed agents can walk you
            through the plan types below, explain how they work, and help you
            compare plans from the carriers we work with. Coverage is provided
            by the insurance carrier you choose.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Plan Types We Can Help With
              </h3>
              <PlanList items={medicarePlans} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Carriers We Work With
              </h3>
              <CarrierGrid />
            </div>
          </div>
        </div>
      </section>

      <Faq />

      <section className="border-t border-slate-100 bg-brand-tint">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Not sure which plan is right for you?
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Talk with a licensed {SITE.name} Agency agent. We&apos;ll help you
            review your options at no cost and with no obligation.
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
