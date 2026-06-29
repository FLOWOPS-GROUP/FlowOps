const POINTS = [
  { title: "Engineered, not assembled", description: "We write systems from the ground up to match your operations. No off-the-shelf compromises." },
  { title: "Built to scale", description: "Clean architecture, modern infrastructure, and pragmatic engineering that grows with you." },
  { title: "Transparent pricing", description: "Clear scopes. Honest estimates. No surprise invoices - ever." },
  { title: "Long-term partnership", description: "We support what we build. Most of our clients stay with us for years." },
];

export function WhyFlowOps() {
  return (
    <section id="why" className="bg-gradient-to-br from-royal-700 via-royal-800 to-ink-900 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bright-400">Why FlowOps</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">A technology partner, not just a vendor</h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">We treat every engagement like our own business depended on it - because our reputation does.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {POINTS.map((p) => (
            <div key={p.title} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
