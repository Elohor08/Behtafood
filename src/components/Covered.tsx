import Image from "next/image";
import { LogoMark } from "./Logo";
import { StoreButtonRound } from "./StoreButtons";

const features = [
  { text: "Live update on Orders" },
  { text: "24/7 support for Customers & Vendors" },
  { text: "Quality food choices", mark: true },
  { text: "Skip the Queue. Order Ahead." },
  { text: "Pickup or doorstep delivery" },
];

function Pill({ text, mark }: { text: string; mark?: boolean }) {
  return (
    <li className="flex h-11 shrink-0 items-center gap-2.5 rounded-md border border-[#fff3d6] bg-[#fee4a5] pl-8 pr-5 text-sm font-medium whitespace-nowrap md:h-[52px] md:pl-11 md:pr-7 md:text-base">
      {mark && <LogoMark className="-ml-6 h-2.5 w-5 md:-ml-7 md:h-3 md:w-6" color="#d72300" />}
      {text}
    </li>
  );
}

/** "Behtafood has you covered." with store buttons and a scrolling row of features. */
export function Covered() {
  return (
    <section aria-labelledby="covered-heading" className="pb-6 pt-14 md:pb-10 md:pt-24">
      <div className="flex justify-center gap-5 md:gap-6">
        <StoreButtonRound store="google" />
        <StoreButtonRound store="apple" />
      </div>

      <div className="mx-auto mt-12 grid max-w-[1440px] gap-6 px-5 md:mt-36 md:grid-cols-2 md:items-center md:gap-16 md:px-[8vw]">
        <div className="flex items-center justify-between gap-4">
          <h2 id="covered-heading" className="type-h2 max-w-[11ch] md:text-[clamp(44px,4.2vw,64px)]">
            Behtafood has you covered.
          </h2>
          {/* TODO: replace with the clear plate image from Figma */}
          <Image
            src="/images/plate.png"
            alt=""
            width={288}
            height={288}
            className="h-auto w-[96px] shrink-0 md:hidden"
          />
        </div>
        <p className="max-w-[520px] text-[15px] leading-relaxed md:justify-self-end md:text-lg">
          Say goodbye to food wahala. Order from your favourite restaurants, choose delivery or pickup, and get your meal
          without the usual palava. Plus, earn tokens with your orders.
        </p>
      </div>

      {/* Features: an endless scrolling row. Two copies make the loop seamless. */}
      <div className="group mt-12 overflow-hidden md:mt-28" aria-label="Features">
        <div className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused] md:gap-12">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 md:gap-12">
              {features.map((f) => (
                <Pill key={f.text} {...f} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
