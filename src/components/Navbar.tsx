"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { CONTACT_EMAIL } from "@/lib/links";

// TODO: replace with the real links from the Figma navbar
const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Restaurants", href: "#grow" },
  { label: "Riders", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: `mailto:${CONTACT_EMAIL}` },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 mx-auto mt-4 w-[calc(100%-32px)] max-w-[1220px] md:mt-6">
      <nav className="flex h-14 items-center justify-between bg-ink px-4 md:h-[70px] md:px-5">
        <Link href="/" aria-label="Behtafood home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 text-sm text-white/85 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#download"
          className="hidden bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-cream lg:inline-block"
        >
          Download app
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center text-white lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2}>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full bg-ink px-4 pb-5 lg:hidden">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-t border-white/10 py-3 text-white/90"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#download"
            onClick={() => setOpen(false)}
            className="mt-2 block bg-white py-3 text-center font-medium text-ink"
          >
            Download app
          </a>
        </div>
      )}
    </header>
  );
}
