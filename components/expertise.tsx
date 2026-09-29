function CheckItem({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
          dark ? "bg-brand-blue/20 text-brand-blue" : "bg-brand-blue/10 text-brand-blue"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
        </svg>
      </span>
      <span className={dark ? "text-slate-100" : "text-slate-700"}>{children}</span>
    </li>
  );
}

export function Expertise() {
  return (
    <section id="plans" className="scroll-mt-28 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-blue-dark">
            WHAT WE OFFER
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Two Areas of Expertise
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            EverCare Agency specializes in helping people compare Medicare and ACA
            health insurance options so they can enroll with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article
            id="medicare"
            className="flex scroll-mt-28 flex-col rounded-3xl bg-brand-blue-dark p-7 text-white shadow-sm sm:p-9"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
                <rect x="4" y="7" width="16" height="12" rx="2" fill="#ef4444" />
                <path d="M11 10h2v8h-2z" fill="white" />
                <path d="M8 13h8v2H8z" fill="white" />
                <path d="M8 4.5h8v3H8z" fill="#f87171" />
              </svg>
            </div>
            <p className="w-fit rounded-full bg-brand-blue/20 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-blue">
              PRIMARY SPECIALTY
            </p>
            <h3 className="mt-4 text-2xl font-bold">Medicare</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Licensed agents help you compare Medicare Advantage, Supplement, and
              Part D options based on doctors, prescriptions, and budget.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <CheckItem dark>Medicare Advantage (Part C)</CheckItem>
              <CheckItem dark>Medicare Supplement (Medigap)</CheckItem>
              <CheckItem dark>Prescription Drug Coverage (Part D)</CheckItem>
            </ul>
            <a
              href="/carriers#medicare"
              className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:text-white"
            >
              Explore Medicare
              <span aria-hidden="true">→</span>
            </a>
          </article>

          <article
            id="aca"
            className="flex scroll-mt-28 flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414A1 1 0 0 1 19 9.414V19a2 2 0 0 1-2 2Z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">ACA Health Insurance</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Find Affordable Care Act plans for individuals and families, including
              help with special enrollment periods and premium tax credits.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <CheckItem>Individual &amp; Family Plans</CheckItem>
              <CheckItem>Special Enrollment Periods</CheckItem>
              <CheckItem>Premium Tax Credits &amp; Subsidies</CheckItem>
            </ul>
            <a
              href="/carriers#aca"
              className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:text-brand-blue-dark"
            >
              Explore ACA Health Insurance
              <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
