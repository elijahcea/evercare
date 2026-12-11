import Image from "next/image";
import type { ReactNode } from "react";
import { CARRIERS } from "@/lib/carriers";
import { SITE } from "@/lib/site";

type Reason = {
  title: string;
  description: string;
  icon: ReactNode;
};

const iconProps = {
  viewBox: "0 0 24 24",
  className: "h-6 w-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  "aria-hidden": true,
} as const;

const reasons: Reason[] = [
  {
    title: "Unbiased Guidance",
    description:
      "Our licensed agents are paid by the insurance carriers, never by you. Our help costs you nothing, and our only goal is finding the plan that's right for you.",
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z"
        />
      </svg>
    ),
  },
  {
    title: "Your Agent, Year-Round",
    description:
      "Your licensed Medicare expert becomes your insurance agent and stays with you long after you enroll, reviewing your coverage and answering questions all year so your plan keeps fitting your needs.",
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        />
      </svg>
    ),
  },
  {
    title: `Trusted Carriers`,
    description:
      "We compare plans from a wide range of insurance carriers, so you can be confident you have strong coverage that fits your healthcare needs and your budget.",
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
        />
      </svg>
    ),
  },
];

export function WhyEverCare() {
  return (
    <section
      id="why-evercare"
      aria-labelledby="why-evercare-heading"
      className="scroll-mt-28 bg-brand-tint px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest text-brand-blue">
            WHY EVERCARE
          </p>
          <h2
            id="why-evercare-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-brand-blue-dark sm:text-4xl"
          >
            Medicare Help That Puts You First
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-white lg:col-span-5 lg:aspect-4/5">
            {/* Photo: Centre for Ageing Better on Unsplash (Unsplash License) */}
            <Image
              src="/images/why-evercare-phone.webp"
              alt="A smiling older woman on a phone call while using her laptop"
              fill
              className="object-cover object-[62%_50%]"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {reasons.map((reason) => (
                <li
                  key={reason.title}
                  className="flex gap-5 rounded-2xl border border-brand-blue bg-white p-6 shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    {reason.icon}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-brand-blue-dark">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-slate-600">
                      {reason.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="inline-flex rounded-full bg-brand-blue px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-blue-dark"
              >
                Call {SITE.phoneDisplay}
              </a>
              <p className="text-sm text-slate-600">
                TTY {SITE.tty} &middot; {SITE.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
