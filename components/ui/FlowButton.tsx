"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/util";

type FlowButtonVariant = "light" | "dark";
type FlowButtonSize = "md" | "sm";

type FlowButtonProps = {
  text?: string;
  href?: string;
  variant?: FlowButtonVariant;
  size?: FlowButtonSize;
  className?: string;
} & Omit<
  React.ComponentPropsWithoutRef<"a">,
  "className" | "href"
>;

/*
 * FlowButton — pill yang saat hover mengembang menjadi
 * rounded box dengan lingkaran fill dari tengah, teks
 * bergeser, dan panah kiri masuk / panah kanan keluar.
 *
 * variant "light": untuk permukaan terang (fill gelap).
 * variant "dark" : untuk permukaan gelap (fill terang).
 */

const VARIANTS: Record<
  FlowButtonVariant,
  {
    box: string;
    arrow: string;
    circle: string;
  }
> = {
  light: {
    box: "border-[#333333]/40 bg-transparent text-[#111111] hover:border-transparent hover:text-white",
    arrow:
      "stroke-[#111111] group-hover:stroke-white",
    circle: "bg-[#111111]",
  },
  dark: {
    box: "border-white/30 bg-transparent text-zinc-100 hover:border-transparent hover:text-[#111111]",
    arrow:
      "stroke-zinc-100 group-hover:stroke-[#111111]",
    circle: "bg-[#fafafa]",
  },
};

const SIZES: Record<FlowButtonSize, string> = {
  md: "px-8 py-3 text-sm",
  sm: "px-6 py-2.5 text-[10px] tracking-[0.3em] uppercase",
};

export function FlowButton({
  text = "Modern Button",
  href,
  variant = "light",
  size = "md",
  className,
  ...rest
}: FlowButtonProps) {
  const styles = VARIANTS[variant];

  const inner = (
    <>
      {/* Left arrow — masuk dari kiri saat hover */}

      <ArrowRight
        className={cn(
          "absolute left-[-25%] z-[9] h-4 w-4 fill-none transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:left-4",
          styles.arrow
        )}
      />

      {/* Text */}

      <span className="relative z-[1] -translate-x-3 transition-all duration-[800ms] ease-out group-hover:translate-x-3">
        {text}
      </span>

      {/* Circle — mengembang dari tengah saat hover */}

      <span
        className={cn(
          "absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[50%] opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:h-[220px] group-hover:w-[220px] group-hover:opacity-100",
          styles.circle
        )}
      />

      {/* Right arrow — keluar ke kanan saat hover */}

      <ArrowRight
        className={cn(
          "absolute right-4 z-[9] h-4 w-4 fill-none transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:right-[-25%]",
          styles.arrow
        )}
      />
    </>
  );

  const baseClassName = cn(
    "group relative flex cursor-pointer items-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] font-semibold transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500/60",
    SIZES[size],
    styles.box,
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={baseClassName}
        {...rest}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={baseClassName}
      {...(rest as React.ComponentPropsWithoutRef<"button">)}
    >
      {inner}
    </button>
  );
}

export default FlowButton;
