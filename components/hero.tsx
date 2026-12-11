import Image from "next/image";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-brand-blue sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            Welcome to EverCare
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Our licensed agents compare Medicare plans from multiple carriers to
            help you find quality coverage that fits your healthcare needs —
            with no cost to you.
          </p>

          <div className="mt-8">
            <p className="mb-3 font-semibold text-brand-blue-dark">
              Speak with us to get started
            </p>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="w-full sm:max-w-sm inline-flex items-center justify-center gap-3 rounded-full bg-brand-blue px-7 py-4 text-base font-semibold text-white shadow-sm hover:bg-brand-blue-dark sm:text-lg"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
              Call {SITE.phoneDisplay}
            </a>
            <p className="mt-3 text-sm text-slate-500">
              TTY {SITE.tty} &middot; {SITE.hours}
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          {/* Photos: Hector Reyes, Raymond Petrik, Vitaly Gariev on Unsplash (Unsplash License) */}
          <div className="grid aspect-[6/5] grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
            <div className="relative row-span-2 overflow-hidden rounded-3xl bg-slate-100">
              <Image
                src="/images/hero-women-outdoors.webp"
                alt="A smiling woman taking an elderly women in a wheelchair on a walk outdoors"
                fill
                priority
                className="object-cover object-[38%_50%]"
                sizes="(min-width: 1024px) 300px, 50vw"
              />
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-slate-100">
              <Image
                src="/images/hero-couple-sitting.webp"
                alt="An elderly couple sitting on a bench facing mountains"
                fill
                priority
                className="object-cover object-[48%_40%]"
                sizes="(min-width: 1024px) 300px, 50vw"
              />
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-slate-100">
              <Image
                src="/images/hero-woman-outdoors.webp"
                alt="A smiling older woman outdoors"
                fill
                priority
                className="object-cover object-[56%_30%]"
                sizes="(min-width: 1024px) 300px, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
