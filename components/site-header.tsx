"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { PHONE_LABEL, SITE } from "@/lib/site";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Carriers & Plans", href: "/carriers" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-brand-blue px-4 py-2 text-center text-xs text-white sm:text-sm">
        <p>
          Speak to a Licensed Insurance Agent —{" "}
          <a href={`tel:${SITE.phoneTel}`} className="underline underline-offset-2">
            {SITE.phoneDisplay}
          </a>{" "}
          | TTY {SITE.tty} | {SITE.hours}
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium text-slate-700 hover:text-brand-blue"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="hidden items-center gap-2 text-base font-semibold text-brand-blue xl:inline-flex"
          >
            <PhoneIcon className="h-5 w-5" />
            {PHONE_LABEL}
          </a>
          <Link
            href="/contact"
            className="hidden rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-2 py-3 text-lg font-medium text-slate-800 hover:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${SITE.phoneTel}`}
            className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-brand-blue px-4 py-3 text-base font-semibold text-brand-blue"
            onClick={() => setOpen(false)}
          >
            <PhoneIcon className="h-5 w-5" />
            Call {PHONE_LABEL}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
