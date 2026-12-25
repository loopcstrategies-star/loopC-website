"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/logo";
import { buttonClass } from "@/components/ui/button";
import { type MainNavEntry, getDemoCta, getLoginNav, mainNav } from "@/lib/navigation";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products") return pathname.startsWith("/products") || pathname === "/pricing";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M5.2 7.2a.75.75 0 0 1 1.06.02L10 11.1l3.74-3.88a.75.75 0 1 1 1.08 1.04l-4.28 4.44a.75.75 0 0 1-1.08 0L5.18 8.26a.75.75 0 0 1 .02-1.06Z" />
    </svg>
  );
}

function MegaPanel({ entry, id, onNavigate }: { entry: MainNavEntry; id: string; onNavigate: () => void }) {
  const columns = entry.columns ?? [];
  const wide = columns.length > 2;
  return (
    <div id={id} className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
    <div
      className={`rounded-xl border border-white/10 bg-[#0d1424] p-5 shadow-2xl shadow-black/50 ${
        wide ? "w-[min(56rem,calc(100vw-2rem))]" : "w-[min(44rem,calc(100vw-2rem))]"
      }`}
    >
      <div className={`grid gap-6 ${entry.feature ? "md:grid-cols-[1fr_15rem]" : ""}`}>
        <div className={`grid gap-6 ${wide ? "sm:grid-cols-2 lg:grid-cols-4" : columns.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">{column.title}</p>
              <ul
                className={`mt-2 ${
                  !wide && columns.length === 1 && column.links.length > 6 ? "grid gap-x-4 sm:grid-cols-2" : "space-y-0.5"
                }`}
              >
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="block rounded-lg px-2 py-2 transition-colors hover:bg-white/5 focus-visible:bg-white/5"
                    >
                      <span className="block text-sm font-medium text-white">{link.label}</span>
                      {link.description && !wide ? (
                        <span className="mt-0.5 block text-xs leading-snug text-slate-400">{link.description}</span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {entry.feature ? (
          <Link
            href={entry.feature.href}
            onClick={onNavigate}
            className="flex flex-col justify-between rounded-lg border border-[#087bff]/30 bg-gradient-to-br from-[#087bff]/15 to-[#00b9f1]/5 p-4 transition-colors hover:border-[#087bff]/60"
          >
            <span>
              <span className="block text-sm font-semibold text-white">{entry.feature.title}</span>
              <span className="mt-1.5 block text-xs leading-relaxed text-slate-300">{entry.feature.description}</span>
            </span>
            <span className="mt-4 text-xs font-semibold text-[#5cc8ff]">{entry.feature.cta} →</span>
          </Link>
        ) : null}
      </div>
      {entry.href ? (
        <div className="mt-4 border-t border-white/10 pt-3">
          <Link href={entry.href} onClick={onNavigate} className="px-2 text-xs font-semibold text-[#5cc8ff] hover:underline">
            View all {entry.label.toLowerCase()} →
          </Link>
        </div>
      ) : null}
    </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const cta = getDemoCta();
  const login = getLoginNav();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    function onPointer(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenMenu(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const trigger = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setOpenMenu(null);
  };

  const drawer = (
    <div
      id={panelId}
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[100] flex h-dvh flex-col bg-[var(--dark)] pt-[env(safe-area-inset-top)] text-white xl:hidden"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
        <Logo variant="footer" />
        <button
          ref={closeRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
          onClick={() => setOpen(false)}
        >
          <span className="sr-only">Close menu</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4" aria-label="Mobile">
        <Link
          href="/"
          className={`rounded-lg px-3 py-3 text-base ${pathname === "/" ? "font-semibold text-[#5cc8ff]" : "font-medium text-slate-100"}`}
          onClick={closeAll}
        >
          Home
        </Link>
        {mainNav.map((entry) => {
          const active = isActivePath(pathname, entry.href);
          if (!entry.columns) {
            return (
              <Link
                key={entry.href}
                href={entry.href}
                className={`rounded-lg px-3 py-3 text-base ${active ? "font-semibold text-[#5cc8ff]" : "font-medium text-slate-100"}`}
                onClick={closeAll}
              >
                {entry.label}
              </Link>
            );
          }
          const expanded = mobileSection === entry.label;
          const sectionId = `${panelId}-${entry.label}`;
          return (
            <div key={entry.href}>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={sectionId}
                onClick={() => setMobileSection(expanded ? null : entry.label)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base ${
                  active ? "font-semibold text-[#5cc8ff]" : "font-medium text-slate-100"
                }`}
              >
                {entry.label}
                <Chevron open={expanded} />
              </button>
              {expanded ? (
                <ul id={sectionId} className="mb-2 ml-3 space-y-0.5 border-l border-white/10 pl-3">
                  <li>
                    <Link href={entry.feature?.href ?? entry.href} onClick={closeAll} className="block rounded-md px-2 py-2 text-sm font-semibold text-white">
                      {entry.feature?.title ?? `All ${entry.label.toLowerCase()}`}
                    </Link>
                  </li>
                  {entry.columns.flatMap((column) => column.links).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={closeAll} className="block rounded-md px-2 py-2 text-sm text-slate-300">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
        <div className="mt-6 grid gap-2 border-t border-white/10 pt-6">
          <Link href={cta.href} onClick={closeAll} className={buttonClass("primary", "lg")}>
            {cta.label}
          </Link>
          <a href={login.href} onClick={closeAll} className={buttonClass("outline-dark", "lg")}>
            {login.label}
          </a>
        </div>
      </nav>
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "border-white/10 bg-[var(--dark)]/90 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "border-white/5 bg-[var(--dark)]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo variant="footer" className="shrink-0" />
        <nav ref={navRef} className="relative hidden items-center xl:flex" aria-label="Main">
          <ul className="flex items-center gap-1">
            {mainNav.map((entry) => {
              const active = isActivePath(pathname, entry.href);
              const linkClass = `inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm transition-colors ${
                active ? "font-semibold text-white" : "font-medium text-slate-300 hover:text-white"
              }`;
              if (!entry.columns) {
                return (
                  <li key={entry.href}>
                    <Link href={entry.href} className={linkClass} aria-current={active ? "page" : undefined}>
                      {entry.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = openMenu === entry.label;
              const menuId = `${panelId}-mega-${entry.label}`;
              return (
                <li
                  key={entry.href}
                  onMouseEnter={() => setOpenMenu(entry.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    className={linkClass}
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    onClick={() => setOpenMenu(isOpen ? null : entry.label)}
                  >
                    {entry.label}
                    <Chevron open={isOpen} />
                  </button>
                  {isOpen ? <MegaPanel entry={entry} id={menuId} onNavigate={closeAll} /> : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={login.href}
            className="hidden h-10 items-center rounded-md px-3 text-sm font-medium text-slate-300 transition-colors hover:text-white xl:inline-flex"
          >
            {login.label}
          </a>
          <Link href={cta.href} className={buttonClass("primary", "sm", "hidden sm:inline-flex")}>
            {cta.label}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:bg-white/10 xl:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && mounted ? createPortal(drawer, document.body) : null}
    </header>
  );
}
