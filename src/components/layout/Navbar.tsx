"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

import { SITE_NAME_SHORT } from "@/lib/site";

const NAV_LINKS = [
  { href: "/programs", label: "Programs" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

function linkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    queueMicrotask(() => {
      setOpen(false);
    });
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setPastHero(y > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeOnDesktop);
    return () => mq.removeEventListener("change", closeOnDesktop);
  }, []);

  const heroNav = isHome && !pastHero;
  const barClass = [
    "navbar-bar",
    heroNav ? "navbar-bar--hero" : "navbar-bar--page",
    scrolled ? "navbar-bar--scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className="navbar-header fixed top-0 left-0 z-50 w-full" style={{ transform: "translateZ(0)" }}>
        <div className={barClass}>
          <div className="navbar-inner">
            <Link href="/" className="navbar-brand" onClick={close}>
              <Image
                src="/genez1.png?v=2"
                alt="GeneZ logo"
                width={52}
                height={52}
                className="navbar-brand-logo"
                priority
              />
              <span className="navbar-brand-label">
                <span className="navbar-brand-name">{SITE_NAME_SHORT}</span>
                <span className="navbar-brand-suffix">Learnings</span>
              </span>
            </Link>

            <nav className="navbar-nav" aria-label="Main">
              {NAV_LINKS.map(({ href, label }) => {
                const active = linkActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`nav-link ${active ? "nav-link--active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              className="navbar-menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`navbar-overlay fixed inset-0 z-[45] ${open ? "navbar-overlay--open" : ""}`}
        aria-hidden={!open}
        onClick={close}
      />

      <div
        id="mobile-menu"
        className={`navbar-mobile ${barClass} fixed top-[var(--navbar-menu-top)] z-[50] ${
          open ? "navbar-mobile--open" : ""
        }`}
        aria-hidden={!open}
      >
        <nav className="navbar-mobile-nav" aria-label="Mobile">
          {NAV_LINKS.map(({ href, label }) => {
            const active = linkActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link-mobile ${active ? "nav-link-mobile--active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={close}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {!isHome && <div className="navbar-page-spacer" aria-hidden />}
    </>
  );
}
