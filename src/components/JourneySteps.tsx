import Image from "next/image";
import { StoreButton } from "./StoreButtons";

type Step = {
  n: string;
  text: string;
  bg: string;
  fg: string;
  frame: string;
  border?: string;
  img: string;
  alt: string;
};

const steps: Step[] = [
  {
    n: "01",
    text: "What are you craving? Find your favourite restaurant.",
    bg: "#014425",
    fg: "#ffffff",
    frame: "#ffc52b",
    img: "/images/journey/craving.png",
    alt: "Woman eating fried chicken from a plate",
  },
  {
    n: "02",
    text: "Ready to chop? Pick your meal & add to cart.",
    bg: "#ffeecd",
    fg: "#171717",
    frame: "#ffc52b",
    border: "rgba(23,23,23,0.08)",
    img: "/images/journey/chop.png",
    alt: "Man taking a big bite of pizza",
  },
  {
    n: "03",
    text: "Ready to order? Confirm & place your order.",
    bg: "#000000",
    fg: "#f9ab00",
    frame: "#ffc52b",
    img: "/images/journey/order.png",
    alt: "Man at a table picking up a slice of pizza",
  },
  {
    n: "04",
    text: "Food don land? Chop beta & enjoy!",
    bg: "#f9ab00",
    fg: "#171717",
    frame: "#171717",
    img: "/images/journey/enjoy.png",
    alt: "Woman biting into a burger",
  },
];

function Photo({ step, className = "", sizes }: { step: Step; className?: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg border-[3px] ${className}`} style={{ borderColor: step.frame }}>
      <Image src={step.img} alt={step.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

/** Desktop: full-screen bands that stack. Each one pins to the top and the
    next slides up over it as you scroll. Mobile: cards you swipe sideways. */
export function JourneySteps() {
  return (
    <section id="download" aria-labelledby="whats-on-heading" className="scroll-mt-4">
      {/* Intro: a saffron card on mobile, plain on desktop */}
      <div className="mx-4 mb-4 rounded-2xl bg-saffron px-5 py-8 text-center md:mx-0 md:mb-0 md:rounded-none md:bg-transparent md:px-6 md:pb-36 md:pt-44">
        <h2 id="whats-on-heading" className="type-h2 md:type-h1">
          What&apos;s on Behtafood?
        </h2>
        <p className="type-body-lg mt-3 md:mt-5 md:text-[30px]">You need it? We bring it!</p>
        <div className="mx-auto mt-6 flex max-w-xs flex-col gap-3 md:mt-12 md:max-w-none md:flex-row md:justify-center">
          <StoreButton store="google" />
          <StoreButton store="apple" />
        </div>
      </div>

      {/* Desktop: stacking full-screen bands */}
      <ol className="hidden md:block">
        {steps.map((s, i) => {
          const photoLeft = i % 2 === 0;
          return (
            <li
              key={s.n}
              className="sticky top-0 flex h-screen min-h-[560px] items-center"
              style={{
                background: s.bg,
                color: s.fg,
                // later bands cast a soft shadow up onto the band they slide over
                boxShadow: i === 0 ? undefined : "0 -24px 48px rgba(0,0,0,0.12)",
              }}
            >
              <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 items-center gap-[6vw] px-[9vw]">
                <Photo
                  step={s}
                  sizes="40vw"
                  className={`aspect-[4/5] h-[min(70vh,640px)] w-auto ${photoLeft ? "order-1 justify-self-start" : "order-2 justify-self-end"}`}
                />
                <div className={photoLeft ? "order-2" : "order-1"}>
                  <p className="text-[clamp(28px,3.4vw,52px)] font-medium leading-tight">{s.n}</p>
                  <h3 className="mt-[1vw] max-w-[13ch] text-[clamp(28px,3.4vw,52px)] font-medium leading-[1.25] tracking-[-0.01em]">
                    {s.text}
                  </h3>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Mobile: cards you swipe sideways */}
      <div className="pb-2 md:hidden">
        <ol className="mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {steps.map((s) => (
            <li
              key={s.n}
              className="flex w-[82%] shrink-0 snap-start flex-col rounded-2xl p-5"
              style={{ background: s.bg, color: s.fg, boxShadow: s.border ? `inset 0 0 0 1px ${s.border}` : undefined }}
            >
              <p className="text-[32px] leading-none tracking-tight">{s.n}</p>
              <h3 className="mt-3 max-w-[16ch] text-lg font-semibold leading-snug">{s.text}</h3>
              <Photo step={s} sizes="80vw" className="mt-6 aspect-[4/5] w-full" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
