"use client";

import React from "react";

import FlowButton from "@/components/ui/FlowButton";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/",
    slug: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    slug: "linkedin",
  },
  {
    label: "Telegram",
    href: "https://t.me/",
    slug: "telegram",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/nhat.uiel",
    slug: "instagram",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/6281337488085",
    slug: "whatsapp",
  },
];

/*
 * Footer bergaya "Footer 2" (React Bits Pro): layout centered,
 * curved SVG overlays sebagai motif lengkung, social icons,
 * dan image background yang di-redupkan.
 */

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="
        relative
        overflow-hidden
        border-t
        border-white/10
        bg-black
      "
    >
      {/* =====================================================
          IMAGE BACKGROUND
      ===================================================== */}

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src="/projects/portfolio.svg"
          alt=""
          className="
            h-full
            w-full
            object-cover
            opacity-[0.14]
            grayscale
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-black
            via-black/30
            to-black
          "
        />
      </div>


      {/* =====================================================
          CURVED SVG OVERLAYS
      ===================================================== */}

      <svg
        aria-hidden
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        fill="none"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[420px]
          w-[160%]
          -translate-x-1/2
          -translate-y-1/2
        "
      >
        <path
          d="M-100 250 Q 720 -50 1540 250"
          stroke="rgba(255,255,255,0.07)"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M-100 290 Q 720 0 1540 290"
          stroke="rgba(52,211,153,0.18)"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M-100 330 Q 720 40 1540 330"
          stroke="rgba(255,255,255,0.04)"
          vectorEffect="non-scaling-stroke"
        />
      </svg>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          max-w-3xl
          flex-col
          items-center
          px-6
          pb-16
          pt-24
          text-center
          md:pb-20
          md:pt-32
        "
      >

        {/* BRAND */}

        <span className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="text-emerald-400">✦</span>
          Nihat
        </span>


        {/* EMAIL CTA */}

        <p
          className="
            mt-12
            text-[11px]
            font-medium
            uppercase
            tracking-[0.35em]
            text-emerald-400
          "
        >
          Get in Touch
        </p>

        <a
          href="mailto:nihatulil@gmail.com"
          className="
            mt-5
            break-all
            text-4xl
            font-semibold
            tracking-tight
            text-white
            transition-colors
            duration-300
            hover:text-emerald-400
            md:text-6xl
          "
        >
          nihatulil@gmail.com
        </a>

        <p
          className="
            mt-6
            max-w-md
            text-sm
            leading-relaxed
            text-zinc-400
          "
        >
          Data Science student exploring data, quantitative
          trading, programming, and modern technology.
        </p>


        {/* SOCIAL ICONS */}

        <div className="mt-10 flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="
                group
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-white/15
                transition-colors
                duration-300
                hover:border-emerald-400/50
                hover:bg-emerald-400/5
              "
            >
              <span
                aria-hidden
                className="
                  block
                  h-[18px]
                  w-[18px]
                  bg-zinc-400
                  transition-colors
                  duration-300
                  group-hover:bg-emerald-400
                "
                style={
                  {
                    maskImage: `url(https://cdn.simpleicons.org/${social.slug})`,
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                    WebkitMaskImage: `url(https://cdn.simpleicons.org/${social.slug})`,
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                  } as React.CSSProperties
                }
              />
            </a>
          ))}
        </div>


        {/* BOTTOM BAR */}

        <div
          className="
            mt-20
            flex
            w-full
            flex-col
            items-center
            justify-between
            gap-6
            border-t
            border-white/10
            pt-8
            md:flex-row
          "
        >

          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Muhammad Nihat Ulil
            Amri. All rights reserved.
          </p>

          <FlowButton
            variant="dark"
            size="sm"
            text="Back to Top"
            onClick={scrollToTop}
          />

        </div>

      </div>

    </footer>
  );
}

export default Footer;
