import Link from "next/link";
import { Nav } from "@/components/Nav";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <div className="relative z-10">
      <Nav />

      {/* HERO */}
      <section className="pt-[120px] pb-20 text-center">
        <div className="max-w-[680px] mx-auto px-8 relative z-10">
          <div className="inline-flex items-center gap-2.5 border border-amber-border bg-amber-dim px-3.5 py-1.5 font-display font-semibold text-[11px] tracking-[0.18em] uppercase text-amber mb-9">
            <span className="text-[7px]">▶</span>
            90-Day DIY Programme · UK · US · Australia
          </div>
          <h1 className="font-display font-black text-[clamp(52px,8vw,88px)] leading-[0.92] uppercase tracking-tight text-white mb-8">
            Build Your Own
            <br />
            <span className="block italic text-amber">Pipeline System.</span>
          </h1>
          <p className="text-[17px] text-white-60 max-w-[540px] mx-auto mb-8 leading-relaxed">
            The exact system, templates, and step-by-step modules to build consistent lead generation yourself —{" "}
            <strong className="text-white font-semibold">in under 5 hours a week, without hiring an agency.</strong>
          </p>
          <p className="text-[13px] text-white-35 mb-10">
            <strong className="text-amber font-bold">No fluff. No vanity metrics.</strong>{" "}
            <span className="text-white-60">Just a working system — and a guarantee it delivers.</span>
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            <Link
              href="#pricing"
              className="inline-flex items-center gap-2 bg-amber text-[#111] font-display font-extrabold text-[13px] tracking-[0.12em] uppercase py-4 px-8 no-underline transition-all hover:bg-[#d49200] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(240,165,0,0.3)]"
            >
              Get The Blueprint →
            </Link>
            <Link
              href="https://pipeline-engine-lanndingpage.vercel.app/"
              className="inline-flex items-center gap-2 bg-transparent text-white-60 font-display font-bold text-[13px] tracking-widest uppercase py-3.5 px-7 border border-border no-underline transition-colors hover:border-white-35 hover:text-white"
            >
              Explore Done-For-You Service
            </Link>
          </div>
          <div className="flex items-center justify-center gap-7 flex-wrap font-display text-xs tracking-[0.12em] uppercase">
            <span className="text-white-35">Serving:</span>
            <span className="text-white-60">🇬🇧 United Kingdom</span>
            <span className="text-white-60">🇺🇸 United States</span>
            <span className="text-white-60">🇦🇺 Australia</span>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-20">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            The Founder Trap
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            You Built Something Real.
            <br />
            Now It Can&apos;t Run <span className="text-amber">Without You.</span>
          </h2>
          <p className="max-w-[620px] text-[17px] text-white-60 mb-4">
            Most recruitment agencies are brilliant at placing people. Terrible at winning new clients. You got here on hustle, relationships, and sheer bloody-mindedness. That&apos;s real. That counts. And it&apos;s also the exact thing that&apos;s capping your growth.
          </p>
          <blockquote className="border-l-[3px] border-amber pl-7 pr-7 py-5 bg-bg-card my-8 max-w-[660px]">
            <p className="font-display font-bold text-xl uppercase leading-snug text-white">
              &quot;If you left your agency tomorrow, would qualified leads still come in? If not — you don&apos;t have a business. You have a job.&quot;
            </p>
          </blockquote>
          <p className="max-w-[620px] text-white-60 mb-4">
            Here&apos;s what that looks like from the inside. Monday morning: two consultants with empty desks. Nobody says it out loud, but everyone in that room knows. You&apos;ve got placements running, clients to call, a team to manage — and somewhere at the bottom of the pile, a BD task that keeps getting pushed.
          </p>
          <p className="max-w-[620px] text-white-60 mb-10">
            By the time you&apos;re at your desk thinking about marketing, there&apos;s nothing left in the tank. So it doesn&apos;t happen. And then it&apos;s Q3 and the bank balance looks nothing like Q2.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-px bg-border border border-border my-10">
            {[
              { num: "01", title: "The Feast-or-Famine Cycle", text: <>It&apos;s not about effort. You&apos;re one of the hardest-working people in any room. The cycle is <span className="text-amber">structural</span> — BD only happens when the desk goes quiet, which is exactly when you&apos;re already behind.</> },
              { num: "02", title: "The Ceiling Is You", text: <>Every client relationship lives in your phone. You want to hire another consultant, but can you guarantee their desk will be full? If not — <span className="text-amber">the pipeline problem stops growth in its tracks.</span></> },
              { num: "03", title: "The Cost of Staying Stuck", text: <>While you&apos;re running everything yourself, your competitors are building systems. Give it three years and the gap isn&apos;t effort — it&apos;s infrastructure. <span className="text-amber">The window to build yours is now.</span></> },
            ].map((card) => (
              <div key={card.num} className="bg-bg-card p-6 relative overflow-hidden">
                <div className="font-display font-black text-[80px] leading-none text-white-06 absolute top-2 right-3 pointer-events-none">
                  {card.num}
                </div>
                <h3 className="text-amber text-sm font-display font-extrabold uppercase tracking-[0.03em] mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-white-60">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO */}
      <section className="py-20 bg-bg-mid relative before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-amber-border before:to-transparent after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-amber-border after:to-transparent">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Who This Is For
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            Three Types of <span className="text-amber italic">Marcus.</span>
          </h2>
          <p className="max-w-[600px] text-[17px] text-white-60 mb-4">
            The Blueprint isn&apos;t for everyone. It&apos;s for one of three specific versions of the recruitment agency owner who already knows the pipeline problem is real — and wants to fix it themselves.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-px bg-border border border-border mt-10">
            {[
              { num: "01", tag: "The Sceptic", title: "Burned Before. Not Ready Yet.", text: "You've handed over £2k/month to an agency that disappeared after month three. You want to see the system work before you hand anything over again. This is your low-risk entry point." },
              { num: "02", tag: "The Builder", title: "Earlier Stage. Want to Own It.", text: "Revenue is £100k–£250k. You want to build the fundamentals yourself so you understand every component — and can hand it over when the time is right." },
              { num: "03", tag: "The Curious DFY Lead", title: "Considering DFY. Wants a Bridge.", text: "You're interested in the done-for-you service but want a lower-risk entry point first. Build it, see it work, then hand it over. Accelerator members skip the DFY waitlist." },
            ].map((card) => (
              <div key={card.num} className="bg-bg-dark p-6 relative overflow-hidden">
                <div className="font-display font-black text-[72px] leading-none text-white-06 absolute -bottom-2 right-3 pointer-events-none">
                  {card.num}
                </div>
                <div className="inline-block bg-amber-dim border border-amber-border text-amber font-display font-bold text-[10px] tracking-[0.15em] uppercase py-0.5 px-2 mb-3">
                  {card.tag}
                </div>
                <h3 className="font-display font-extrabold text-[17px] uppercase tracking-[0.03em] text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-white-60">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAILURES */}
      <section className="py-20">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Past Failures
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            You&apos;ve Already Tried.
            <br />
            Here&apos;s Why It <span className="text-amber">Didn&apos;t Work.</span>
          </h2>
          <p className="max-w-[620px] text-[17px] text-white-60 mb-4">
            You&apos;re not reading this because you haven&apos;t tried to fix it. You&apos;ve spent money. You&apos;ve given it time. None of it stuck. That&apos;s not on you — it&apos;s structural.
          </p>
          <div className="border border-border my-10 overflow-hidden">
            {[
              { label: "Agencies", text: <>Sold deliverables. Reported on impressions. Two months in you were getting weekly updates on reach and follower counts while your desks stayed empty. They were <span className="text-amber">optimising for their case study</span>, not your pipeline.</> },
              { label: "Freelancers", text: <>Fragmented. A copywriter here, an SEO person there, someone handling LinkedIn. Nothing talked to each other. No one owned the whole picture. You got parts of a system and <span className="text-amber">none of the results.</span></> },
              { label: "DIY", text: <>Worked for about two weeks. Then a placement went sideways, or a big client needed attention, and the marketing task was the first thing dropped. <span className="text-amber">No accountability.</span> Too easy to deprioritise.</> },
              { label: "AI Outreach", text: <>Volume without relevance. You got replies — some of them even polite. But decision-makers in tech and engineering hiring know a mass sequence when they see one. <span className="text-amber">Quality was low. Trust was lower.</span></> },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[130px_1fr] border-b border-border last:border-b-0 transition-colors hover:[&>div]:bg-bg-card2"
              >
                <div className="font-display font-extrabold text-[13px] tracking-widest uppercase text-amber whitespace-nowrap py-4 px-5 bg-bg-card flex items-center">
                  {row.label}
                </div>
                <div className="py-4 px-5 text-sm text-white-60 bg-bg-card">
                  {row.text}
                </div>
              </div>
            ))}
          </div>
          <div className="border border-border bg-bg-card py-6 px-7 text-[15px] text-white leading-relaxed">
            Nobody built a joined-up system around what a qualified recruitment lead actually looks like. That&apos;s the whole problem.{" "}
            <strong>And it&apos;s exactly what the Blueprint is built to fix.</strong>
          </div>
        </div>
      </section>

      {/* DIFFERENT */}
      <section className="py-20 bg-bg-mid relative before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-amber-border before:to-transparent after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-amber-border after:to-transparent">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Why The Blueprint Is Different
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            I&apos;m Not a Marketer Who
            <br />
            Learned About <span className="text-amber">Recruitment.</span>
          </h2>
          <p className="text-lg text-white-60 leading-relaxed mb-0">
            I&apos;m a salesperson who learned marketing. That changes <span className="text-amber font-medium">every single decision</span> built into this programme. A marketer asks: &quot;What&apos;s the CTR?&quot; I ask: &quot;Would I want to take that call?&quot; Very different filters. Very different outcomes.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px bg-border border border-border mt-10">
            {[
              { icon: "🎯", title: "Conversations, Not Clicks", text: <>I&apos;ve been on a sales floor. I know what a qualified lead feels like — not just what it looks like on a dashboard. <span className="text-amber">Every module is built backward from the conversation you want to have.</span></> },
              { icon: "📋", title: "Sequence Over Tactics", text: <>Most DIY advice is a pile of tactics with no order. The Blueprint gives you a defined sequence — module one before module two, every time. <span className="text-amber">The sequence is the system.</span></> },
              { icon: "⏱️", title: "Built for 5 Hrs/Week", text: <>You&apos;re running a business. The modules are structured so five disciplined hours a week is enough. <span className="text-amber">Not five hours of staring at a blank LinkedIn post — five hours with a clear task each time.</span></> },
              { icon: "🛡️", title: "90-Day Guarantee", text: <>If the system doesn&apos;t generate qualified enquiries in 90 days, you get direct access to Gareth for a free strategy intensive until it does. <span className="text-amber">Not a marketing line — it&apos;s confidence in the system.</span></> },
            ].map((card) => (
              <div key={card.title} className="bg-bg-dark p-6">
                <div className="w-9 h-9 bg-amber-dim border border-amber-border flex items-center justify-center text-base mb-4">
                  {card.icon}
                </div>
                <h3 className="font-display font-extrabold text-[15px] uppercase tracking-[0.03em] text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-[13px] text-white-60">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" className="py-20">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            The System
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            Six Modules.
            <br />
            <span className="text-amber">One Working Pipeline.</span>
          </h2>
          <p className="max-w-[620px] text-[17px] text-white-60 mb-4">
            No theory. No fluff. Every module includes a video walkthrough, a step-by-step workbook, and plug-and-play templates. Follow the sequence. Build the system. That&apos;s the deal.
          </p>
          <div className="mt-10 grid gap-px bg-border border border-border">
            {[
              { n: "1", timing: "Week 1–2 · Foundation", title: "Pipeline Audit & Positioning", desc: "Diagnose exactly where your pipeline is broken. Define your ICP. Lock in your one-line offer so every piece of content pulls in the right client — not the wrong one.", tags: ["Video", "ICP Workbook", "Audit Template"] },
              { n: "2", timing: "Week 2–4 · Content", title: "The Authority Content Engine", desc: "Build the blog-first content system that compounds over time. Write your first four posts. Set up distribution so one piece of content works across blog, LinkedIn, and email.", tags: ["Video", "Content Calendar", "Post Templates"] },
              { n: "3", timing: "Week 3–5 · Distribution", title: "LinkedIn Mastery for Founders", desc: "Rewrite your profile so the right buyers understand you immediately. Build the content cadence, connection strategy, and DM framework that starts conversations without cold pitching.", tags: ["Video", "Profile Template", "DM Scripts"] },
              { n: "4", timing: "Week 4–7 · Outbound", title: "The Outbound Machine", desc: "Cold email sequences that don't read like spam. LinkedIn outreach scripts that get replies. ICP targeting filters so every contact you reach is a potential client — not just volume.", tags: ["Video", "Email Sequences", "Outreach Scripts"] },
              { n: "5", timing: "Week 6–9 · Capture", title: "The Lead Capture System", desc: "Lead magnet built. Landing page live. Nurture sequence running. The infrastructure that converts curiosity into booked calls — without you chasing anyone to get there.", tags: ["Video", "Landing Page Copy", "Email Sequence"] },
              { n: "6", timing: "Week 10–12 · Optimise", title: "The 90-Day System Review", desc: "Audit what's working. Cut what isn't. Optimise the components with the most signal. Build the recurring maintenance habit so the system keeps compounding beyond day 90.", tags: ["Video", "Review Framework", "90-Day Tracker"] },
            ].map((mod) => (
              <div key={mod.n} className="grid grid-cols-[64px_1fr] bg-bg-card transition-colors hover:bg-bg-card2">
                <div className="flex items-center justify-center bg-amber font-display font-black text-[22px] text-[#111] border-r border-black/20">
                  {mod.n}
                </div>
                <div className="py-5 px-6">
                  <div className="font-display font-semibold text-[10px] tracking-[0.15em] uppercase text-amber opacity-70 mb-1">
                    {mod.timing}
                  </div>
                  <h3 className="font-display font-extrabold text-base uppercase tracking-[0.03em] text-white mb-1.5">
                    {mod.title}
                  </h3>
                  <p className="text-[13px] text-white-35 mb-2">
                    {mod.desc}
                  </p>
                  <div className="flex gap-1.5 flex-wrap">
                    {mod.tags.map((tag) => (
                      <span key={tag} className="font-display font-semibold text-[10px] tracking-widest uppercase text-white-35 border border-border py-0.5 px-1.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <blockquote className="border-l-[3px] border-amber pl-7 pr-7 py-5 bg-bg-card my-8">
            <p className="font-display font-bold text-xl uppercase leading-snug text-white">
              DIY does not mean easier. It means you own it. The Blueprint removes every barrier except the one you were always facing — doing the work. Five disciplined hours a week is enough. But those five hours have to happen.
            </p>
            <cite className="block mt-3 not-italic font-display font-semibold text-[11px] tracking-[0.15em] uppercase text-amber">
              — Gareth Wray, Founder, Pipeline Engine
            </cite>
          </blockquote>
        </div>
      </section>

      {/* VALUE STACK */}
      <section className="py-20 bg-bg-mid relative before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-amber-border before:to-transparent after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-amber-border after:to-transparent">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            The Offer
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            Everything You Need.
            <br />
            <span className="text-amber">Nothing You Don&apos;t.</span>
          </h2>
          <p className="max-w-[580px] text-[17px] text-white-60 mb-4">
            Here&apos;s everything included in both tiers. Every item is a working tool — not a PDF you&apos;ll open once and never use again.
          </p>
          <div className="border border-border mt-10">
            {[
              { core: true, icon: "ck", name: "The 90-Day Recruitment Pipeline Blueprint — 6 modules, workbooks, templates, checklists", price: "£1,497" },
              { core: false, icon: "gf", name: "Pipeline Dependency Score — interactive diagnostic quiz + AI-generated report", price: "£197" },
              { core: false, icon: "gf", name: "Recruitment Authority LinkedIn Playbook — profile template + 30-day posting plan", price: "£197" },
              { core: false, icon: "gf", name: "Cold Email Starter Pack — 3 tested sequences, ICP targeting guide, follow-up scripts", price: "£297" },
              { core: false, icon: "gf", name: "The Warm Lead Closer — call framework for converting inbound enquiries into signed clients", price: "£297" },
              { core: false, icon: "gf", name: "Content Maximisation Map — blog-to-LinkedIn-to-email repurposing system", price: "£147" },
              { core: false, icon: "gf", name: "90-Day Weekly Accountability Tracker — built-in progress system", price: "£97" },
            ].map((row) => (
              <div
                key={row.name}
                className={`flex items-center justify-between gap-4 py-4 px-5 border-b border-border last:border-b-0 bg-bg-dark transition-colors hover:bg-bg-card ${row.core ? "bg-bg-card" : ""}`}
              >
                <div className="flex items-start gap-3 flex-1">
                  <div
                    className={`shrink-0 w-5 h-5 flex items-center justify-center text-xs mt-0.5 ${
                      row.icon === "ck"
                        ? "bg-green-dim border border-green-border rounded-full text-green"
                        : "text-amber"
                    }`}
                  >
                    {row.icon === "ck" ? "✓" : "🎁"}
                  </div>
                  <span className={`text-sm ${row.core ? "text-white font-semibold" : "text-white-60"}`}>
                    {row.name}
                  </span>
                </div>
                <span className="font-display font-bold text-base text-amber whitespace-nowrap">
                  {row.price}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center py-5 px-5 border border-amber-border bg-amber-dim -mt-px">
            <span className="font-display font-semibold text-xs tracking-[0.15em] uppercase text-white-60">
              Total Stack Value
            </span>
            <span className="font-display font-black text-3xl text-amber">
              £2,729
            </span>
          </div>
          <p className="text-xs text-white-35 text-center mt-3.5 italic">
            <span className="text-amber">Founders pricing — first cohort only.</span> Rate rises after the first 20 students.
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Choose Your Path
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            One System.
            <br />
            Two Ways <span className="text-amber">In.</span>
          </h2>
          <p className="max-w-[600px] text-[17px] text-white-60 mb-12">
            Both tiers give you the full Blueprint system. The Accelerator adds Gareth in the room with you every other week — which is the difference between getting stuck and getting results.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
            {/* Blueprint */}
            <div className="border border-border bg-bg-card flex flex-col transition-all hover:-translate-y-1">
              <div className="p-7 pb-5 border-b border-border">
                <div className="font-display font-black text-[28px] uppercase text-white mb-1">
                  Blueprint
                </div>
                <p className="text-[13px] text-white-35 mb-5">
                  Self-study. Full system. Solo execution.
                </p>
                <div className="flex items-baseline gap-1 mb-1.5">
                  <span className="font-display font-bold text-[22px] text-amber">£</span>
                  <span className="font-display font-black text-[56px] leading-none text-white">497</span>
                </div>
                <p className="text-xs text-white-35 mb-1">One-off payment. Lifetime access.</p>
                <p className="text-xs text-amber italic">Or 3 × £179 — same access, split over 3 months</p>
              </div>
              <ul className="p-5 flex-1 flex flex-col gap-2.5 list-none text-sm text-white-60 leading-snug">
                {[
                  "All 6 Blueprint modules — fully unlocked from day one",
                  "Video walkthrough for every module",
                  "Step-by-step workbooks — fill as you go",
                  "All plug-and-play templates and scripts",
                  "All 6 bonuses included (£935 value)",
                  "90-Day Accountability Guarantee",
                  "Lifetime access — revisit any time",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 before:content-['→'] before:shrink-0 before:text-white-35 before:text-xs before:mt-0.5">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="px-7 pb-7">
                <Link
                  href="#"
                  className="block text-center py-3.5 px-5 font-display font-extrabold text-[13px] tracking-[0.12em] uppercase no-underline bg-transparent text-white-60 border border-border transition-colors hover:border-white-35 hover:text-white"
                >
                  Get Blueprint — £497
                </Link>
              </div>
            </div>
            {/* Accelerator */}
            <div className="border-2 border-amber bg-bg-card flex flex-col transition-all hover:-translate-y-1 relative">
              <div className="bg-amber text-[#111] font-display font-extrabold text-[11px] tracking-[0.14em] uppercase py-2 px-4 text-center">
                Recommended — Best Results
              </div>
              <div className="p-7 pb-5 border-b border-border">
                <div className="font-display font-black text-[28px] uppercase text-white mb-1">
                  Accelerator
                </div>
                <p className="text-[13px] text-white-35 mb-5">
                  Coached cohort. Gareth in the room.
                </p>
                <div className="flex items-baseline gap-1 mb-1.5">
                  <span className="font-display font-bold text-[22px] text-amber">£</span>
                  <span className="font-display font-black text-[56px] leading-none text-white">997</span>
                </div>
                <p className="text-xs text-white-35 mb-1">One-off payment. Lifetime access.</p>
                <p className="text-xs text-amber italic">Or 3 × £349 — same access, split over 3 months</p>
              </div>
              <ul className="p-5 flex-1 flex flex-col gap-2.5 list-none text-sm leading-snug">
                {[
                  { plus: false, text: "Everything in Blueprint — all 6 modules, workbooks, templates" },
                  { plus: false, text: "All 6 bonuses included (£935 value)" },
                  { plus: true, text: "Bi-weekly live group coaching calls with Gareth" },
                  { plus: true, text: "Private Slack community — questions answered between calls" },
                  { plus: true, text: "Monthly content review — Gareth marks up one piece of your content" },
                  { plus: true, text: "First access to DFY upgrade — skip the waitlist when ready" },
                  { plus: false, text: "90-Day Accountability Guarantee" },
                ].map((item) => (
                  <li
                    key={item.text}
                    className={`flex items-start gap-2.5 before:shrink-0 before:mt-0.5 ${
                      item.plus
                        ? "before:content-['+'] before:text-amber before:font-bold before:text-sm text-amber"
                        : "before:content-['→'] before:text-white-35 before:text-xs text-white-60"
                    }`}
                  >
                    {item.text}
                  </li>
                ))}
              </ul>
              <div className="px-7 pb-7">
                <Link
                  href="#"
                  className="block text-center py-3.5 px-5 font-display font-extrabold text-[13px] tracking-[0.12em] uppercase no-underline bg-amber text-[#111] transition-all hover:bg-[#d49200] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(240,165,0,0.25)]"
                >
                  Get Accelerator — £997
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-20">
        <div className="max-w-[680px] mx-auto px-8 relative z-10">
          <div className="border border-amber-border bg-bg-card py-12 px-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber" />
            <span className="text-4xl block mb-5">🛡️</span>
            <h2 className="font-display font-black text-[clamp(32px,5vw,46px)] leading-[0.95] uppercase tracking-tight text-white mb-5">
              If It Doesn&apos;t Work,
              <br />
              <span className="text-amber">I Work for Free.</span>
            </h2>
            <p className="text-base text-white-60 max-w-[560px] mx-auto mb-6 leading-relaxed">
              Complete all six modules, publish content on the prescribed cadence, and run the outbound sequence as built. If after 90 days you haven&apos;t received at least <strong className="text-white">3 qualified client enquiries</strong> into your calendar — I give you direct access to Gareth for a free DFY strategy intensive, no questions asked, until you hit that number.
            </p>
            <p className="font-display font-extrabold text-base tracking-widest uppercase text-amber mb-8">
              I don&apos;t offer refunds. I offer results.
            </p>
            <p className="text-sm text-white-35 max-w-[480px] mx-auto mb-5">
              The guarantee requires you to complete your obligations. Here&apos;s exactly what that looks like:
            </p>
            <ul className="flex flex-wrap gap-2.5 justify-center list-none mt-7">
              {[
                "All six modules completed and workbooks submitted",
                "Minimum 10 LinkedIn posts published in 90 days",
                "Cold email sequence launched (200+ targeted contacts)",
                "Lead magnet live and linked from LinkedIn profile",
                "Attendance at 6 of 6 coaching calls (Accelerator tier)",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[13px] text-white-60 border border-border bg-bg-dark py-2 px-3"
                >
                  <span className="shrink-0 w-4 h-4 bg-amber-dim border border-amber-border rounded-full flex items-center justify-center text-[9px] text-amber">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FIT CHECK */}
      <section className="py-20 bg-bg-mid relative before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-amber-border before:to-transparent after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-amber-border after:to-transparent">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Fit Check
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            This Is for You.
            <br />
            Or It Isn&apos;t. <span className="text-amber">Let&apos;s Be Straight.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border my-10">
            <div className="bg-bg-dark p-6">
              <div className="flex items-center gap-2 font-display font-extrabold text-[13px] tracking-[0.12em] uppercase mb-5">
                <div className="w-2 h-2 rounded-full bg-green shrink-0" />
                This is for you if...
              </div>
              <ul className="list-none flex flex-col gap-2.5 text-sm text-white-60 leading-snug">
                {[
                  "You run a recruitment agency with 1–10 people",
                  "You're turning over £100k+ (or equivalent in USD/AUD)",
                  "You specialise in tech, engineering, cyber, IT, or finance",
                  "You want a system — not a part-time marketing assistant",
                  "You're willing to show up for the work and trust the process",
                  "You measure success in clients won, not impressions gained",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 before:content-['→'] before:shrink-0 before:text-xs before:mt-0.5 before:text-green">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg-dark p-6">
              <div className="flex items-center gap-2 font-display font-extrabold text-[13px] tracking-[0.12em] uppercase mb-5">
                <div className="w-2 h-2 rounded-full bg-red shrink-0" />
                This isn&apos;t for you if...
              </div>
              <ul className="list-none flex flex-col gap-2.5 text-sm text-white-60 leading-snug">
                {[
                  "You want results without doing the work yourself",
                  "You don't view marketing as an investment in growth",
                  "You want a refund option instead of a results commitment",
                  "You need it to work next week, not in 90 days",
                  "You're not prepared to engage with the process at all",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 before:content-['✕'] before:shrink-0 before:text-[11px] before:mt-0.5 before:text-red">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border border-amber-border bg-amber-dim py-4 px-5 text-sm text-amber text-center leading-relaxed">
            Not sure if you&apos;re ready for Blueprint vs DFY? The Accelerator tier includes a direct upgrade path — skip the DFY waitlist when the time is right.
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            About Gareth
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            Most DIY Programmes Are
            <br />
            Built by <span className="text-amber">Marketers.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-12 items-start mt-10">
            <div>
              <div className="bg-bg-card border border-border aspect-3/4 flex items-center justify-center relative overflow-hidden">
                <div className="font-display font-black text-[80px] text-white-06">
                  GW
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-[#111111]/90 border-t border-border py-3 px-4">
                  <div className="font-display font-black text-base uppercase text-white mb-0.5">
                    Gareth Wray
                  </div>
                  <div className="text-xs text-amber font-display font-semibold uppercase tracking-widest">
                    Founder, Pipeline Engine
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="flex border border-border mb-6">
                <div className="flex-1 py-3.5 px-4 border-r border-border text-center">
                  <div className="font-display font-black text-[26px] text-amber leading-none mb-1">12+</div>
                  <div className="text-[10px] text-white-35 uppercase tracking-widest font-display font-semibold">Yrs in Sales</div>
                </div>
                <div className="flex-1 py-3.5 px-4 border-r border-border text-center">
                  <div className="font-display font-black text-[26px] text-amber leading-none mb-1">5</div>
                  <div className="text-[10px] text-white-35 uppercase tracking-widest font-display font-semibold">Max Clients</div>
                </div>
                <div className="flex-1 py-3.5 px-4 text-center">
                  <div className="font-display font-black text-[26px] text-amber leading-none mb-1">90</div>
                  <div className="text-[10px] text-white-35 uppercase tracking-widest font-display font-semibold">Day Guarantee</div>
                </div>
              </div>
              <blockquote className="border-l-[3px] border-amber py-3.5 px-5 bg-bg-card my-5">
                <p className="font-display font-semibold text-lg uppercase leading-snug text-white italic">
                  &quot;I&apos;m not a marketer who <span className="text-amber">learned about recruitment.</span> I&apos;m a salesperson who learned marketing. That changes every decision I make.&quot;
                </p>
              </blockquote>
              <p className="text-[15px] text-white-60 leading-relaxed mb-4">
                Twelve years in sales. On the phones. Chasing leads, qualifying prospects, sitting next to agency owners doing BD at 6pm after a full day of delivery. I&apos;ve been in those rooms. I know what the Monday morning huddle feels like when the desks are quiet.
              </p>
              <p className="text-[15px] text-white-60 leading-relaxed mb-4">
                That&apos;s why Pipeline Engine exists. Not because I got bored of marketing, or spotted a gap in the market on a spreadsheet. Because I kept watching brilliant recruiters lose to average ones — not because they weren&apos;t good enough, but because they had no system.
              </p>
              <p className="text-[15px] text-white-60 leading-relaxed mb-4">
                I built the Blueprint for the agency owner who&apos;s done everything right except build a pipeline that works without them. Tech, engineering, cyber, finance — I know your world, your buyers, and what a qualified lead in your space actually looks and feels like.
              </p>
              <p className="mt-3.5 text-white-35 text-sm italic">
                Outside of work: lifelong Man Utd supporter. Which has taught me everything I need to know about what happens when a business relies too heavily on one person.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-bg-mid relative before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-amber-border before:to-transparent after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-amber-border after:to-transparent">
        <div className="max-w-[960px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Questions
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-6">
            The Things You&apos;re
            <br />
            Actually <span className="text-amber">Wondering.</span>
          </h2>
          <FAQ />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-[100px] text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse,rgba(240,165,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-[680px] mx-auto px-8 relative z-10">
          <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-amber mb-4">
            Ready?
          </p>
          <h2 className="font-display font-black text-[clamp(36px,5.5vw,56px)] leading-[0.95] uppercase tracking-tight text-white mb-5">
            The System Is Right Here.
            <br />
            <span className="text-amber">Use It.</span>
          </h2>
          <p className="text-[17px] text-white-60 max-w-[480px] mx-auto mb-9">
            You&apos;ve been at the feast-or-famine ceiling long enough. The only thing between you and a consistent client pipeline is whether you build the system — or keep grinding without one.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-5">
            <Link
              href="#pricing"
              className="inline-flex items-center gap-2 bg-amber text-[#111] font-display font-extrabold text-[13px] tracking-[0.12em] uppercase py-4 px-8 no-underline transition-all hover:bg-[#d49200] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(240,165,0,0.3)]"
            >
              Get The Blueprint →
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-transparent text-white-60 font-display font-bold text-[13px] tracking-widest uppercase py-3.5 px-7 border border-border no-underline transition-colors hover:border-white-35 hover:text-white"
            >
              Explore Done-For-You
            </Link>
          </div>
          <p className="text-[13px] text-white-35 italic">
            No long contracts. No agency overhead. No lock-in. Just the system — and the guarantee it works.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-7 px-8">
        <div className="flex flex-wrap justify-between items-center gap-4 max-w-[960px] mx-auto">
          <Link href="/" className="font-display font-bold text-base tracking-[0.02em] text-white no-underline">
            Pipeline<strong className="font-black">Engine</strong>
          </Link>
          <ul className="flex gap-6 list-none">
            <li><Link href="/" className="text-[13px] text-white-35 no-underline transition-colors hover:text-white">Done-For-You</Link></li>
            <li><Link href="#" className="text-[13px] text-white-35 no-underline transition-colors hover:text-white">LinkedIn</Link></li>
            <li><Link href="mailto:gareth@pipelineengine.co.uk" className="text-[13px] text-white-35 no-underline transition-colors hover:text-white">gareth@pipelineengine.co.uk</Link></li>
            <li><Link href="#" className="text-[13px] text-white-35 no-underline transition-colors hover:text-white">pipelineengine.co.uk</Link></li>
          </ul>
          <p className="text-xs text-white-35 text-right">
            © 2025 Pipeline Engine. UK · US · Australia.
          </p>
        </div>
      </footer>
    </div>
  );
}
