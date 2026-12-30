import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE_CONFIG } from "../data/portfolio";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isStuck, setIsStuck] = useState(false);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);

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

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header-shell ${isStuck ? "is-stuck" : ""}`}
    >
      <div className="site-header-bar">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
          <a
            href="#home"
            aria-label={`${SITE_CONFIG.fullName} — Back to top`}
            className="text-xl font-black tracking-[-0.06em] text-[#111111] transition-opacity hover:opacity-70"
          >
            {SITE_CONFIG.brand}
          </a>

          <nav
            aria-label="Primary navigation"
            className="nav-scrollspy hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : "false"}
                  className={`relative py-1 text-[13px] tracking-[0.01em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-[#111111] after:transition-transform after:duration-200 ${
                    isActive
                      ? "target-current font-semibold text-[#111111] after:scale-x-100"
                      : "text-[#737373] after:scale-x-0 hover:text-[#111111]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E5E5] text-[#111111] transition-colors hover:border-[#111111] lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#E5E5E5] bg-white lg:hidden"
            >
              <ul className="mx-auto flex max-w-7xl flex-col divide-y divide-[#E5E5E5] px-6 sm:px-8">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? "true" : "false"}
                        className={`flex items-center justify-between py-4 text-sm tracking-[0.01em] transition-colors ${
                          isActive
                            ? "font-semibold text-[#111111]"
                            : "text-[#737373] hover:text-[#111111]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span
                          className={`h-1.5 w-1.5 ${
                            isActive ? "bg-[#111111]" : "bg-transparent"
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
