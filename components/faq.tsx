import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

type Question = {
  question: string;
  answer: ReactNode;
  source?: { label: string; href: string };
};

const questions: Question[] = [
  {
    question: "When is the Medicare Annual Open Enrollment Period (AEP)?",
    answer: (
      <>
        <p>
          Medicare&apos;s Open Enrollment Period, often called the Annual
          Enrollment Period or AEP, runs from <strong>October 15 to December 7</strong>{" "}
          every year. During this time you can:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Join, switch, or drop a Medicare Advantage plan</li>
          <li>Join, switch, or drop a Medicare drug plan</li>
          <li>Switch between Original Medicare and Medicare Advantage</li>
        </ul>
        <p className="mt-3">
          Changes you make take effect on January 1 of the following year.
        </p>
      </>
    ),
    source: {
      label: "Medicare.gov",
      href: "https://www.medicare.gov/health-drug-plans/open-enrollment",
    },
  },
  {
    question: "Am I eligible for Medicare?",
    answer: (
      <>
        <p>
          Generally, you&apos;re eligible for Medicare if you&apos;re{" "}
          <strong>65 or older</strong>. You may also qualify before 65 if:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            You&apos;ve received Social Security or Railroad Retirement Board
            disability benefits for 24 months
          </li>
          <li>You have ALS (Lou Gehrig&apos;s disease)</li>
          <li>
            You have End-Stage Renal Disease (permanent kidney failure that
            requires dialysis or a transplant)
          </li>
        </ul>
        <p className="mt-3">
          Not sure where you stand? Give us a call and we&apos;ll help you
          understand when and how to enroll.
        </p>
      </>
    ),
    source: {
      label: "HHS.gov",
      href: "https://www.hhs.gov/answers/medicare-and-medicaid/who-is-eligible-for-medicare/index.html",
    },
  },
  {
    question: "Do Medicare insurance plans differ between carriers?",
    answer: (
      <>
        <p>
          Yes. Medicare Advantage and prescription drug plans can differ from
          one carrier to the next in monthly premiums, copays and deductibles,
          which doctors and hospitals are in network, which prescriptions are
          covered, and extra benefits like dental, vision, and hearing.
          Medicare Supplement plans with the same letter have the same
          benefits, but their premiums can vary by carrier. Plans and prices
          also depend on where you live and can change each year.
        </p>
        <p className="mt-3">
          That&apos;s why EverCare&apos;s licensed agents compare plans from
          multiple carriers side by side, so you can find coverage that fits
          your healthcare needs and your budget.
        </p>
      </>
    ),
  },
  {
    question: "Are EverCare services free?",
    answer: (
      <p>
        Yes. Our agents are paid by the insurance carrier you choose to enroll
        with, never by you. There&apos;s no cost for our help and no obligation
        to enroll.
      </p>
    ),
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold tracking-widest text-brand-blue">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-brand-blue-dark sm:text-4xl"
          >
            Common Questions
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-600">
            Can&apos;t find your answer? Our team is happy to help. Call{" "}
            <a
              href={`tel:${SITE.phoneTel}`}
              className="font-semibold whitespace-nowrap text-brand-blue underline underline-offset-4 hover:text-brand-blue-dark"
            >
              {SITE.phoneDisplay}
            </a>{" "}
            (TTY {SITE.tty}) for more information.
          </p>
        </div>

        <div className="border-t border-slate-200 lg:col-span-7">
          {questions.map((item) => (
            <details
              key={item.question}
              name="faq"
              className="group border-b border-slate-200"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-brand-blue-dark hover:text-brand-blue sm:text-xl [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="pb-6 text-base leading-7 text-slate-600">
                {item.answer}
                {item.source ? (
                  <p className="mt-3 text-sm">
                    Source:{" "}
                    <a
                      href={item.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-blue underline underline-offset-2 hover:text-brand-blue-dark"
                    >
                      {item.source.label}
                    </a>
                  </p>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
