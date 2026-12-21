import Image from "next/image";
import { StoreIcon, storeHref, storeLabel, type Store } from "./StoreButtons";

type Card = {
  bg: string;
  headline: React.ReactNode;
  text: string;
  btnBg: string;
  btnFg: string;
  img: { src: string; alt: string };
};

const cards: Card[] = [
  {
    bg: "#f7d3cc",
    headline: (
      <>
        <span className="text-[#d72300]">Skip The Queue.</span>
        <br />
        <span className="text-black">Order Ahead.</span>
      </>
    ),
    text: "Place your order before you arrive. Your meal will be ready when you walk in.",
    btnBg: "#ba341b",
    btnFg: "#ffffff",
    img: { src: "/images/promo/order-ahead.png", alt: "Hands holding a tray of spaghetti and chicken with Order Now and Chop Beta stickers" },
  },
  {
    bg: "#002715",
    headline: (
      <>
        <span className="text-[#e9fff5]">A Better Way to</span>
        <br />
        <span className="text-sun">Skip the Queue</span>
      </>
    ),
    text: "Place your order before you arrive. Your meal will be ready when you walk in.",
    btnBg: "#e9fff5",
    btnFg: "#171717",
    img: { src: "/images/promo/use-pickup.png", alt: "Behtafood app home screen with the #UsePickup banner" },
  },
];

function PromoButton({ store, bg, fg }: { store: Store; bg: string; fg: string }) {
  return (
    <a
      href={storeHref(store)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={storeLabel(store)}
      className="grid h-14 w-14 place-items-center rounded-full transition hover:brightness-110 md:flex md:h-[52px] md:w-[247px] md:place-items-stretch md:items-center md:justify-center md:gap-2.5 md:rounded-md md:text-sm"
      style={{ background: bg, color: fg }}
    >
      <StoreIcon store={store} className="h-6 w-6 md:h-5 md:w-5" />
      <span className="hidden md:inline">{storeLabel(store)}</span>
    </a>
  );
}

/** Two "skip the queue" cards, sitting where the black footer begins. */
export function Promo() {
  return (
    <section aria-label="Order ahead with Behtafood" className="relative bg-cream px-4 pb-16 md:pb-24">
      {/* black wave rising behind the lower half of the cards */}
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-[45%] w-full"
        aria-hidden="true"
      >
        <path d="M0 120 C 300 40, 520 0, 760 50 S 1200 140, 1440 60 V400 H0 Z" fill="#000" />
      </svg>

      <div className="relative mx-auto grid max-w-[1227px] gap-5 md:grid-cols-2">
        {cards.map((c, i) => (
          <article
            key={i}
            className="flex flex-col overflow-hidden rounded-2xl border-2 border-black md:rounded-[22px]"
            style={{ background: c.bg }}
          >
            <div className="px-6 pt-10 text-center md:px-[60px] md:pt-[52px] md:text-left">
              <h2 className="text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[clamp(36px,4.2vw,62px)]">
                {c.headline}
              </h2>
              <p
                className="mx-auto mt-4 max-w-[34ch] text-[15px] leading-snug md:mx-0 md:mt-6 md:text-[clamp(16px,1.5vw,21px)]"
                style={{ color: i === 0 ? "#000" : "#e9fff5" }}
              >
                {c.text}
              </p>
              <div className="mt-6 flex justify-center gap-4 md:mt-9 md:flex-col md:justify-start md:gap-3">
                <PromoButton store="google" bg={c.btnBg} fg={c.btnFg} />
                <PromoButton store="apple" bg={c.btnBg} fg={c.btnFg} />
              </div>
            </div>
            {/* TODO: replace with 2x exports of these illustrations for sharper screens */}
            <Image
              src={c.img.src}
              alt={c.img.alt}
              width={600}
              height={465}
              sizes="(min-width: 768px) 600px, 100vw"
              className="mt-4 h-auto w-full md:mt-6"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
