const STEPS = [
  { num: "01", title: "Discover", description: "We learn how your business operates today, where the friction lives, and what success looks like." },
  { num: "02", title: "Design", description: "We architect the right solution - picking the simplest stack that solves the problem end-to-end." },
  { num: "03", title: "Build", description: "We engineer in short, transparent cycles so you see progress early and often." },
  { num: "04", title: "Deploy & Support", description: "We ship, train your team, and stay on for continuous improvement." },
];

export function Process() {
  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bright-700">How we work</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">A clear, four-step process</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">No surprises. No jargon. Every engagement follows the same proven path from problem to production.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.num} className="relative rounded-xl border border-ink-200 bg-ink-50 p-6">
              <span className="text-xs font-bold tracking-widest text-bright-700">{step.num}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
