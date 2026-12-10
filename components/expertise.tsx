import Link from "next/link";
import type { ReactNode } from "react";

type Offering = {
  title: string;
  description: string;
  href: string;
  tileClass: string;
  icon: ReactNode;
};

const iconProps = {
  viewBox: "0 0 24 24",
  className: "h-9 w-9",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  "aria-hidden": true,
} as const;

const offerings: Offering[] = [
  {
    title: "Medicare Advantage",
    description:
      "All-in-one plans that often include extras like dental, vision, and prescription coverage.",
    href: "/carriers#medicare",
    tileClass: "bg-brand-blue/10",
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
        />
      </svg>
    ),
  },
  {
    title: "Medicare Supplement",
    description:
      "Medigap plans that help pay costs Original Medicare doesn't, like copays and deductibles.",
    href: "/carriers#medicare",
    tileClass: "bg-amber-100",
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
        />
      </svg>
    ),
  },
  {
    title: "Prescription Drug Plans",
    description:
      "Part D coverage that helps lower the cost of the medications you take.",
    href: "/carriers#medicare",
    tileClass: "bg-emerald-100",
    icon: (
      <svg {...iconProps}>
        <rect
          x="3"
          y="9"
          width="18"
          height="6"
          rx="3"
          transform="rotate(-45 12 12)"
        />
        <path strokeLinecap="round" d="m9.5 9.5 5 5" />
      </svg>
    ),
  },
];

export function Expertise() {
  return (
    <section
      id="plans"
      className="scroll-mt-28 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest text-brand-blue">
            EXPERT MEDICARE GUIDANCE
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-blue-dark sm:text-4xl">
            Medicare Coverage, Made Simple
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {offerings.map((offering) => (
            <article
              key={offering.title}
              className={`flex flex-col rounded-3xl border border-transparent p-8 text-brand-blue-dark transition duration-300 ease-out hover:scale-[1.03] hover:border-brand-blue hover:shadow-md focus-within:scale-[1.03] focus-within:border-brand-blue motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-within:scale-100 ${offering.tileClass}`}
            >
              {offering.icon}
              <h3 className="mt-6 text-2xl font-bold">{offering.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-700">
                {offering.description}
              </p>
              <Link
                href={offering.href}
                className="mt-auto pt-8 text-base font-semibold underline underline-offset-4 hover:text-brand-blue"
              >
                Learn More
                <span className="sr-only"> about {offering.title}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
