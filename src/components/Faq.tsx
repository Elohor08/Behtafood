"use client";

import { useState } from "react";
import { Star } from "./Star";

// Only the first answer comes from the design. The others are drafts written from
// what the rest of the site says. TODO: confirm every answer with the Behtafood team.
const faqs = [
  {
    q: "What is Behtafood?",
    a: "Behtafood is a FoodTech company that makes it easier for people to discover, order, and enjoy food from their favourite restaurants. Our platform connects customers with restaurants, giving them a convenient way to browse menus, place orders, choose between delivery or pickup, and track their orders in real time.",
  },
  {
    q: "How do I place an order?",
    a: "Download the Behtafood app, pick a restaurant near you, add your meal to the cart, then confirm and place your order. You can choose delivery to your door or pickup at the restaurant.",
  },
  {
    q: "Can I pick up my order myself?",
    a: "Yes. Choose pickup when you place your order and it will be ready when you arrive, with zero delivery fee. No standing around waiting for your food to be prepared.",
  },
  {
    q: "Can I track my order?",
    a: "Yes. You get live updates in the app from the moment your order is confirmed, through to the rider leaving the kitchen and your food arriving at your door.",
  },
  {
    q: "What if I have an issue with my order?",
    a: "Our support team is available 24/7 for customers and vendors. Reach out from the app and we'll help sort it out.",
  },
  {
    q: "What are Tokens?",
    a: "Tokens are rewards you earn when you order on Behtafood. They are added to your wallet after your orders, giving you another reason to keep enjoying your favourite meals.",
  },
  {
    q: "Where is Behtafood available?",
    a: "Behtafood currently serves campuses and communities around Ekiti, including Ado-Ekiti, Ido-Ekiti, Oye-Ekiti, Ikere-Ekiti, Iworoko, EKSU, FUOYE, BOUESTI and Ado-Poly, as well as Benin and UNIBEN.",
  },
  {
    q: "How can I become a restaurant partner?",
    a: "Select Restaurants in the “Grow Your Business” section and tap Get started. There are no setup fees, you get a free trial, and our team supports you 24/7.",
  },
  {
    q: "How can I become a Behtafood rider?",
    a: "Select Fleet Owners in the “Grow Your Business” section and tap Get started, and our team will walk you through the next steps.",
  },
];

export function Faq() {
  const [active, setActive] = useState(0);
  const item = faqs[active];

  const questionButton = (f: (typeof faqs)[number], i: number, mobile: boolean) => {
    const on = i === active;
    return (
      <button
        key={f.q}
        type="button"
        onClick={() => setActive(i)}
        aria-pressed={on}
        aria-controls={mobile ? "faq-answer-mobile" : "faq-answer"}
        className={`flex items-center justify-between gap-3 rounded-md border text-left font-medium transition ${
          mobile ? "h-11 shrink-0 snap-start px-4 text-sm" : "h-16 w-full px-6 text-[15px]"
        } ${
          on
            ? "border-forest bg-forest text-white"
            : `border-[#e2ddd3] ${mobile ? "bg-white" : "bg-[#fffbf4]"} text-ink hover:border-forest`
        }`}
      >
        <span className="whitespace-nowrap md:whitespace-normal">{f.q}</span>
        {on && <Star className="h-5 w-5 shrink-0 text-sun" />}
      </button>
    );
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-4 relative bg-cream px-4 pb-16 pt-10 md:pb-24 md:pt-16">
      {/* mint flowing in from the section above, ending in a wave */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-[90px] w-full md:h-[160px]"
        aria-hidden="true"
      >
        <path d="M0 0 H1440 V40 C 1180 150, 960 20, 720 70 S 260 150, 0 90 Z" fill="#e9fff5" />
      </svg>

      {/* Mobile: one saffron card with the answer and a sideways row of questions */}
      <div className="relative rounded-2xl border-[3px] border-black bg-[#ffc034] p-5 md:hidden">
        <h2 className="type-h2">FAQs.</h2>
        <div id="faq-answer-mobile" aria-live="polite" className="mt-4 min-h-[220px] text-[15px] font-medium leading-relaxed">
          <p>{item.q}</p>
          <p>{item.a}</p>
        </div>
        <div className="-mx-5 mt-5 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none]">
          {faqs.map((f, i) => questionButton(f, i, true))}
        </div>
      </div>

      {/* Desktop: questions on the left, answer card on the right */}
      <div className="relative mx-auto hidden max-w-[1218px] grid-cols-2 gap-[72px] rounded-[28px] border-[3px] border-black bg-[#fffbf4] px-14 pb-16 pt-20 md:grid">
        <div>
          <h2 id="faq-heading" className="text-[clamp(36px,3.4vw,50px)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f0f1a]">
            Frequently Asked
            <br />
            Questions
          </h2>
          <div className="mt-10 space-y-2">{faqs.map((f, i) => questionButton(f, i, false))}</div>
        </div>
        <div className="flex flex-col">
          <p aria-hidden="true" className="text-[clamp(40px,4vw,60px)] font-bold leading-none tracking-[-0.03em] text-[#0f0f1a]">
            Answer.
          </p>
          <div
            id="faq-answer"
            aria-live="polite"
            className="mt-[100px] flex-1 rounded-xl bg-[#ffc034] px-11 pb-12 pt-11"
          >
            <Star className="h-12 w-12 text-forest" />
            <div className="mt-10 text-[clamp(18px,1.6vw,23px)] font-medium leading-[1.65] text-black">
              <p>{item.q}</p>
              <p>{item.a}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
