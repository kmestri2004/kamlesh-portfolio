import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE_CONFIG } from "../data/portfolio";
import { CloseIcon, MenuIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isStuck, setIsStuck] = useState(false);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);
  const mobileNavRef = useRef(null);

  const scrollToSection = useCallback(
    (href, { instant = false, updateHistory = true } = {}) => {
      const id = href?.startsWith("#") ? href.slice(1) : "";
      if (!id) return false;

      const target = document.getElementById(id);
      if (!target) return false;

      const headerHeight =
        headerRef.current?.getBoundingClientRect().height || 72;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerHeight
      );
      const prefersReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.scrollTo({
        top: targetTop,
        behavior: instant || prefersReducedMotion ? "auto" : "smooth",
      });

      setActiveHref(`#${id}`);

      if (updateHistory && window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `#${id}`);
      }

      if (typeof target.focus === "function") {
        target.focus({ preventScroll: true });
      }

      return true;
    },
    []
  );

  const handleNavClick = useCallback(
    (event, href, closeMobileMenu = false) => {
      const id = href?.startsWith("#") ? href.slice(1) : "";
      if (!id || !document.getElementById(id)) return;

      event.preventDefault();

      if (closeMobileMenu) {
        setMenuOpen(false);
        // Wait a frame so the drawer starts closing without affecting scroll math
        window.requestAnimationFrame(() => {
          scrollToSection(href);
        });
      } else {
        scrollToSection(href);
      }
    },
    [scrollToSection]
  );

  useEffect(() => {
    // Fallback for scroll-state(stuck: top) in browsers without CSS scroll-state queries
    const onScroll = () => {
      setIsStuck(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Restore section position reliably when refreshing on a hash URL or using Back/Forward
    const handleHashNavigation = () => {
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        scrollToSection(hash, { instant: true, updateHistory: false });
      }
    };

    if (window.location.hash && window.location.hash.length > 1) {
      const raf = window.requestAnimationFrame(() => {
        scrollToSection(window.location.hash, {
          instant: true,
          updateHistory: false,
        });
      });
      window.addEventListener("hashchange", handleHashNavigation);
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("hashchange", handleHashNavigation);
      };
    }

    window.addEventListener("hashchange", handleHashNavigation);
    return () => window.removeEventListener("hashchange", handleHashNavigation);
  }, [scrollToSection]);

  useEffect(() => {
    // Scrollspy state synced for aria-current + fallback styling
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const supportsNative =
      typeof CSS !== "undefined" &&
      CSS.supports &&
      CSS.supports("scroll-target-group: auto");

    if (supportsNative) {
      const syncAria = () => {
        const current = document.querySelector(".nav-scrollspy a:target-current");
        if (current) {
          const href = current.getAttribute("href");
          if (href) setActiveHref(href);
        }
      };
      syncAria();
      document.addEventListener("scrollend", syncAria);
      window.addEventListener("scroll", syncAria, { passive: true });
      return () => {
        document.removeEventListener("scrollend", syncAria);
        window.removeEventListener("scroll", syncAria);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    const handleBottomCheck = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveHref(`#${sectionIds[sectionIds.length - 1]}`);
      } else if (window.scrollY < 100) {
        setActiveHref(`#${sectionIds[0]}`);
      }
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleBottomCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleBottomCheck);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      const clickedToggle = menuButtonRef.current?.contains(event.target);
      const clickedMenu = mobileNavRef.current?.contains(event.target);
      if (!clickedToggle && !clickedMenu) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header-shell ${isStuck ? "is-stuck" : ""}`}
    >
      <div className="site-header-bar relative">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, "#home", menuOpen)}
            aria-label={`${SITE_CONFIG.fullName} — Back to top`}
            className="text-xl font-black tracking-[-0.06em] text-ink transition-opacity hover:opacity-70"
          >
            {SITE_CONFIG.brand}
          </a>

          <div className="flex items-center gap-2 sm:gap-3 lg:gap-7">
            <nav
              aria-label="Primary navigation"
              className="nav-scrollspy hidden items-center gap-6 lg:flex xl:gap-8"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.href)}
                    aria-current={isActive ? "true" : "false"}
                    className={`relative py-1 text-[13px] tracking-[0.01em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-200 ${
                      isActive
                        ? "target-current font-semibold text-ink after:scale-x-100"
                        : "text-muted after:scale-x-0 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <ThemeToggle />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-line bg-card text-ink transition-colors hover:border-accent lg:hidden"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              ref={mobileNavRef}
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 border-t border-b border-line bg-canvas shadow-lg lg:hidden"
            >
              <ul className="mx-auto flex max-w-7xl flex-col divide-y divide-line px-4 sm:px-8">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => handleNavClick(event, link.href, true)}
                        aria-current={isActive ? "true" : "false"}
                        className={`flex items-center justify-between py-4 text-sm tracking-[0.01em] transition-colors ${
                          isActive
                            ? "font-semibold text-ink"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span
                          className={`h-1.5 w-1.5 ${
                            isActive ? "bg-accent" : "bg-transparent"
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
