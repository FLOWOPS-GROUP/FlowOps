import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink-200 bg-ink-900 text-ink-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo
            href="/"
            size="md"
            showText={false}
            className="[&_img]:!h-12 [&_img]:!max-w-[240px]"
          />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-400">We help businesses automate operations, build custom software, and grow through technology. From idea to deployment - engineered.</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Services</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Custom Software</li>
            <li>Business Websites</li>
            <li>Process Automation</li>
            <li>AI Automation</li>
            <li>Cloud Solutions</li>
            <li>Data Analytics</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="mailto:flowopsystems@gmail.com" className="hover:text-white">flowopsystems@gmail.com</a></li>
            <li><a href="tel:+2547936388107" className="hover:text-white">07936388107</a></li>
            <li><a href="https://flow-ops-systems.vercel.app/" className="hover:text-white" target="_blank" rel="noreferrer">flow-ops-systems.vercel.app</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink-500 sm:flex-row sm:px-6 lg:px-8">
          <span>{"© " + year + " FlowOps Systems. All rights reserved."}</span>
          <span>Engineered for business growth.</span>
        </div>
      </div>
    </footer>
  );
}
