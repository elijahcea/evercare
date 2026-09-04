import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { StatsBar } from "@/components/stats-bar";
import { PHONE_LABEL, SITE } from "@/lib/site";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-white font-sans">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <Expertise />
        <section id="contact" className="scroll-mt-28 border-t border-slate-100 bg-slate-50">
          <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
            <p className="text-sm font-semibold text-blue-600">
              Licensed support, at no cost to you
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Talk with an EverCare Agency agent
            </h2>
            <p className="mt-4 text-slate-500">
              Have questions about Medicare or ACA coverage? Call a licensed
              insurance agent during business hours ({SITE.hours}).
            </p>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Call {PHONE_LABEL}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
