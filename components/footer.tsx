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
              Licensed insurance agents helping you find Medicare and ACA
              health coverage that fits your needs — at no cost to you.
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
            <p className="mt-4 text-sm text-slate-600">
              {SITE.hours}
            </p>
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
            {SITE.name} Agency is not connected with or endorsed by the
            U.S. government or the federal Medicare program.
            [Add any additional licensing, disclosure, or disclaimer copy
            here.]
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
