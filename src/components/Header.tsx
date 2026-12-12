"use client";

import { cn } from "@/lib/utils";
import { navigationItems } from "@/data/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FunctionComponent, useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark";
import { DarkModeToggle } from "./DarkModeToggle";

export const Navbar: FunctionComponent = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeDialogButtonRef = useRef<HTMLButtonElement>(null);
  const lastMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    if (menuOpen) {
      wasOpenRef.current = true;
      requestAnimationFrame(() => {
        closeDialogButtonRef.current?.focus();
      });
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus({ preventScroll: true });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!menuOpen) return;
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const first = closeDialogButtonRef.current;
        const last = lastMobileLinkRef.current;
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-paper border-b border-rule">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Naufal Farras home"
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-paper-2 transition-colors"
          >
            <BrandMark className="w-8 h-8" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-2"
          >
            {navigationItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.openInNewTab ? "_blank" : undefined}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "min-h-[44px] px-3 inline-flex items-center text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                    active
                      ? "border-signal text-ink"
                      : "border-transparent text-muted-foreground hover:text-ink"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="ml-2 pl-2 border-l border-rule">
              <DarkModeToggle />
            </div>
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <DarkModeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-transparent text-ink hover:border-rule-2 hover:bg-paper-2 transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden bg-paper px-6 py-4 overflow-y-auto flex flex-col"
        >
          <div className="h-12 flex items-center justify-between border-b border-rule pb-4 mb-6">
            <span className="font-display text-lg font-semibold text-ink">
              Menu
            </span>
            <button
              ref={closeDialogButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-rule-2 text-ink hover:border-ink hover:bg-paper-2 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation links"
            className="flex flex-col divide-y divide-rule border-y border-rule"
          >
            {navigationItems.map((item, idx) => {
              const active = isActive(item.href);
              const refProp =
                idx === navigationItems.length - 1
                  ? { ref: lastMobileLinkRef }
                  : {};
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.openInNewTab ? "_blank" : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  {...refProp}
                  className={cn(
                    "min-h-[56px] py-4 flex items-center justify-between font-display text-3xl transition-colors",
                    active ? "text-ink" : "text-muted-foreground hover:text-ink"
                  )}
                >
                  <span>{item.name}</span>
                  {active && (
                    <span className="text-sm font-sans text-signal font-medium">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
};

export const Header = Navbar;
