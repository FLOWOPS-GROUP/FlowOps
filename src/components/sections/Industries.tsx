const INDUSTRIES = ["SMEs", "Wholesalers", "Pharmacies", "Cyber Cafes", "Retail Shops", "Startups", "SACCOs", "Manufacturers", "Service Businesses", "Corporate Organizations"];

export function Industries() {
  return (
    <section id="industries" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bright-700">Who we serve</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">Built for businesses across every stage</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">FlowOps partners with ambitious teams across multiple sectors - bringing modern engineering to operations that are ready to grow.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {INDUSTRIES.map((industry) => (
            <span key={industry} className="inline-flex items-center rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 shadow-sm">
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
