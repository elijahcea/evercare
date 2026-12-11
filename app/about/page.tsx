import type { Metadata } from "next";
import { PHONE_LABEL, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | EverCare Agency",
  description:
    "Learn about EverCare Agency's mission, values, and the licensed agents who help clients find the right health coverage.",
};

const values = [
  {
    title: "Client First",
    description:
      "Our agents understand the importance of quality healthcare. We want to find the right plan for your healthcare needs.",
  },
  {
    title: "Premium Support",
    description:
      "The enrollment process can be daunting. Our agents make the experience seamless and are a resource to you long after enrollment.",
  },
  {
    title: "Industry Experts",
    description:
      "We use our Medicare expertise to empower you to make a well-informed decision on your healthcare.",
  },
];

const team = [
  { name: "Caleb Cea", title: "Co-founder / Licensed Agent" },
  { name: "[Agent Name]", title: "[Title / Role]" },
  { name: "[Agent Name]", title: "[Title / Role]" },
];

export default function About() {
  return (
    <main className="flex-1">
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-blue-dark">
            ABOUT US
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-brand-blue-dark sm:text-4xl">
            About {SITE.name} Agency
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            [Add a mission statement here — a few sentences describing why your
            agency exists and who you help.]
          </p>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Our Story
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            [Add background on how the agency was founded, how long you&apos;ve
            been helping clients, and what sets your approach apart.]
          </p>
          <p className="mt-4 text-base leading-7 text-slate-600">
            [Add a second paragraph here if needed.]
          </p>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              What We Stand For
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Our goal is to make the enrollment process as simple as possible,
              while providing you with the information you need to confidently
              choose the right plan.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Meet Our Team
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Meet a few of the team members ready to assist you.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {team.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm"
              >
                <div className="h-20 w-20 rounded-full bg-slate-200" />
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-brand-tint">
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
