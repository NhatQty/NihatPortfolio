"use client";

import { useRouter } from "next/navigation";

import FlowButton from "@/components/ui/FlowButton";

const TOP_META = [
  "Portfolio",
  "Selected Work",
  "Data / Web",
  "2026",
];

const BOTTOM_META = [
  "Quant Trading Platform",
  "Personal Project",
  "Web Design",
  "Scroll",
];

export default function MacBookScreen() {
  const router = useRouter();

  const navigate = () => {
    router.push("/projects");
  };

  return (
    <div className="ms-root">
      {/* TOP META */}

      <div className="ms-meta">
        {TOP_META.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      {/* CENTER — focal point */}

      <div
        className="ms-center"
        onClick={navigate}
        role="link"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter") navigate();
        }}
        aria-label="Enter projects"
      >
        <h1 className="ms-title">my project</h1>

        <FlowButton
          text="Enter Projects"
          variant="light"
          size="sm"
          className="ms-enter"
          onClick={(event) => {
            event.stopPropagation();
            navigate();
          }}
        />
      </div>

      {/* BOTTOM META */}

      <div className="ms-bottom">
        {BOTTOM_META.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}
