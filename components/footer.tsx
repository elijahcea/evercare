import Link from "next/link";
import { Logo } from "@/components/logo";
import { PHONE_LABEL, SITE } from "@/lib/site";

const quickLinks = [
  { label: "Carriers & Plans", href: "/carriers" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
              Licensed insurance agents helping you find Medicare health
              coverage that fits your needs — at no cost to you.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-brand-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Legal</h2>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-brand-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Talk to an Agent
            </h2>
            <p className="mt-4 text-sm text-slate-600">{SITE.hours}</p>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="mt-2 inline-block text-base font-semibold text-brand-blue hover:text-brand-blue-dark"
            >
              {PHONE_LABEL}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6">
          <p className="text-xs leading-5 text-slate-500">
            {SITE.name} Agency is not connected with or endorsed by the U.S.
            government or the federal Medicare program. This is an advertisement
            for insurance. Not all plans are available in all areas. Benefits,
            premiums, and cost-sharing may change on January 1 of each year. Not
            all plans offer all of these benefits. Benefits may vary by carrier
            and location. Limitations and exclusions may apply. We do not offer
            every plan available in your area. Currently we represent multiple
            organizations which offer several products in your area. Please
            contact{" "}
            <a
              target="_blank"
              href="https://medicare.gov"
              className="border-b border-brand-blue"
            >
              Medicare.gov
            </a>
            , 1-800-MEDICARE, or your local State Health Insurance Assistance
            Program (SHIP) to get information on all of your options. Plans are
            insured or covered by a Medicare Advantage organization with a
            Medicare contract and/or a Medicare-approved Part D sponsor.
            Enrollment in the described plan type may be limited to certain
            times of the year unless you qualify for a Special Enrollment
            Period. Enrollment depends on the plan&apos;s contract renewal with
            Medicare. The benefit information provided is a brief summary, not a
            complete description of benefits. For more information, contact the
            plan. Limitations, copayments, and restrictions may apply.
          </p>
          <p className="mt-3 text-xs text-slate-400">
            © {new Date().getFullYear()} {SITE.name} Agency. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
