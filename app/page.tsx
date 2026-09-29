import Link from "next/link";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { StatsBar } from "@/components/stats-bar";
import { PHONE_LABEL, SITE } from "@/lib/site";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <StatsBar />
      <Expertise />
      <section
        id="contact"
        className="scroll-mt-28 border-t border-slate-100 bg-slate-50"
      >
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <p className="text-sm font-semibold text-brand-blue">
            Licensed support, at no cost to you
          </p>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Talk with an EverCare Agency agent
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Have questions about Medicare or ACA coverage? Call a licensed
            insurance agent during business hours ({SITE.hours}), or send us
            your information and we&apos;ll reach out to you.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="inline-flex rounded-lg bg-brand-blue px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue-dark"
            >
              Call {PHONE_LABEL}
            </a>
            <Link
              href="/contact"
              className="inline-flex rounded-lg border border-brand-blue px-5 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-blue/10"
            >
              Send Your Information
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
