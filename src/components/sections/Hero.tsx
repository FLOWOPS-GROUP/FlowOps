export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-white via-ink-50 to-bright-500/5">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-bright-500/20 bg-bright-500/5 px-3 py-1 text-xs font-medium text-bright-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              AI Sales Assistant is live
            </div>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Build. Automate.{" "}
              <span className="bg-gradient-to-r from-royal-700 to-bright-600 bg-clip-text text-transparent">Flow.</span>
            </h1>
            <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-ink-600">
              We design and engineer custom software, business websites, and automation systems that turn operations into growth - for SMEs, wholesalers, pharmacies, startups, SACCOs, and corporates.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-royal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-royal-800">
                Talk to a specialist
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-5 py-3 text-sm font-semibold text-ink-800 transition hover:border-ink-300 hover:bg-ink-50">Explore services</a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-ink-500">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-500" />Lead response within 1 business day</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-bright-600" />Custom-built, never templated</div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-ink-200 bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-medium text-ink-500">FlowOps Assistant</span>
                </div>
                <span className="rounded-full bg-ink-50 px-2 py-0.5 text-[10px] font-medium text-ink-500">Live</span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-bright-600 px-4 py-2.5 text-sm text-white">We run a wholesale business and need better inventory tracking.</div>
                <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-ink-200 bg-ink-50 px-4 py-2.5 text-sm text-ink-800">Understood. For wholesalers, our strongest starting point is a custom inventory system paired with a customer portal and order automation. May I have your name to tailor this for you?</div>
                <div className="ml-auto max-w-[60%] rounded-2xl rounded-br-sm bg-bright-600 px-4 py-2.5 text-sm text-white">I am Daniel - Daniel Wholesale.</div>
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-xs text-ink-400">
                <span>Reply as Daniel...</span>
                <span className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-lg bg-bright-600 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-ink-500">The assistant qualifies leads 24/7 - try it bottom-right.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
