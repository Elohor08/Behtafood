"use client";

import Image from "next/image";
import { useState } from "react";
import { AppStoreMockup } from "./AppStoreMockup";

type Slide = {
  title: string;
  bg: string;
  fg: string;
  accent?: string; // colour of the active number, if different from fg
  img?: { src: string; alt: string; w: number; h: number };
};

const slides: Slide[] = [
  { title: "Download the Behtafood App", bg: "#f9ab00", fg: "#000000" },
  {
    title: "Pick a Restaurant",
    bg: "#2b6349",
    fg: "#ffffff",
    img: { src: "/images/steps/step-2-stall.png", alt: "Market stall with a red and white awning", w: 662, h: 487 },
  },
  {
    title: "Choose your meal",
    bg: "#ffd985",
    fg: "#171717",
    accent: "#de482a",
    img: { src: "/images/steps/step-3-bag.png", alt: "Behtafood bag full of jollof rice and chicken", w: 549, h: 432 },
  },
  {
    title: "Place your order",
    bg: "#2a75e1",
    fg: "#ffffff",
    img: { src: "/images/steps/step-4-order.png", alt: "Behtafood app screens: basket, restaurant page and menu", w: 1364, h: 900 },
  },
  {
    title: "Choose Delivery or Pickup",
    bg: "#de482a",
    fg: "#ffffff",
    img: { src: "/images/steps/step-5-delivery.png", alt: "Behtafood delivery box on the back of a motorbike", w: 530, h: 590 },
  },
  {
    title: "Chop Beta. Repeat.",
    bg: "#a187ff",
    fg: "#ffffff",
    img: { src: "/images/steps/step-6-burger.png", alt: "Gloved hand holding a cheeseburger", w: 849, h: 851 },
  },
];

export function StepsCarousel() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const go = (i: number) => setActive((i + slides.length) % slides.length);

  return (
    <section id="how-it-works" className="scroll-mt-24 px-4 pb-16 md:pb-24">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="How Behtafood works"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(active + 1);
          if (e.key === "ArrowLeft") go(active - 1);
        }}
        className="relative mx-auto max-w-[1342px] overflow-hidden rounded-[20px] transition-colors duration-500 md:rounded-[32px]"
        style={{ background: slide.bg, color: slide.fg }}
      >
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((s, i) => (
            <div
              key={s.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
              aria-hidden={i !== active}
              className="flex w-full shrink-0 flex-col items-center px-5 pt-10 md:px-16 md:pt-[90px]"
            >
              <h2 className="type-h1 max-w-[12ch] text-center md:max-w-none" style={{ color: s.fg, letterSpacing: "-0.05em" }}>
                {s.title}
              </h2>
              <div className="mt-6 flex aspect-[840/432] max-h-[432px] w-full items-end justify-center md:mt-[60px]">
                {s.img ? (
                  <Image
                    src={s.img.src}
                    alt={s.img.alt}
                    width={s.img.w}
                    height={s.img.h}
                    sizes="(min-width: 768px) 700px, 90vw"
                    className="h-full w-auto max-w-full object-contain object-bottom"
                  />
                ) : (
                  <AppStoreMockup />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* controls */}
        <div className="flex items-center justify-center px-5 pb-6 pt-4 md:justify-between md:px-12 md:pb-14 md:pt-0">
          <div className="flex gap-1.5 md:gap-3">
            {slides.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  aria-current={on}
                  className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] text-xs font-bold transition md:h-[68px] md:w-[68px] md:text-[26px]"
                  style={
                    on
                      ? {
                          background: slide.accent ?? slide.fg,
                          color: slide.accent ? "#fff" : slide.bg,
                          borderColor: slide.accent ?? slide.fg,
                          boxShadow: `0 0 0 3px ${slide.bg}, 0 0 0 4.5px ${slide.accent ?? slide.fg}`,
                        }
                      : { borderColor: slide.fg, color: slide.fg, opacity: 0.85 }
                  }
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              );
            })}
          </div>

          <div className="hidden gap-5 md:flex">
            {[
              { label: "Previous step", dir: -1, d: "M15 5l-7 7 7 7" },
              { label: "Next step", dir: 1, d: "M9 5l7 7-7 7" },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => go(active + b.dir)}
                aria-label={b.label}
                className="grid h-[68px] w-[68px] place-items-center rounded-full transition hover:scale-105"
                style={{ background: slide.fg, color: slide.bg }}
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path d={b.d} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* mobile arrows sit under the card */}
      <div className="mt-8 flex justify-center gap-4 md:hidden">
        {[
          { label: "Previous step", dir: -1, d: "M15 5l-7 7 7 7" },
          { label: "Next step", dir: 1, d: "M9 5l7 7-7 7" },
        ].map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={() => go(active + b.dir)}
            aria-label={b.label}
            className="grid h-[60px] w-[60px] place-items-center rounded-full bg-black text-white transition active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path d={b.d} />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}
