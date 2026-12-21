"use client";

import Image from "next/image";
import { useState } from "react";
import { RESTAURANT_REGISTER_URL } from "@/lib/links";

const restaurants = [
  "MMFood",
  "Spicy Orbit",
  "Vicolas iTem 7 Eatery",
  "FTS Gold Food",
  "Yakoyo",
  "Ernest Kitchen",
  "Bole by mile",
  "Pizza Spot",
];

const tabs = [
  { id: "restaurants", label: "Restaurants" },
  { id: "fleet", label: "Fleet Owners" },
] as const;
type Tab = (typeof tabs)[number]["id"];

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 md:h-7 md:w-7" fill="currentColor" aria-hidden="true">
      <path d="M2 3h3.2l.7 2H21l-2.6 8.2a1.6 1.6 0 0 1-1.5 1.1H8.6l-.5 1.7h11.4v1.8H5.8l1.4-4.4L4.1 4.8H2Z" />
      <circle cx="9" cy="20.5" r="1.6" />
      <circle cx="17" cy="20.5" r="1.6" />
    </svg>
  );
}

export function GrowBusiness() {
  const [tab, setTab] = useState<Tab>("restaurants");
  const title = tab === "restaurants" ? "Restaurants" : "Fleet Owners";

  return (
    <section id="grow" aria-labelledby="grow-heading" className="scroll-mt-4 bg-[#e9fff5] px-4 pb-16 pt-12 md:pb-28 md:pt-20">
      <div className="mx-auto max-w-[560px] text-center">
        <h2 id="grow-heading" className="type-h3 mx-auto max-w-[16ch] md:text-[clamp(36px,3.6vw,52px)] md:leading-[1.1]">
          Grow Your Business with Behtafood?
        </h2>
        <p className="mx-auto mt-3 max-w-[30ch] text-sm leading-relaxed md:mt-5 md:max-w-[44ch] md:text-[15px]">
          Whether you&apos;re running a restaurant or managing a delivery fleet, we provide the tools you need to succeed.
        </p>

        {/* Tabs: stacked on mobile, a segmented control on desktop */}
        <div
          role="tablist"
          aria-label="Business type"
          className="mx-auto mt-6 flex flex-col gap-3 md:mt-10 md:inline-flex md:flex-row md:gap-1 md:rounded-lg md:bg-white md:p-1.5 md:shadow-[0_0_0_1px_rgba(1,68,37,0.15)]"
        >
          {tabs.map((t) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="grow-panel"
                onClick={() => setTab(t.id)}
                className={`h-12 rounded-md text-sm font-medium transition md:h-[52px] md:w-[210px] md:text-[15px] ${
                  on
                    ? "bg-forest text-white"
                    : "bg-white text-ink shadow-[0_0_0_1px_rgba(1,68,37,0.2)] hover:bg-[#f3fbf7] md:shadow-none"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + list panel */}
      <div
        id="grow-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="mx-auto mt-8 grid max-w-[1218px] overflow-hidden rounded-[22px] border-4 border-black bg-white md:mt-14 md:grid-cols-[61fr_39fr] md:rounded-[28px]"
      >
        <div className="relative border-b-4 border-black md:border-b-0 md:border-r-4">
          {/* The higher-resolution map is used on every screen size so it stays sharp on phones */}
          <Image
            src="/images/grow/map-desktop.png"
            alt="Map of Ekiti and Benin campus locations served by Behtafood"
            width={737}
            height={777}
            sizes="(min-width: 768px) 60vw, 100vw"
            quality={90}
            className="h-auto w-full md:h-full md:object-cover"
          />
          <p className="flex items-center gap-3 border-t-0 bg-white px-5 py-4 text-sm md:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-forest" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
            </svg>
            Click on any live location to order from restaurants near you
          </p>
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="flex items-center justify-between gap-4 border-b-4 border-black bg-[#acebff] px-5 py-6 md:bg-[#a3ffd4] md:px-7 md:py-7">
            <div>
              <h3 className="text-[28px] font-bold leading-tight tracking-tight md:text-[clamp(28px,2.6vw,38px)]">{title}</h3>
              <p className="mt-1 text-[11px] md:text-xs">No setup fees • Free trial • 24/7 support</p>
            </div>
            {/* Restaurants go to the partner portal sign-up. TODO: Fleet Owners destination */}
            <a
              href={tab === "restaurants" ? RESTAURANT_REGISTER_URL : "#"}
              className="shrink-0 rounded-md bg-sun px-5 py-3 text-sm font-medium text-ink transition hover:brightness-95 md:px-6"
            >
              Get started
            </a>
          </div>

          <div className="flex-1 bg-[#e9fff5] p-4 md:overflow-y-auto md:bg-[#fffbf4] md:p-3">
            {tab === "restaurants" ? (
              <ul className="space-y-3 md:space-y-2">
                {restaurants.map((name) => (
                  <li key={name}>
                    <a
                      href="#download"
                      aria-label={`Order from ${name}`}
                      className="flex h-12 items-center justify-between rounded-md border border-[#c8ecda] bg-[#e9fff5] px-4 text-sm font-medium transition hover:border-forest md:h-16 md:border-[#e6dfd2] md:bg-[#fffbf4] md:px-6 md:text-[15px] md:hover:border-[#d72300]"
                    >
                      {name}
                      <span className="text-forest md:text-[#d72300]">
                        <CartIcon />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              // TODO: fleet owner content from the design
              <p className="p-4 text-sm text-ink/70">Fleet owner details are coming soon.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
