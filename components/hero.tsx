import Image from "next/image";
import { PHONE_LABEL, SITE } from "@/lib/site";

function Star() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-amber-400" fill="currentColor" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-blue-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
            MEET EVERCARE AGENCY
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-brand-blue sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            Guided Healthcare Options
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Once we receive some simple information, we&apos;ll bring you customized
            Medicare solutions that fit your healthcare needs — at no cost to you.
          </p>

          <form
            action="#plans"
            className="mt-8 max-w-xl rounded-2xl bg-slate-100 p-4 sm:p-5"
          >
            <label htmlFor="zip" className="text-sm font-medium text-slate-700">
              Find plans in your area:
            </label>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-0">
              <input
                id="zip"
                name="zip"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                required
                maxLength={5}
                pattern="[0-9]{5}"
                placeholder="Enter ZIP Code"
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none ring-brand-blue placeholder:text-slate-400 focus:ring-2 sm:rounded-r-none"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-xl bg-brand-blue px-6 text-sm font-semibold text-white hover:bg-brand-blue-dark sm:rounded-l-none"
              >
                Shop Plans
              </button>
            </div>
          </form>

          <a
            href={`tel:${SITE.phoneTel}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-blue px-5 py-2.5 text-sm font-semibold text-brand-blue hover:bg-brand-blue/10"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
            Call {PHONE_LABEL}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} />
              ))}
            </div>
            <p className="text-sm text-slate-600">
              4.8 out of 5 on{" "}
              <a href="#contact" className="font-medium text-brand-blue hover:underline">
                2.3k+ Google Reviews
              </a>
            </p>
          </div>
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

          <div className="absolute left-0 top-16 hidden items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg sm:flex lg:-left-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.118a7.5 7.5 0 0 1 15 0A17.93 17.93 0 0 1 12 21.75c-2.676 0-5.216-.584-7.5-1.632Z"
                />
              </svg>
            </span>
            <div>
              <p className="text-lg font-bold leading-none text-brand-blue">500K+</p>
              <p className="mt-1 text-xs text-slate-500">Clients Helped</p>
            </div>
          </div>

          <div className="absolute bottom-8 right-0 hidden max-w-[220px] items-start gap-3 rounded-xl bg-white px-4 py-3 shadow-lg sm:flex lg:-right-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold text-emerald-600">No Cost to You</p>
              <p className="mt-0.5 text-xs text-slate-500">No obligation to enroll</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
