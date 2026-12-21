"use client";

import { useState } from "react";
import { LogoMark } from "./Logo";
import { Star } from "./Star";
import { CONTACT_EMAIL, RESTAURANT_PORTAL_URL, SOCIAL } from "@/lib/links";

// TODO: replace "#" with the real pages
const company = [
  { label: "About Us", href: "#" },
  { label: "Coverage", href: "#grow" },
  { label: "Deliver", href: "#" },
  { label: "Vendor", href: "#grow" },
  { label: "Ambassador", href: "#" },
];
const partnership = [
  { label: "Restaurants", href: RESTAURANT_PORTAL_URL },
  { label: "Riders", href: "#grow" },
];
const legal = [
  { label: "Legal Hub", href: "#" },
  { label: "Safety", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
];
// Add Facebook here (with mobileOnly/desktopOnly if needed) once there is a page URL
const socials: { label: string; href: string; color: string; desktopOnly?: boolean; mobileOnly?: boolean }[] = [
  { label: "Twitter / X", href: SOCIAL.x, color: "#ffb900" },
  { label: "Instagram", href: SOCIAL.instagram, color: "#a187ff" },
  { label: "LinkedIn", href: SOCIAL.linkedin, color: "#de482a" },
  { label: "Tiktok", href: SOCIAL.tiktok, color: "#1fe08f" },
];

function Newsletter() {
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus("error");
        // TODO: send the address to the newsletter service (e.g. Mailchimp, Brevo)
        setStatus("done");
        e.currentTarget.reset();
      }}
    >
      <div className="flex border-y border-white/15 md:mt-0">
        <label className="flex flex-1 flex-col justify-center py-4 pr-4 md:py-5 md:pr-8">
          <span className="sr-only text-sm text-white md:not-sr-only md:mb-2">Email:</span>
          <input
            name="email"
            type="email"
            required
            placeholder="yourname@email.com"
            autoComplete="email"
            onChange={() => status !== "idle" && setStatus("idle")}
            className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/35 md:text-[28px]"
          />
        </label>
        <button
          type="submit"
          className="flex items-center gap-3 border-l border-white/15 px-5 text-sun transition hover:text-white md:w-[34%] md:px-8 md:text-[26px] md:font-medium md:text-white md:hover:text-sun"
        >
          <span className="sr-only md:not-sr-only">Join Now</span>
          <svg viewBox="0 0 32 16" className="h-6 w-8" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path d="M0 8h30M23 1l7 7-7 7" />
          </svg>
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm">
        {status === "done" && <span className="text-[#1fe08f]">You&apos;re in! Thanks for subscribing.</span>}
        {status === "error" && <span className="text-[#ff7a5c]">Please enter a valid email address.</span>}
      </p>
    </form>
  );
}

function LinkList({ items, className = "" }: { items: { label: string; href: string }[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="hover:text-sun">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="bg-black px-5 pb-6 pt-10 text-white md:px-[3vw] md:pb-10 md:pt-16">
      <div className="mx-auto max-w-[1320px]">
        {/* Heading + newsletter */}
        <div className="md:flex md:items-end md:justify-between md:gap-8">
          <h2 className="flex gap-2 text-[22px] font-bold leading-[1.05] tracking-[-0.03em] md:gap-4 md:text-[clamp(44px,5.2vw,76px)]">
            <Star className="mt-1 h-5 w-5 shrink-0 text-sun md:mt-[0.12em] md:h-[0.6em] md:w-[0.6em]" />
            <span>
              Lets do
              <br />
              <span className="text-[#8a8a8a]">Cool stuff together</span>
            </span>
          </h2>
          <p className="ml-7 mt-2 text-xs md:mb-2 md:ml-0 md:mt-0 md:shrink-0 md:text-lg md:text-[#f7c97a]">
            Subscribe to our newsletter
          </p>
        </div>
        <div className="mt-6 md:mt-5">
          <Newsletter />
        </div>

        {/* Mobile: socials grid, then labelled link groups */}
        <div className="md:hidden">
          <ul className="grid grid-cols-2 border-y border-white/15">
            {socials
              .filter((s) => !s.desktopOnly)
              .map((s, i) => (
                <li key={s.label} className={`${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""} border-white/15`}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 py-4 text-sm font-semibold">
                    <span style={{ color: s.color }}>
                      <Star className="h-3 w-3" />
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
          <div className="space-y-8 border-b border-white/15 py-8 text-sm">
            {[
              { title: "Company", items: company },
              { title: "Support", items: legal },
              { title: "Partnership", items: partnership },
            ].map((g) => (
              <div key={g.title} className="grid grid-cols-[110px_1fr] gap-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-white/50">{g.title}</p>
                <LinkList items={g.items} className="space-y-4" />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: tagline + links */}
        <div className="hidden grid-cols-[1fr_1.3fr_1fr] gap-10 border-b border-white/15 py-10 text-sm md:grid">
          <div className="max-w-[260px] leading-snug text-white/85">
            <p>Nigeria&apos;s premier food Ordering platform bringing culture to your plate.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block text-sun hover:underline">
              {CONTACT_EMAIL}
            </a>
          </div>
          <LinkList items={[...company, ...partnership]} className="flex max-w-[440px] flex-wrap gap-x-5 gap-y-6" />
          <LinkList items={legal} className="flex justify-end gap-5 [&_a]:underline [&_a]:underline-offset-4" />
        </div>

        {/* Desktop: copyright + socials */}
        <div className="hidden grid-cols-2 border-b border-white/15 md:grid">
          <p className="py-8 text-sm text-white/85">© 2026 Behtafood. All right reserved.</p>
          <ul className="flex items-center justify-end gap-8 border-l border-white/15 py-8 text-lg font-semibold">
            {socials
              .filter((s) => !s.mobileOnly)
              .map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sun">
                    <span style={{ color: s.color }}>
                      <Star className="h-3.5 w-3.5" />
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        {/* Giant wordmark */}
        <div className="flex items-center gap-[2.5vw] pt-10 md:pt-14" aria-label="Behtafood" role="img">
          <LogoMark className="h-auto w-[22%] shrink-0" color="#ffb900" />
          <span aria-hidden="true" className="text-[13vw] font-bold leading-none tracking-[-0.035em] min-[1440px]:text-[188px]">
            Behtafood
          </span>
        </div>
        <div className="mt-6 border-t border-white/15 pt-4 text-center text-xs text-white/60 md:hidden">
          <a href={`mailto:${CONTACT_EMAIL}`} className="mb-2 block text-sm text-sun">
            {CONTACT_EMAIL}
          </a>
          © 2026 Behtafood. All right reserved.
        </div>
      </div>
    </footer>
  );
}
