/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const firstFocusableRef = useRef<HTMLAnchorElement>(null);
  const lastFocusableRef = useRef<HTMLAnchorElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      firstFocusableRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      hamburgerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsMenuOpen(false);
      return;
    }

    if (e.key === "Tab") {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusableRef.current) {
          e.preventDefault();
          lastFocusableRef.current?.focus();
        }
      } else {
        if (document.activeElement === lastFocusableRef.current) {
          e.preventDefault();
          firstFocusableRef.current?.focus();
        }
      }
    }
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const navSections = siteConfig.sections;
  const whatsappLabel = siteConfig.navigation?.whatsappLabel || "WhatsApp";
  const whatsappNumber = siteConfig.contact?.phone?.replace(/\D/g, "");
  if (!whatsappNumber) return null;

  const headerBgClass = "bg-black/60 backdrop-blur-md border-b border-white/10";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 ${headerBgClass}`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div
          className={`flex items-center justify-between px-4 lg:px-4 transition-all duration-300 ease-out ${
            isScrolled ? "py-1" : "pt-2 py-2"
          }`}
        >
          <Link
            href="/"
            className={`relative flex-shrink-0 transition-all duration-300 ease-out ${
              isScrolled ? "w-32 h-10 sm:w-36 sm:h-12 md:w-72 md:h-18" : "w-46 h-14 sm:w-44 sm:h-14 md:w-94 md:h-24"
            }`}
            aria-label="B&L Hunter Douglas - Inicio"
          >
            <img
              src="/logo.webp"
              alt={siteConfig.brand.name}
              className="w-full h-full object-contain object-left"
            />
          </Link>

          <div className="flex items-center gap-2 lg:gap-4">
            {/* Desktop Navigation - visible on md+ */}
            <nav
              className="hidden md:flex flex-wrap items-center gap-3 lg:gap-4"
              aria-label="Main"
            >
              <ul className="flex flex-wrap items-center gap-2 lg:gap-3">
                {navSections.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`#${section.id}`}
                      className={`bg-white/10 border border-white/25 backdrop-blur-sm rounded-md !no-underline hover:!no-underline hover:text-white hover:bg-white/15 hover:border-white/40 hover:rounded-full transition-all duration-300 ease-out ${
                        isScrolled
                          ? "px-3 lg:px-4 py-1.5 text-sm lg:text-base"
                          : "px-4 lg:px-5 py-2 text-base lg:text-lg"
                      } !text-white`}
                    >
                      {section.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex !no-underline hover:!no-underline"
                aria-label={whatsappLabel}
              >
                <Button
                  variant="secondary"
                  className={`bg-white/10 backdrop-blur-md border border-white/25 !text-white rounded-lg transition-all duration-300 ease-out hover:bg-white hover:text-black hover:scale-[1.02] md:!min-h-0 md:!h-auto ${
                    isScrolled ? "text-xs py-1 px-4" : "text-sm py-2 px-6"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="mr-2"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {whatsappLabel}
                </Button>
              </a>
            </nav>

            {/* Mobile hamburger - hidden on md+ */}
            <button
              ref={hamburgerRef}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-md bg-white/10 border border-white/25 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Menu - hidden on md+ */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-md"
          style={{ paddingTop: "calc(env(safe-area-inset-top) + 64px)" }}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <nav className="flex flex-col h-full px-4" aria-label="Menú móvil">
            <ul className="flex flex-col gap-2">
              {navSections.map((section, index) => (
                <li key={section.id}>
                  <a
                    ref={index === 0 ? firstFocusableRef : index === navSections.length - 1 ? lastFocusableRef : undefined}
                    href={`#${section.id}`}
                    onClick={closeMenu}
                    className="flex w-full items-center px-4 py-4 min-h-11 text-lg !text-white/90 hover:!text-white hover:bg-white/10 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pb-8" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full px-4 py-4 min-h-11 bg-white text-black rounded-lg font-medium transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label={whatsappLabel}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {whatsappLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
