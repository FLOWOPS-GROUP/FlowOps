const SERVICES = [
  { title: "Custom Software Development", description: "Purpose-built desktop, web, and backend systems engineered around your operations.", icon: "code" },
  { title: "Business Websites", description: "High-performance marketing sites and landing pages that convert visitors into enquiries.", icon: "globe" },
  { title: "Web Applications", description: "Customer portals, internal tools, dashboards - secure, fast, and built to scale.", icon: "layers" },
  { title: "Process Automation", description: "Eliminate repetitive manual work. Automate approvals, reporting, billing, and workflows.", icon: "cog" },
  { title: "AI Automation", description: "Practical AI for real businesses - assistants, document processing, intelligent routing.", icon: "spark" },
  { title: "Cloud Solutions", description: "Migration, hosting, and cloud-native architecture on platforms that fit your workload.", icon: "cloud" },
  { title: "Data Analytics", description: "Dashboards and reporting that turn your operational data into decisions you can act on.", icon: "chart" },
  { title: "System Integrations", description: "Make your tools talk to each other. CRMs, ERPs, payments, mobile money, APIs.", icon: "plug" },
  { title: "IT Consulting", description: "Strategic guidance on technology choices, architecture, and digital roadmaps.", icon: "compass" },
  { title: "Digital Transformation", description: "End-to-end programmes that move your organisation to modern, digital-first workflows.", icon: "rocket" },
];

function ServiceIcon({ name }: { name: string }) {
  const p = { xmlns: "http://www.w3.org/2000/svg", width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "code": return <svg {...p}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>;
    case "globe": return <svg {...p}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
    case "layers": return <svg {...p}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>;
    case "cog": return <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" /></svg>;
    case "spark": return <svg {...p}><path d="M12 2v6M12 16v6M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M2 12h6M16 12h6M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24" /></svg>;
    case "cloud": return <svg {...p}><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>;
    case "chart": return <svg {...p}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>;
    case "plug": return <svg {...p}><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" /></svg>;
    case "compass": return <svg {...p}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>;
    case "rocket": return <svg {...p}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>;
    default: return null;
  }
}

export function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bright-700">What we do</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">End-to-end technology services</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">From the first conversation to deployment and beyond - FlowOps delivers the full stack your business needs to operate better and grow faster.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.title} className="group rounded-xl border border-ink-200 bg-white p-6 shadow-sm transition hover:border-bright-500/40 hover:shadow-md">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-royal-700/10 to-bright-500/10 text-bright-700 ring-1 ring-bright-500/15">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
