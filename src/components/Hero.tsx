import Image from "next/image";
import { AppIcon } from "./Logo";
import { RotatingHeadline } from "./RotatingHeadline";

/* The hero "stage" is laid out on the 1440px-wide Figma frame. `d(px)` converts
   a Figma pixel value into container-width units so the whole composition
   scales together on any screen. */
const d = (px: number) => `${(px / 14.4).toFixed(4)}cqw`;

type Card = {
  img: string;
  alt: string;
  color: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number; // rotateY in degrees: positive = tilted away on the right
};

const cards: Card[] = [
  { img: "/images/hero/food-snacks.png", alt: "Small chops platter", color: "#4df2ff", x: -170, y: 170, w: 330, h: 560, rotate: 48 },
  { img: "/images/hero/food-wings.png", alt: "Glazed chicken wings", color: "#016103", x: 222, y: 72, w: 320, h: 480, rotate: 26 },
  { img: "/images/hero/food-burger.png", alt: "Cheeseburger", color: "#d72300", x: 958, y: 76, w: 320, h: 480, rotate: -26 },
  { img: "/images/hero/food-rice.png", alt: "Jollof rice with chicken and plantain", color: "#a187ff", x: 1300, y: 165, w: 330, h: 540, rotate: -48 },
];

const toasts = [
  { title: "Order Confirmed!", emoji: "🎉", body: "Your food is officially on the way to your belly.", x: 172, y: 654, mx: 8, my: 74 },
  { title: "Rider Is Coming", emoji: "🛵", body: "Your food has left the kitchen. Stay ready!", x: 815, y: 541, mx: 55, my: 24 },
  { title: "Omo, E Don Reach!", emoji: "😂", body: "Your food is at your door. No forming, go collect am!", x: 855, y: 755, mx: 57, my: 86 },
];

/* Mobile toasts are sized from the 390px mobile frame, where a toast is about 42% of the screen wide. */
const m = (px: number) => `${((px * 42) / 450).toFixed(4)}cqw`;

function Toast({ t, u, style }: { t: (typeof toasts)[number]; u: (px: number) => string; style: React.CSSProperties }) {
  return (
    <div
      className="absolute flex items-center bg-toast shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
      style={{ ...style, width: u(450), padding: u(20), gap: u(20), borderRadius: u(6) }}
    >
      <AppIcon tile="bg-sun" className="shrink-0 rounded-[10%]" mark="#014425" style={{ width: u(92), height: u(92) }} />
      <div className="min-w-0" style={{ fontSize: u(18), lineHeight: 1.4 }}>
        <p className="flex items-baseline font-bold" style={{ gap: u(12) }}>
          <span>
            {t.title}
            <span aria-hidden="true"> {t.emoji}</span>
          </span>
          <span className="font-normal text-ink/60" style={{ fontSize: u(13) }}>
            Now
          </span>
        </p>
        <p style={{ marginTop: u(4) }}>{t.body}</p>
      </div>
    </div>
  );
}

function Cloud({ x, y, w, flip = false }: { x: number; y: number; w: number; flip?: boolean }) {
  // Each cloud drifts by a different distance and speed (seeded by its position)
  const seed = Math.abs(x * 7 + y * 13 + w);
  const drift = 40 + (seed % 5) * 20; // 40–120px
  const duration = 14 + (seed % 7) * 3; // 14–32s
  const delay = -(seed % 11) * 2; // start part-way through
  return (
    <svg
      viewBox="0 0 200 110"
      className="animate-cloud pointer-events-none absolute"
      style={
        {
          left: `${(x / 14.4).toFixed(3)}%`,
          top: y,
          width: `clamp(${w * 0.45}px, ${(w / 14.4).toFixed(3)}vw, ${w * 1.2}px)`,
          "--drift": `${flip ? -drift : drift}px`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf9f0" />
          <stop offset="1" stopColor="#f1e3c4" />
        </linearGradient>
      </defs>
      <g fill="url(#cloud)" transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
        <circle cx="62" cy="62" r="34" />
        <circle cx="100" cy="46" r="40" />
        <circle cx="142" cy="60" r="32" />
        <circle cx="34" cy="80" r="24" />
        <circle cx="170" cy="80" r="24" />
        <rect x="34" y="70" width="136" height="34" rx="17" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative">
      {/* clouds */}
      <div className="absolute inset-x-0 top-0 h-[560px] overflow-hidden">
        <Cloud x={-60} y={-10} w={260} />
        <Cloud x={210} y={-30} w={200} flip />
        <Cloud x={500} y={-20} w={150} />
        <Cloud x={860} y={-40} w={280} />
        <Cloud x={1110} y={-10} w={230} flip />
        <Cloud x={1290} y={-20} w={240} />
        <Cloud x={130} y={230} w={90} />
        <Cloud x={-80} y={310} w={290} flip />
        <Cloud x={340} y={380} w={100} />
        <Cloud x={930} y={190} w={150} />
        <Cloud x={1180} y={300} w={290} />
      </div>

      {/* headline + call to action */}
      <div className="relative z-10 mx-auto max-w-[1000px] px-5 pt-14 text-center md:pt-[108px]">
        <RotatingHeadline />
        <p className="type-body-lg mx-auto mt-5 max-w-[760px] md:mt-8">
          Order from your favourite restaurants around campus and get your food delivered straight to you or order
          ahead and pick it up when you arrive.
        </p>
        <div className="mt-8 flex justify-center gap-2 md:mt-14">
          <a
            href="#how-it-works"
            className="flex h-12 flex-1 items-center justify-center bg-forest text-sm text-white transition hover:bg-[#02603a] sm:max-w-[346px] md:h-[60px] md:text-base"
          >
            Order Now
          </a>
          <a
            href="#how-it-works"
            aria-label="How it works"
            className="grid h-12 w-12 place-items-center bg-forest text-white transition hover:bg-[#02603a] md:h-[60px] md:w-[60px]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 2c.6 4.8 2.6 7.4 7.5 8.2v1.6c-4.9.8-6.9 3.4-7.5 8.2h-1.6c-.6-4.8-2.6-7.4-7.5-8.2v-1.6c4.9-.8 6.9-3.4 7.5-8.2Z" transform="translate(.8 1) scale(.92)" />
            </svg>
          </a>
        </div>
      </div>

      {/* mobile stage: the woman on cream with the notifications over her */}
      <div className="@container relative mx-auto mt-4 max-w-[480px] md:hidden">
        <Image
          src="/images/hero/woman-mobile.png"
          alt="Smiling woman ordering food on her phone"
          width={618}
          height={674}
          priority
          sizes="(max-width: 480px) 100vw, 480px"
          className="block h-auto w-full"
        />
        {toasts.map((t) => (
          <Toast key={t.title} t={t} u={m} style={{ left: `${t.mx}%`, top: `${t.my}%` }} />
        ))}
      </div>

      {/* desktop stage: food cards, woman, notifications */}
      <div className="relative mt-8 hidden overflow-hidden md:block">
        <div className="@container relative w-full">
          <div className="relative mx-auto aspect-[1440/1025] w-full max-w-[1440px]">
            {cards.map((c) => (
              <div
                key={c.img}
                className="absolute"
                style={{
                  left: d(c.x),
                  top: d(c.y),
                  width: d(c.w),
                  height: d(c.h),
                  transform: `perspective(${d(1100)}) rotateY(${c.rotate}deg)`,
                }}
              >
                <div
                  className="absolute inset-0 rounded-[2%] bg-ink"
                  style={{ transform: `translate(${d(c.rotate > 0 ? -16 : 16)}, ${d(-14)})` }}
                />
                <div className="absolute inset-0 overflow-hidden rounded-[2%]" style={{ background: c.color }}>
                  <Image src={c.img} alt={c.alt} fill sizes="25vw" className="object-cover" />
                </div>
              </div>
            ))}

            {/* centre card (sits behind the woman) */}
            <div className="absolute" style={{ left: d(583), top: d(45), width: d(335), height: d(420) }}>
              <div className="absolute inset-0 rounded-[3%] bg-ink" style={{ transform: `translate(${d(12)}, ${d(-10)})` }} />
              <div className="absolute inset-0 rounded-[3%] bg-saffron" />
            </div>

            <Image
              src="/images/hero/woman.png"
              alt="Smiling woman ordering food on her phone"
              width={590}
              height={995}
              priority
              className="absolute h-auto"
              style={{ left: d(440), top: d(28), width: d(590) }}
            />

            {toasts.map((t) => (
              <Toast key={t.title} t={t} u={d} style={{ left: d(t.x), top: d(t.y) }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
