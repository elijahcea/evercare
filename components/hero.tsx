import Image from "next/image";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-blue-dark">
            WELCOME TO EVERCARE AGENCY
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-brand-blue sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            Expert Healthcare Guidance, Devoted to You
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Give us a call and a licensed agent will help you compare Medicare
            plans from multiple carriers to find quality coverage that fits your
            healthcare needs. We&apos;re here to help — at no cost to you.
          </p>

          <a
            href={`tel:${SITE.phoneTel}`}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-blue px-7 py-4 text-base font-semibold text-white shadow-sm hover:bg-brand-blue-dark sm:text-lg"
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

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-t-full rounded-b-3xl bg-slate-100">
            <Image
              src="/images/hero-couple.jpg"
              alt="A couple reviewing healthcare plan options on a laptop"
              fill
              priority
              className="object-cover object-[50%_20%]"
              sizes="(min-width: 1024px) 480px, 90vw"
            />
          </div>

          <div className="absolute bottom-8 right-0 hidden max-w-[220px] items-start gap-3 rounded-xl bg-white px-4 py-3 shadow-lg sm:flex lg:-right-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold text-emerald-600">
                No Cost to You
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                No obligation to enroll
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
