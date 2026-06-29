"use client";

import { useState, useEffect } from "react";
import { Logo } from "@/components/ui/Logo";

const NAV_ITEMS = [
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#process", label: "Process" },
  { href: "#why", label: "Why FlowOps" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"sticky top-0 z-30 w-full border-b transition " + (scrolled ? "border-ink-200 bg-white/85 backdrop-blur-md" : "border-transparent bg-white/0")}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo
          href="#top"
          size="sm"
          priority
          showText={false}
          className="shrink-0 max-sm:[&_img]:!h-9 md:[&_img]:!h-11 md:[&_img]:!max-w-[200px]"
        />

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-ink-600 transition hover:text-ink-900">{item.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="mailto:flowopsystems@gmail.com" className="hidden text-sm font-medium text-ink-600 transition hover:text-ink-900 md:inline">flowopsystems@gmail.com</a>
          <a href="#contact" className="hidden rounded-lg bg-royal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-royal-800 sm:inline-flex">Get Started</a>
          <button type="button" aria-label="Toggle menu" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-700 hover:bg-ink-100 md:hidden" onClick={() => setOpen((v) => !v)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-200 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100">{item.label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-royal-700 px-4 py-2.5 text-center text-sm font-semibold text-white">Get Started</a>
          </div>
        </div>
      )}
    </header>
  );
}
