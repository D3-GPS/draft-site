"use client";

import { useMemo, useState } from "react";

const SYSTEM_PRODUCT_MATRIX = {
  sales: {
    level2: "D3 Sales — Foundation Layer",
    level3: "D3 Sales — Control Layer",
    level4: "D3 Sales — Execution Layer (12-week system)",
    level5: "D3 Sales — Acceleration Lab (with top emerging leaders)",
    level6: "D3 Sales — Elite Environment (with industry’s top experts)",
  },
  marketing: {
    level2: "D3 Marketing — Foundation Layer",
    level3: "D3 Marketing — Control Layer",
    level4: "D3 Marketing — Execution Layer",
    level5: "D3 Marketing — Acceleration Lab",
    level6: "D3 Marketing — Elite Environment",
  },
  "real-estate": {
    level2: "D3 Real Estate — Foundation Layer",
    level3: "D3 Real Estate — Control Layer",
    level4: "D3 Real Estate — Execution Layer",
    level5: "D3 Real Estate — Acceleration Lab",
    level6: "D3 Real Estate — Elite Environment",
  },
  entrepreneur: {
    level2: "D3 Founder — Foundation Layer",
    level3: "D3 Founder — Control Layer",
    level4: "D3 Founder — Execution Layer",
    level5: "D3 Founder — Acceleration Lab",
    level6: "D3 Founder — Elite Environment",
  },
  finance: {
    level2: "D3 Finance — Foundation Layer",
    level3: "D3 Finance — Control Layer",
    level4: "D3 Finance — Execution Layer",
    level5: "D3 Finance — Acceleration Lab",
    level6: "D3 Finance — Elite Environment (CFO / Advisory)",
  },
};

const OFFER_STACK = {
  level1: {
    name: "Entry",
    pricing: "$1,999",
    recurring: "$49/mo after 6 months",
    delivery: "Digital + recordings (no live participation)",
    notes: "No sales required",
    offers: [{ id: "d3-entry", label: "D3 Entry Experience" }],
  },
  level2: {
    name: "Foundation",
    pricing: "$3,999",
    recurring: "$49/mo after 6 months",
    delivery: "12-week system (live facilitation + live office hours)",
    notes: "+~$700 incremental fulfillment vs Level 1",
    offers: [{ id: "d3-foundations", label: "D3 Foundations" }],
  },
  level3: {
    name: "Control",
    pricing: "$5,999 (or $7,999 with sales)",
    recurring: "$49/mo after 6 months",
    delivery: "12-week system (enhanced content; same cost base as Level 2)",
    notes: "Application / qualification recommended",
    offers: [{ id: "system-setup", label: "System Setup Program" }],
  },
  level4: {
    name: "Execution",
    pricing: "$7,999 (or $11,499 with sales)",
    recurring: "$69/mo after 6 months",
    delivery: "12-week facilitated cohort (core program)",
    notes: "+~$200 facilitation vs Level 2",
    offers: [{ id: "execution-cohort", label: "12-Week Execution System" }],
  },
  level5: {
    name: "Acceleration",
    pricing: "$15,000 (or $19,999 with sales)",
    recurring: "$149/mo after 6 months",
    delivery: "12-week advanced cohort + live experience",
    notes: "Includes live event + top emerging leaders",
    offers: [{ id: "performance-acceleration", label: "Acceleration Lab" }],
  },
  level6: {
    name: "Expansion",
    pricing: "$38,000 (target $50,000 with sales)",
    recurring: "$499/mo after 6 months",
    delivery: "Elite cohort + experts + 2-day mastermind",
    notes: "Includes live event + industry’s top experts",
    offers: [{ id: "elite-environment", label: "Elite Environment / Advisory" }],
  },
};

const LEVELS = [
  {
    id: "level1",
    label: "Entry",
    description: "Understand what’s holding you back and where to focus next",
    next: "Enter the system",
    deliverables: [
      "Clarity diagnostic",
      "Personalized next-step roadmap",
      "Introduction to the D3 system model",
    ],
  },
  {
    id: "level2",
    label: "Foundation",
    description: "Operate inside the 12-week execution system with core structure, accountability, and community",
    next: "Increase depth and consistency",
    deliverables: [
      "Full access to the 12-week execution cycle",
      "Core system frameworks",
      "Baseline metrics and execution tracking",
      "Standard accountability + community environment",
    ],
  },
  {
    id: "level3",
    label: "Control",
    description: "Same system, with greater consistency, visibility, and operational discipline",
    next: "Deepen execution and performance",
    deliverables: [
      "Ongoing 12-week execution cycles",
      "Enhanced tracking + visibility systems",
      "Stronger accountability structure",
      "Improved execution consistency",
    ],
  },
  {
    id: "level4",
    label: "Execution",
    description: "Operate the system at a higher level with stronger performance expectations and guided execution",
    next: "Optimize and accelerate results",
    deliverables: [
      "Advanced 12-week execution cycles",
      "Guided execution environment",
      "Performance-focused accountability",
      "Higher-level discussion and problem solving",
    ],
  },
  {
    id: "level5",
    label: "Acceleration",
    description: "Increase sophistication, leverage, and exposure to higher-level operators and ideas",
    next: "Step into elite environments",
    deliverables: [
      "Optimized execution cycles",
      "Access to top emerging leaders",
      "Advanced strategy discussions",
      "Increased complexity in decision-making and growth",
    ],
  },
  {
    id: "level6",
    label: "Expansion",
    description: "Operate inside elite environments with top performers, advanced strategy, and real-world exposure",
    next: "Elite-level thinking, network, and opportunities",
    deliverables: [
      "Operate within elite-level execution environments",
      "Direct access to industry’s top experts",
      "2-day high-level mastermind experience",
      "Exposure to advanced strategy, capital, and deal-level thinking",
    ],
  },
];

const ROUTING = {
  "featured-growth-performance-system": { pipeline: "sales", offer: "flagship" },
  "commercial-real-estate": { pipeline: "real-estate", offer: "cre-system" },
  "real-estate-investor": { pipeline: "real-estate", offer: "investor-os" },
  "sales-performance": { pipeline: "sales", offer: "sales-system" },
  "marketing-performance": { pipeline: "marketing", offer: "marketing-system" },
  "entrepreneur-os": { pipeline: "entrepreneur", offer: "founder-os" },
  "scale-track": { pipeline: "entrepreneur", offer: "scale-track" },
  "financial-performance": { pipeline: "finance", offer: "fp-system" },
  "cfo-advisory": { pipeline: "finance", offer: "cfo-advisory" },
};

const WAITLISTS = [
  {
    title: "D3 Real Estate — Performance System",
    description: "Install a structured system across deal flow, execution, and portfolio growth.",
    audience: "Real Estate",
    cta: "Enter D3 Real Estate",
    formId: "commercial-real-estate",
    accent: "From deals to disciplined performance.",
    publicSystemName: "D3 Real Estate",
    matrixKey: "real-estate",
  },
  {
    title: "D3 Real Estate Investor — Operating System",
    description: "Operate your portfolio with clarity, control, and structured decision-making.",
    audience: "Real Estate",
    cta: "Enter Investor System",
    formId: "real-estate-investor",
    accent: "Run your portfolio like a performance engine.",
    publicSystemName: "D3 Real Estate",
    matrixKey: "real-estate",
  },
  {
    title: "D3 Sales — Performance System",
    description: "Build a structured pipeline and enforce conversion discipline across your revenue engine.",
    audience: "Sales & Marketing",
    cta: "Enter D3 Sales",
    formId: "sales-performance",
    accent: "Predictable revenue, not random wins.",
    publicSystemName: "D3 Sales",
    matrixKey: "sales",
  },
  {
    title: "D3 Marketing — Performance System",
    description: "Connect marketing activity to measurable outcomes and decision frameworks.",
    audience: "Sales & Marketing",
    cta: "Enter D3 Marketing",
    formId: "marketing-performance",
    accent: "No more guessing — only performance.",
    publicSystemName: "D3 Marketing",
    matrixKey: "marketing",
  },
  {
    title: "D3 Founder — Operating System",
    description: "Install structure, priorities, and execution cadence across your business or side-hustle.",
    audience: "Entrepreneurial",
    cta: "Enter D3 Founder",
    formId: "entrepreneur-os",
    accent: "Clarity replaces chaos.",
    publicSystemName: "D3 Founder",
    matrixKey: "entrepreneur",
  },
  {
    title: "D3 Founder — Scale Track",
    description: "Build systems and accountability required to scale beyond founder dependency.",
    audience: "Entrepreneurial",
    cta: "Enter Scale Track",
    formId: "scale-track",
    accent: "Scale requires structure.",
    publicSystemName: "D3 Founder",
    matrixKey: "entrepreneur",
  },
  {
    title: "D3 Finance — Performance System",
    description: "Move from reporting to real performance visibility and forward-looking decisions.",
    audience: "Finance",
    cta: "Enter D3 Finance",
    formId: "financial-performance",
    accent: "Numbers that drive action.",
    publicSystemName: "D3 Finance",
    matrixKey: "finance",
  },
  {
    title: "D3 Finance — Advisory",
    description: "Embed financial leadership into execution and performance management.",
    audience: "Finance",
    cta: "Enter Advisory",
    formId: "cfo-advisory",
    accent: "Finance as a growth driver.",
    publicSystemName: "D3 Finance",
    matrixKey: "finance",
  },
];

const SYSTEM_TABS = [
  { key: "sales", label: "D3 Sales" },
  { key: "marketing", label: "D3 Marketing" },
  { key: "real-estate", label: "D3 Real Estate" },
  { key: "entrepreneur", label: "D3 Founder" },
  { key: "finance", label: "D3 Finance" },
];

const FEATURED_PROGRAM = {
  title: "D3 Growth Performance System",
  label: "Flagship System",
  description:
    "A structured growth system designed to move you forward — from clarity to execution to high-level performance. Starting at Foundation, participants operate inside 12-week execution cycles that deepen in sophistication, support, and strategic value at every level.",
  cta: "Enter the System",
  formId: "featured-growth-performance-system",
};

function getLevelMeta(levelId) {
  return LEVELS.find((l) => l.id === levelId);
}

function qualifierLogic(answers) {
  if (answers.stage === "scaling" && answers.constraint === "scaling") return "level6";
  if (answers.stage === "scaling") return "level5";
  if (answers.stage === "consistent") return "level4";
  if (answers.stage === "inconsistent") return "level3";
  return "level2";
}

function getNextOffer(system, level) {
  return SYSTEM_PRODUCT_MATRIX[system]?.[level] || null;
}

function buildConversionPayload(formId, answers) {
  const routing = ROUTING[formId] || {};
  const level = qualifierLogic(answers);
  return {
    system: routing.pipeline,
    level,
    recommendedOffer: getNextOffer(routing.pipeline, level),
    ...routing,
  };
}

function getConversionAction(level) {
  if (level === "level1" || level === "level2") return { type: "buy", label: "Checkout with Stripe" };
  if (level === "level3" || level === "level4") return { type: "apply", label: "Apply with Tally" };
  return { type: "call", label: "Book with Calendly" };
}

function useRouteState() {
  const [route, setRoute] = useState({ page: "home", system: "sales", level: "level2" });
  const navigate = (page, system, level) => setRoute({ page, system, level });
  return { route, navigate };
}

function StepPageShell({ eyebrow, title, subtitle, children, onBack }) {
  return (
    <div className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <button type="button" onClick={onBack} className="mb-10 rounded-2xl border border-white/15 px-4 py-2 text-sm text-white/70">
          Back to landing page
        </button>
        <div className="rounded-[32px] border border-white/10 bg-neutral-950 p-8 shadow-2xl shadow-black/40">
          <div className="text-xs uppercase tracking-[0.3em] text-white/40">{eyebrow}</div>
          <h1 className="mt-4 text-4xl font-semibold leading-tight">{title}</h1>
          <p className="mt-4 max-w-2xl text-white/70">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function WaitlistLandingPage() {
  const [showQualifier, setShowQualifier] = useState(false);
  const [qualifierContext, setQualifierContext] = useState(null);
  const [qualifierAnswers, setQualifierAnswers] = useState({ goal: "business", stage: "just-starting", constraint: "clarity" });
  const [recommendation, setRecommendation] = useState(null);
  const [selectedSystem, setSelectedSystem] = useState("sales");
  const { route, navigate } = useRouteState();

  const activeOffer = useMemo(() => {
    const systemName = SYSTEM_TABS.find((tab) => tab.key === route.system)?.label || route.system;
    const productName = SYSTEM_PRODUCT_MATRIX[route.system]?.[route.level] || "D3 Placement";
    const stack = OFFER_STACK[route.level] || OFFER_STACK.level2;
    return { systemName, productName, stack };
  }, [route.level, route.system]);

  const sendToCRM = async (data) => {
    console.log("Mock CRM submit", data);
  };

  const handleSubmit = async (event, formId) => {
    event.preventDefault();
    const selected = WAITLISTS.find((w) => w.formId === formId);
    if (selected?.matrixKey) setSelectedSystem(selected.matrixKey);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const routing = ROUTING[formId] || {};
    const enriched = { ...payload, formId, ...routing, timestamp: new Date().toISOString() };
    await sendToCRM(enriched);
    setQualifierContext(enriched);
    setRecommendation(null);
    setShowQualifier(true);
    event.currentTarget.reset();
  };

  const handleQualifierSubmit = async (event) => {
    event.preventDefault();
    if (!qualifierContext) return;
    const conversion = buildConversionPayload(qualifierContext.formId, qualifierAnswers);
    const finalPayload = { ...qualifierContext, qualifierAnswers, ...conversion };
    await sendToCRM(finalPayload);
    setRecommendation(finalPayload);
  };

  const handleRecommendedAction = () => {
    if (!recommendation) return;
    const action = getConversionAction(recommendation.level);
    navigate(action.type, recommendation.system, recommendation.level);
    setShowQualifier(false);
  };

  if (route.page === "buy") {
    return (
      <StepPageShell
        eyebrow="Stripe Checkout"
        title={activeOffer.productName}
        subtitle={`This is a direct-purchase offer inside ${activeOffer.systemName}. Connect this page to your Stripe Payment Link later.`}
        onBack={() => navigate("home", route.system, route.level)}
      >
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">Investment</div>
            <div className="mt-2 text-xl font-semibold">{activeOffer.stack.pricing}</div>
            <div className="mt-2 text-sm text-white/65">{activeOffer.stack.recurring}</div>
          </div>
          <div className="rounded-2xl border border-white/10 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">Delivery</div>
            <div className="mt-2 text-sm text-white/80">{activeOffer.stack.delivery}</div>
          </div>
        </div>
      </StepPageShell>
    );
  }

  if (route.page === "apply") {
    return (
      <StepPageShell
        eyebrow="Cohort Application"
        title={activeOffer.productName}
        subtitle={`This is the application layer for ${activeOffer.systemName}. Tally is recommended here.`}
        onBack={() => navigate("home", route.system, route.level)}
      >
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {["Why this system now?", "What results are you trying to create over the next 12 weeks?", "Why are you a fit for this cohort?"].map((q) => (
            <div key={q} className="rounded-2xl border border-white/10 p-5 text-sm text-white/75">{q}</div>
          ))}
        </div>
      </StepPageShell>
    );
  }

  if (route.page === "call") {
    return (
      <StepPageShell
        eyebrow="Strategy Call"
        title={activeOffer.productName}
        subtitle={`This path is reserved for higher-touch placement. Calendly is recommended here.`}
        onBack={() => navigate("home", route.system, route.level)}
      >
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">Suggested Use</div>
            <div className="mt-2 text-sm text-white/80">Level 5 and 6 opportunities where fit, capacity, and curation matter.</div>
          </div>
          <div className="rounded-2xl border border-white/10 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">Routing</div>
            <div className="mt-2 text-sm text-white/80">Route calendars by system so finance conversations do not land with sales specialists, and vice versa.</div>
          </div>
        </div>
      </StepPageShell>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {showQualifier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
          <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-neutral-950 p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/40">D3 Placement Qualifier</div>
                <h2 className="mt-3 text-3xl font-semibold">Let’s place you in the right layer.</h2>
                <p className="mt-3 max-w-xl text-sm text-white/65">Answer three quick questions. We’ll use your answers to recommend the right D3 system layer and next offer.</p>
              </div>
              <button type="button" onClick={() => setShowQualifier(false)} className="rounded-xl border border-white/15 px-3 py-2 text-sm text-white/70">Close</button>
            </div>

            <form className="mt-8 space-y-6" onSubmit={handleQualifierSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">What are you primarily trying to grow?</label>
                <select value={qualifierAnswers.goal} onChange={(e) => setQualifierAnswers((prev) => ({ ...prev, goal: e.target.value }))} className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm text-white">
                  <option value="business">A business</option>
                  <option value="side-hustle">A side-hustle or revenue stream</option>
                  <option value="career">My skillset / professional growth</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Which best describes your current stage?</label>
                <select value={qualifierAnswers.stage} onChange={(e) => setQualifierAnswers((prev) => ({ ...prev, stage: e.target.value }))} className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm text-white">
                  <option value="just-starting">Just starting</option>
                  <option value="inconsistent">Some traction, but inconsistent</option>
                  <option value="consistent">Consistent, but not optimized</option>
                  <option value="scaling">Scaling and managing growth complexity</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">What is your biggest constraint right now?</label>
                <select value={qualifierAnswers.constraint} onChange={(e) => setQualifierAnswers((prev) => ({ ...prev, constraint: e.target.value }))} className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm text-white">
                  <option value="clarity">Clarity</option>
                  <option value="systems">Systems and structure</option>
                  <option value="execution">Execution and accountability</option>
                  <option value="scaling">Scaling and complexity</option>
                </select>
              </div>
              <button type="submit" className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black">See My Recommended Path</button>
            </form>

            {recommendation && (() => {
              const action = getConversionAction(recommendation.level);
              const publicSystem = WAITLISTS.find((w) => ROUTING[w.formId]?.pipeline === recommendation.system)?.publicSystemName || recommendation.system;
              return (
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="text-xs uppercase tracking-[0.25em] text-white/40">Recommended Placement</div>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{SYSTEM_PRODUCT_MATRIX[recommendation.system]?.[recommendation.level] || recommendation.recommendedOffer}</h3>
                  <p className="mt-3 text-sm text-white/70">
                    Based on your current stage and constraint, we’d place you in <span className="font-medium text-white">{getLevelMeta(recommendation.level)?.label}</span> inside the <span className="font-medium text-white">{publicSystem}</span> system.
                  </p>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/40">Delivery</div>
                      <div className="mt-2 text-sm text-white/80">{OFFER_STACK[recommendation.level]?.delivery}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/40">Typical Investment</div>
                      <div className="mt-2 text-sm text-white/80">{OFFER_STACK[recommendation.level]?.pricing}</div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <button type="button" onClick={handleRecommendedAction} className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black">
                      {action.label}
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="text-3xl font-bold uppercase tracking-widest text-white">D3 Growth Performance Systems</div>
              <h1 className="mt-6 text-5xl font-semibold leading-tight">You don’t need another program.<br />You need a system that moves you forward.</h1>
              <p className="mt-6 text-lg text-white/70">Built on 12-week execution cycles and continuous progression, D3 is designed to take you from where you are to where you want to be — with structure, accountability, and measurable outcomes.</p>
              <div className="mt-6 text-white/50">Not a course. Not coaching. A system for progression.</div>
              <div className="mt-8 flex gap-4">
                <a href="#featured" className="rounded-xl bg-white px-6 py-3 text-black">Enter the System</a>
                <a href="#waitlists" className="rounded-xl border border-white/20 px-6 py-3">View Systems</a>
              </div>
            </div>

            <div id="featured" className="rounded-2xl border border-white/10 p-6">
              <div className="text-xs uppercase text-white/40">{FEATURED_PROGRAM.label}</div>
              <h2 className="mt-2 text-2xl font-semibold">{FEATURED_PROGRAM.title}</h2>
              <p className="mt-3 text-white/70">{FEATURED_PROGRAM.description}</p>
              <form className="mt-6 space-y-4" onSubmit={(e) => handleSubmit(e, FEATURED_PROGRAM.formId)}>
                <input name="name" placeholder="Name" className="w-full rounded-xl border border-white/20 bg-black px-4 py-3" />
                <input name="email" placeholder="Email" className="w-full rounded-xl border border-white/20 bg-black px-4 py-3" />
                <input name="intent" placeholder="What are you trying to grow?" className="w-full rounded-xl border border-white/20 bg-black px-4 py-3" />
                <input name="level" type="hidden" value="auto" />
                <input name="source" type="hidden" value="d3-landing" />
                <button className="w-full rounded-xl bg-white py-3 text-black">{FEATURED_PROGRAM.cta}</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold">How Progression Works</h2>
          <p className="mt-4 text-white/70">You enter at the level that matches where you are today. Starting at Foundation, the 12-week delivery engine drives execution, accountability, and progression through every stage that follows.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {LEVELS.map((level, index) => (
            <div key={level.id} className="rounded-2xl border border-white/10 p-6">
              <div className="text-sm text-white/40">{level.id.toUpperCase()}</div>
              <h3 className="mt-2 text-xl font-semibold">{level.label}</h3>
              <p className="mt-2 text-sm text-white/70">{level.description}</p>
              <ul className="mt-4 space-y-2 text-xs text-white/60">
                {level.deliverables.map((d) => <li key={d}>• {d}</li>)}
              </ul>
              <div className="mt-4 text-xs text-white/40">{index < LEVELS.length - 1 ? `→ Next: ${level.next}` : "Access to top operators, advisors, and high-level strategic environments"}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold">A System Designed for Progression</h2>
        <p className="mt-6 text-white/70">Every participant enters a structured path designed to increase sophistication over time. The same 12-week execution engine stays at the center, while each level adds deeper support, stronger environments, and more advanced strategic value.</p>
        <p className="mt-4 text-white/70">You don’t complete this system. You grow inside it — with every level making execution stronger and the next stage more visible.</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold">How Each D3 System Expands</h2>
        <p className="mt-6 text-white/70">Every D3 system runs on the same 12-week execution engine. What changes is the domain, the sophistication, and the environment you grow inside.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {SYSTEM_TABS.map((tab) => (
            <button key={tab.key} type="button" onClick={() => setSelectedSystem(tab.key)} className={`rounded-2xl px-4 py-2 text-sm transition ${selectedSystem === tab.key ? "bg-white text-black" : "border border-white/15 text-white/75"}`}>
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-4 text-left text-sm md:grid-cols-5">
          {[{ key: "level2", label: "Foundation Layer" }, { key: "level3", label: "Control Layer" }, { key: "level4", label: "Execution Layer" }, { key: "level5", label: "Acceleration Lab" }, { key: "level6", label: "Elite Environment" }].map((step) => (
            <div key={step.key} className="rounded-2xl border border-white/10 p-5">
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/40">{step.label}</div>
              <div className="mt-3 text-sm font-medium text-white">{SYSTEM_PRODUCT_MATRIX[selectedSystem]?.[step.key]}</div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-white/50">Inside {SYSTEM_TABS.find((tab) => tab.key === selectedSystem)?.label}, you begin by building structure, then tighten control, then execute at a higher level, then gain access to top emerging leaders, and finally enter elite environments with the industry’s top experts.</p>
      </section>

      <section id="waitlists" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {WAITLISTS.map((item) => (
            <div key={item.formId} className="rounded-2xl border border-white/10 p-6">
              <div className="text-xs text-white/40">{item.audience}</div>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.description}</p>
              <p className="mt-3 text-sm">{item.accent}</p>
              <form className="mt-4 space-y-3" onSubmit={(e) => handleSubmit(e, item.formId)}>
                <input name="name" placeholder="Name" className="w-full rounded-xl border border-white/20 bg-black px-4 py-2" />
                <input name="email" placeholder="Email" className="w-full rounded-xl border border-white/20 bg-black px-4 py-2" />
                <input name="level" type="hidden" value="auto" />
                <input name="source" type="hidden" value="d3-landing" />
                <button className="w-full rounded-xl border border-white/20 py-2">{item.cta}</button>
              </form>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
