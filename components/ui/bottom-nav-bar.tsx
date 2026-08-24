"use client";

import { useState } from "react";

import { motion } from "framer-motion";
import {
  Award,
  ChartCandlestick,
  Folder,
  Home,
  Layers,
  User,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/util";

const defaultNavItems: { label: string; icon: LucideIcon }[] = [
  { label: "Home", icon: Home },
  { label: "About", icon: User },
  { label: "Tech Stack", icon: Layers },
  { label: "Projects", icon: Folder },
  { label: "Trading Lab", icon: ChartCandlestick },
  { label: "Certificates", icon: Award },
];

const MOBILE_LABEL_WIDTH = 72;

export type BottomNavItem = {
  label: string;
  icon: LucideIcon;
};

type BottomNavBarProps = {
  className?: string;
  /** Item navigasi; default memakai section portfolio */
  items?: BottomNavItem[];
  /** Index aktif terkontrol (dari scroll observer). undefined = uncontrolled */
  activeIndex?: number;
  /** Index awal saat uncontrolled */
  defaultIndex?: number;
  /** Dipanggil saat item diklik */
  onSelect?: (index: number) => void;
  stickyBottom?: boolean;
};

export function BottomNavBar({
  className,
  items = defaultNavItems,
  activeIndex,
  defaultIndex = 0,
  onSelect,
  stickyBottom = false,
}: BottomNavBarProps) {
  const [internalIndex, setInternalIndex] =
    useState(defaultIndex);

  const currentIndex =
    activeIndex !== undefined ? activeIndex : internalIndex;

  const handleSelect = (index: number) => {
    if (activeIndex === undefined) setInternalIndex(index);
    onSelect?.(index);
  };

  return (
    <motion.nav
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      role="navigation"
      aria-label="Bottom Navigation"
      className={cn(
        "bg-card dark:bg-card border border-border dark:border-sidebar-border rounded-full flex items-center p-2 shadow-xl space-x-1 min-w-[320px] max-w-[95vw] h-[52px]",
        stickyBottom && "fixed inset-x-0 bottom-4 mx-auto z-20 w-fit",
        className,
      )}
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const isActive = currentIndex === idx;

        return (
          <motion.button
            key={item.label}
            whileTap={{ scale: 0.97 }}
            className={cn(
              "flex items-center gap-0 px-3 py-2 rounded-full transition-colors duration-200 relative h-10 min-w-[44px] min-h-[40px] max-h-[44px]",
              isActive
                ? "bg-primary/10 dark:bg-primary/15 text-primary dark:text-primary gap-2"
                : "bg-transparent text-muted-foreground dark:text-muted-foreground hover:bg-muted dark:hover:bg-muted",
              "focus:outline-none focus-visible:ring-0",
            )}
            onClick={() => handleSelect(idx)}
            aria-label={item.label}
            title={item.label}
            type="button"
          >
            <Icon
              size={22}
              strokeWidth={2}
              aria-hidden
              className="transition-colors duration-200"
            />

            <motion.div
              initial={false}
              animate={{
                width: isActive ? `${MOBILE_LABEL_WIDTH}px` : "0px",
                opacity: isActive ? 1 : 0,
                marginLeft: isActive ? "8px" : "0px",
              }}
              transition={{
                width: { type: "spring", stiffness: 350, damping: 32 },
                opacity: { duration: 0.19 },
                marginLeft: { duration: 0.19 },
              }}
              className={cn("overflow-hidden flex items-center max-w-[72px]")}
            >
              <span
                className={cn(
                  "font-medium text-xs whitespace-nowrap select-none transition-opacity duration-200 overflow-hidden text-ellipsis text-[clamp(0.625rem,0.5263rem+0.5263vw,1rem)] leading-[1.9]",
                  isActive ? "text-primary dark:text-primary" : "opacity-0",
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
  );
}

export default BottomNavBar;
