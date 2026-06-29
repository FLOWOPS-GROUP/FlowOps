export function CTA() {
  return (
    <section className="bg-gradient-to-r from-bright-600 via-royal-700 to-royal-800 py-16 text-white sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Ready to put technology to work for your business?</h2>
          <p className="mt-2 max-w-2xl text-white/85">Open the assistant now for a quick consultation - or send us a note and we will come back to you within one business day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-royal-700 shadow-sm transition hover:bg-ink-50">Send a message</a>
          <a href="mailto:flowopsystems@gmail.com" className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15">Email us</a>
        </div>
      </div>
    </section>
  );
}
