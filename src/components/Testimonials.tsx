type Testimonial = { quote: string; name: string; role: string };

const testimonials: Testimonial[] = [
  {
    quote:
      "I was really hungry after a long day and didn’t feel like leaving my room to look for food. I opened Behtafood, found a restaurant I already liked, placed my order, and continued what I was doing. Having good food come to me without the usual stress made my evening so much easier.",
    name: "Kofi Mensah",
    role: "Product Designer · OyeEkiti",
  },
  {
    quote:
      "When you have classes back-to-back, finding time to get food can be stressful. Behtafood makes it easy to browse meals, order ahead, and choose whether I want to pick it up or have it delivered. It saves me time without making food complicated.",
    name: "Ayobami Ogunlade",
    role: "Medical Doctor · IdoEkiti",
  },
  {
    quote:
      "I used to walk into restaurants and wait for my food to be prepared. Now I can order before I leave, get there when it’s ready, pick it up, and go. It’s such a simple feature, but it makes a huge difference.",
    name: "Daniel Adebayo",
    role: "Banker · AdoEkiti",
  },
  {
    quote:
      "I usually walk to restaurants to get my food, so discovering the pickup option on Behtafood was a game changer. I can place my order before leaving my room, walk to the restaurant when it’s ready, pick it up, and leave. No standing around waiting for my food to be prepared.",
    name: "Kofi Mensah",
    role: "Product Designer · Accra",
  },
  {
    quote:
      "I honestly didn’t expect to get rewarded just for ordering food. Seeing tokens added to my wallet after my orders makes every purchase feel a little more worthwhile. It’s a small feature, but it gives me another reason to keep using Behtafood.",
    name: "Favour Okafor",
    role: "Student · Uniben",
  },
  {
    quote:
      "I used to stick to the same few restaurants because I didn’t know what else was around me. Behtafood helped me discover new places, explore different meals, and actually enjoy having more options.",
    name: "David Adeyemi",
    role: "Software Engr. · Ado",
  },
];

const rows = [testimonials.slice(0, 3), testimonials.slice(3)];
// Cards sit at slightly different heights, as in the design
const offsets = ["mt-6", "mt-0", "mt-3"];

function Card({ t, offset, hidden }: { t: Testimonial; offset: string; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className={`flex w-[300px] shrink-0 flex-col rounded-2xl border border-[#ede9e0] bg-[#fefaf0] p-6 md:w-[494px] md:p-8 ${offset}`}
    >
      <blockquote className="font-serif text-base italic leading-[1.7] text-[#63625f] md:text-[18px]">
        {t.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 md:mt-7">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-sm font-semibold text-white md:h-10 md:w-10"
          aria-hidden="true"
        >
          {t.name[0]}
        </span>
        <span>
          <span className="block text-sm font-medium text-ink">{t.name}</span>
          <span className="block text-xs text-[#b1aea8]">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Two rows of testimonial cards sliding in opposite directions. */
export function Testimonials() {
  return (
    <section aria-labelledby="talk-heading" className="overflow-hidden bg-[#e9fff5] pb-20 pt-4 md:pb-28 md:pt-10">
      <div className="mx-auto grid max-w-[1440px] gap-4 px-5 md:grid-cols-2 md:items-start md:gap-16 md:px-[7vw]">
        <h2 id="talk-heading" className="type-h2 max-w-[12ch] md:text-[clamp(40px,4vw,60px)] md:leading-[1.05]">
          Wetin Our People Dey Talk?
        </h2>
        <p className="max-w-[500px] text-sm leading-relaxed md:justify-self-end md:pt-2 md:text-[15px]">
          Our people don chop, and they get gist. See wetin dem dey talk about Behtafood. From the first order to the last
          bite, hear how we’re making food ordering easier, faster, and more enjoyable.
        </p>
      </div>

      <div className="mt-10 space-y-6 md:mt-16 md:space-y-8">
        {rows.map((row, r) => (
          <div key={r} className="group">
            <div
              className={`animate-marquee flex w-max items-start gap-4 [--marquee-gap:1rem] [animation-duration:60s] group-hover:[animation-play-state:paused] md:gap-6 md:[--marquee-gap:1.5rem] ${
                r === 1 ? "[animation-direction:reverse]" : ""
              }`}
            >
              {/* Each row repeats its cards so it fills wide screens, then doubles for a seamless loop */}
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1} className="flex items-start gap-4 md:gap-6">
                  {[...row, ...row].map((t, i) => (
                    <Card key={i} t={t} offset={offsets[(i + r) % offsets.length]} hidden={i >= row.length} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
