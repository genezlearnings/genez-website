"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { SITE_NAME_SHORT } from "@/lib/site";
import Image from "next/image";

const MotionLink = motion(Link);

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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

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

  // Switch navbar styling from "top" to "scrolled" for premium readability.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 12);
    };
    onScroll(); // set initial state
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full" style={{ transform: "translateZ(0)" }}>
        <div className="navbar relative backdrop-blur-md transition-all duration-300 ease-in-out will-change-[backdrop-filter] transform-gpu">
          <div
            className={`mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-black/[0.08] to-transparent transition-opacity duration-300 ${
              scrolled ? "opacity-80" : "opacity-100"
            }`}
            aria-hidden
          />
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <MotionLink
              href="/"
              className="group flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-white transition-all duration-300 ease-in-out"
              onClick={close}
              whileHover={reduce ? undefined : { scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <span className="flex h-11 w-11 items-center justify-center">
                <Image
                  src="/genez1.png"
                  alt="GeneZ logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto object-contain transition-transform duration-300 ease-in-out group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_10px_rgba(74, 15, 94, 0.18)]"
                  priority
                />
              </span>
              <span className="flex items-baseline gap-1" style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
                <span className="text-[#0F172A]">
                  {SITE_NAME_SHORT}
                </span>
                <span className="font-medium text-black">
                  {" "}
                  Learnings
                </span>
              </span>
            </MotionLink>

            <div className="hidden items-center gap-4 md:flex">
              <nav className="flex items-center gap-8" aria-label="Main">
                {NAV_LINKS.map(({ href, label }) => {
                  const active = linkActive(pathname, href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`relative text-sm font-medium ${
                        active
                          ? "text-[var(--primary)] font-semibold"
                          : "text-[var(--text-color)]"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {label}
                      {active && (
                        <span className="absolute -bottom-[1px] left-0 right-0 h-0.5 bg-[var(--primary)]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 md:hidden">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-800 transition-colors hover:bg-gray-50"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[45] bg-black/35 backdrop-blur-sm transition-opacity duration-200 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ top: "4rem" }}
        aria-hidden={!open}
        onClick={close}
      />

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-16 z-[50] flex flex-col border-t border-[rgba(0,0,0,0.06)] bg-white/95 backdrop-blur-2xl transition-[transform,opacity] duration-200 ease-out md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-4" aria-label="Mobile">
          {NAV_LINKS.map(({ href, label }) => {
            const active = linkActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative px-4 py-3.5 text-base font-medium ${
                  active
                    ? "text-[var(--primary)] font-semibold"
                    : "text-[var(--text-color)]"
                }`}
                aria-current={active ? "page" : undefined}
                onClick={close}
              >
                {label}
                {active && (
                  <span className="absolute bottom-3 left-4 right-4 h-0.5 bg-[var(--primary)]" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-gray-200 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]" />
      </div>

      {/* Spacer to prevent fixed navbar from covering page content */}
      <div className="h-16" aria-hidden />

    </>
  );
}

