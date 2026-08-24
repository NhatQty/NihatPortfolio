"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ChartCandlestick,
  Folder,
  Home,
  Layers,
  User,
} from "lucide-react";

import { cn } from "@/lib/util";
import BottomNavBar from "@/components/ui/bottom-nav-bar";

const navItems = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Tech Stack", href: "#tech-stack", icon: Layers },
  { label: "Projects", href: "#projects", icon: Folder },
  { label: "Trading Lab", href: "#trading-lab", icon: ChartCandlestick },
  { label: "Certificates", href: "#certificates", icon: Award },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  /*
   * Lock ketika smooth scroll sedang berjalan
   */
  const isNavigating = useRef(false);

  const navigationTimeout = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);

  /* =====================================================
     ACTIVE SECTION OBSERVER
  ====================================================== */

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(
        (section): section is Element => section !== null
      );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isNavigating.current) return;

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(
            visibleSections[0].target.id
          );
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  /* =====================================================
     CLEANUP
  ====================================================== */

  useEffect(() => {
    return () => {
      if (navigationTimeout.current) {
        clearTimeout(navigationTimeout.current);
      }
    };
  }, []);

  /* =====================================================
     NAVIGATION
  ====================================================== */

  const navigateToHref = (href: string) => {
    const target =
      document.querySelector(href);

    if (!target) return;

    const id = href.replace("#", "");

    /*
     * Active state langsung berubah
     */
    setActiveSection(id);

    /*
     * Lock observer sementara smooth scroll
     * sedang berjalan
     */
    isNavigating.current = true;

    if (navigationTimeout.current) {
      clearTimeout(navigationTimeout.current);
    }

    navigationTimeout.current = setTimeout(() => {
      isNavigating.current = false;
    }, 900);

    /*
     * Smooth scroll
     */
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    /*
     * Update URL
     */
    window.history.replaceState(
      null,
      "",
      href
    );
  };

  return (
    <>
      {/* =====================================================
          DESKTOP — PILL NAVBAR (gaya BottomNavBar)
      ====================================================== */}

      <header
        className="
          pointer-events-none
          fixed
          inset-x-0
          top-4
          z-[100]
          flex
          justify-center
        "
      >
        <motion.nav
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 26,
          }}
          aria-label="Site navigation"
          className="
            pointer-events-auto
            hidden
            h-[52px]
            items-center
            space-x-1
            rounded-full
            border
            border-border
            bg-card
            p-2
            shadow-xl
            lg:flex
          "
        >
          {navItems.map((item) => {
            const id = item.href.replace("#", "");

            const isActive =
              activeSection === id;

            return (
              <motion.button
                key={item.href}
                type="button"
                onClick={() =>
                  navigateToHref(item.href)
                }
                whileTap={{ scale: 0.97 }}
                aria-label={item.label}
                title={item.label}
                className={cn(
                  "relative flex h-10 items-center gap-0 rounded-full px-3 py-2 transition-colors duration-200 focus:outline-none focus-visible:ring-0",
                  isActive
                    ? "gap-2 bg-primary/15 text-primary"
                    : "bg-transparent text-muted-foreground hover:bg-muted"
                )}
              >
                <item.icon
                  size={22}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-colors duration-200"
                />

                {/* LABEL — melebar saat item aktif */}

                <motion.div
                  initial={false}
                  animate={{
                    width: isActive ? "80px" : "0px",
                    opacity: isActive ? 1 : 0,
                    marginLeft: isActive ? "8px" : "0px",
                  }}
                  transition={{
                    width: { type: "spring", stiffness: 350, damping: 32 },
                    opacity: { duration: 0.19 },
                    marginLeft: { duration: 0.19 },
                  }}
                  className="flex max-w-[80px] items-center overflow-hidden"
                >
                  <span
                    className={cn(
                      "select-none overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium leading-[1.9]",
                      isActive ? "text-primary" : "opacity-0"
                    )}
                    title={item.label}
                  >
                    {item.label}
                  </span>
                </motion.div>
              </motion.button>
            );
          })}
        </motion.nav>
      </header>

      {/* =====================================================
          MOBILE NAVIGATION — BottomNavBar (shadcn style)
      ====================================================== */}

      <BottomNavBar
        className="z-[100] lg:hidden"
        stickyBottom={true}
        items={navItems.map(({ label, icon }) => ({
          label,
          icon,
        }))}
        activeIndex={navItems.findIndex(
          (item) => item.href === `#${activeSection}`
        )}
        onSelect={(index) =>
          navigateToHref(navItems[index].href)
        }
      />
    </>
  );
}
