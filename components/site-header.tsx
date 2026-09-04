"use client";

import { useState } from "react";
import { Logo } from "@/components/logo";
import { PHONE_LABEL, SITE } from "@/lib/site";

const navItems = [
  {
    label: "Medicare",
    href: "#medicare",
    children: [
      { label: "Medicare Advantage", href: "#medicare" },
      { label: "Medicare Supplement", href: "#medicare" },
      { label: "Prescription Drug Plans", href: "#medicare" },
    ],
  },
  {
    label: "ACA Insurance",
    href: "#aca",
    children: [
      { label: "Individual & Family Plans", href: "#aca" },
      { label: "Special Enrollment", href: "#aca" },
      { label: "Tax Credits & Subsidies", href: "#aca" },
    ],
  },
  { label: "Blog", href: "#contact" },
  {
    label: "About Us",
    href: "#contact",
    children: [
      { label: "Our Story", href: "#contact" },
      { label: "Licensed Agents", href: "#contact" },
    ],
  },
  {
    label: "Get Help",
    href: "#contact",
    children: [
      { label: "Talk to an Agent", href: `tel:${SITE.phoneTel}` },
      { label: "FAQs", href: "#contact" },
    ],
  },
];

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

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
      <div className="bg-blue-600 px-4 py-2 text-center text-xs text-white sm:text-sm">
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

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-600"
                >
                  {item.label}
                  <Chevron className="h-4 w-4 text-slate-400" />
                </a>
                <div className="invisible absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="rounded-xl border border-slate-100 bg-white py-2 shadow-lg">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-700 hover:text-blue-600"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="hidden items-center gap-2 text-sm font-semibold text-blue-600 xl:inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            {PHONE_LABEL}
          </a>
          <a
            href="#contact"
            className="hidden rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 sm:inline-flex"
          >
            Contact Us
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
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
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block text-base font-medium text-slate-800"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
                {item.children ? (
                  <ul className="mt-2 space-y-1 border-l border-slate-200 pl-3">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          className="block py-1 text-sm text-slate-500"
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-4 flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white sm:hidden"
            onClick={() => setOpen(false)}
          >
            Contact Us
          </a>
        </nav>
      ) : null}
    </header>
  );
}
