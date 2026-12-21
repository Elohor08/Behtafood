import Image from "next/image";

const photos = [
  { src: "/images/gallery/laptop.png", alt: "Smiling woman ordering on her laptop", w: 395, h: 558 },
  { src: "/images/gallery/wrap.png", alt: "Woman biting into a chicken wrap", w: 387, h: 559 },
  { src: "/images/gallery/phone.png", alt: "Hands holding a phone showing the Behtafood app", w: 387, h: 559 },
  { src: "/images/gallery/family.png", alt: "Mother and two children enjoying food and juice", w: 387, h: 559 },
  { src: "/images/gallery/smile.png", alt: "Woman smiling at her phone", w: 387, h: 559 },
];

/** A row of photo cards that slides by on its own, over a wavy mint band. */
export function Gallery() {
  return (
    <section aria-label="Behtafood moments" className="relative overflow-hidden py-6 md:py-10">
      {/* wavy band behind the cards */}
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-[76%] w-full"
        aria-hidden="true"
      >
        <path
          d="M0 40 C 240 0, 420 120, 720 150 S 1200 90, 1440 210 V 400 H 0 Z"
          fill="#e9fff5"
        />
        <path
          d="M0 40 C 240 0, 420 120, 720 150 S 1200 90, 1440 210"
          fill="none"
          stroke="#171717"
          strokeWidth="4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="group relative">
        <div className="animate-marquee flex w-max gap-4 [--marquee-gap:1rem] [animation-duration:40s] group-hover:[animation-play-state:paused] md:gap-8 md:[--marquee-gap:2rem]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 md:gap-8">
              {photos.map((p) => (
                <li key={p.src} className="w-[44vw] max-w-[180px] shrink-0 md:w-[min(24vw,340px)] md:max-w-none">
                  <Image
                    src={p.src}
                    alt={copy === 1 ? "" : p.alt}
                    width={p.w}
                    height={p.h}
                    sizes="(min-width: 768px) 340px, 44vw"
                    className="h-auto w-full"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
