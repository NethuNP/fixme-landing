"use client";

import { useEffect, useState } from "react";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { LINKS } from "@/lib/links";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#business", label: "For business" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="container header-row">
        <a href="/" className="brand" aria-label="FixMe home">
          <span className="brand-mark">
            <img src="/logo-mark.png" alt="" width={22} height={24} />
          </span>
          <span className="brand-name">FixMe</span>
        </a>

        <nav className="header-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href={LINKS.track} className="nav-muted" onClick={() => setOpen(false)}>
            Track a job
          </a>
          <a href="/signup" className="nav-signup" onClick={() => setOpen(false)}>
            Sign up
          </a>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <a href={LINKS.request} className="btn btn-primary btn-sm">
            Request a job
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
