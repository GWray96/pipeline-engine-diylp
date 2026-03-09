"use client";

import { useState } from "react";

const faqs = [
  {
    q: "I've tried DIY before and it didn't stick.",
    a: "The reason DIY doesn't work isn't motivation — it's sequence. Most people start with LinkedIn posts and call it a strategy. The Blueprint gives you a defined order: module one before module two, every time. The sequence is the system. Without it, you're just creating tasks, not building something that compounds.",
  },
  {
    q: "I don't have five hours a week.",
    a: "You're currently spending more than five hours a week worrying about where the next client is coming from. This replaces that. The five hours are structured — each session has a specific task and a clear end point. It's not five hours of staring at a blank LinkedIn post wondering what to write.",
  },
  {
    q: "Why not just hire you to do it for me?",
    a: "Because you're not there yet — either in trust, budget, or readiness. The Blueprint is the bridge. A lot of Accelerator members upgrade to the done-for-you service within three to six months, once they've seen the system work and are ready to hand over the execution layer. This is the right starting point for where you are now.",
  },
  {
    q: "Will this work for my specific niche?",
    a: "The Blueprint is built specifically for tech, engineering, cyber security, IT, and finance recruitment agencies. Module 1 starts by nailing your ICP — so everything built after it is calibrated to your specific niche, not a generic B2B framework. If you're outside these sectors, it's probably not the right fit and I'd rather tell you that upfront.",
  },
  {
    q: "£497 seems steep for a DIY programme.",
    a: "At your average placement fee, one new retained client pays for this programme around 15 to 20 times over. You've already spent more than this on a marketing agency that reported on impressions. The Blueprint is £497 with a performance guarantee. If the maths doesn't work for you, that's worth sitting with.",
  },
  {
    q: "What if I get stuck halfway through?",
    a: "That's exactly what the Accelerator tier is for. Bi-weekly group calls, private Slack, and a monthly content review mean you're never stuck for longer than two weeks before you get a direct answer. If getting stuck is a genuine concern — and for most people it is — the Accelerator is the right choice, not the cheaper one.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mt-10 border border-border">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className={`border-b border-border bg-bg-dark last:border-b-0 ${
            openIndex === i ? "open" : ""
          }`}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full bg-transparent border-none cursor-pointer flex items-center justify-between p-5 text-left transition-colors hover:bg-bg-card"
          >
            <span className="font-display font-extrabold text-base uppercase tracking-[0.04em] text-white">
              {faq.q}
            </span>
            <span
              className={`shrink-0 w-7 h-7 border border-border flex items-center justify-center text-amber text-sm transition-all ${
                openIndex === i
                  ? "rotate-180 bg-amber-dim"
                  : ""
              }`}
            >
              ▾
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === i ? "max-h-[400px] pb-5" : "max-h-0"
            } px-[22px]`}
          >
            <p className="text-sm leading-relaxed text-white-60">
              {faq.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
