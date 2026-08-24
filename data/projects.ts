export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image: string;

  /* Detail page fields */
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  process: string;
  challenges: string;
  result: string;
  screenshots: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: "lost-phone-tracker",
    number: "01",
    title: "Lost Phone Tracker",
    description:
      "Web application for tracking and reporting lost smartphones.",
    category: "Web Development",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/projects/lost-phone-tracker.svg",

    overview:
      "Lost Phone Tracker is a web application that helps users report, search, and trace lost smartphones through a community-driven reporting system paired with device checkpoints.",
    problem:
      "When a phone is lost, owners have no simple place to publish a report, and finders have no easy channel to return devices. Existing solutions are fragmented across social media groups with no structure.",
    solution:
      "A single platform where owners file structured lost reports and finders submit found-device entries. A matching flow connects the two sides, while a public board keeps every report searchable by brand, model, area, and date.",
    features: [
      "Structured lost & found report form",
      "Search and filter by brand, model, area, and date",
      "Automatic match suggestions between reports",
      "Report status tracking (lost / matched / returned)",
      "Responsive layout for mobile-first reporting",
    ],
    process:
      "Started from user interviews with classmates who had lost phones, mapped the reporting flow on paper, then built the interface mobile-first and iterated weekly based on peer testing feedback.",
    challenges:
      "Designing a matching system without any backend infrastructure was the hardest part. The logic had to run entirely client-side using localStorage while still feeling immediate and reliable.",
    result:
      "A working prototype used by classmates during testing, with a reporting flow that completes in under two minutes and a clear path for future backend integration.",
    screenshots: [
      "/projects/lost-phone-tracker.svg",
      "/projects/data-dashboard.svg",
      "/projects/portfolio.svg",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "data-dashboard",
    number: "02",
    title: "Data Dashboard",
    description:
      "Interactive dashboard for data visualization and analysis.",
    category: "Data Analytics",
    technologies: ["Python", "Power BI", "SQL"],
    image: "/projects/data-dashboard.svg",

    overview:
      "An interactive analytics dashboard that turns raw transactional data into readable visual stories, built to explore how cleaning, modeling, and presentation affect decision making.",
    problem:
      "Raw data exports are dense and unreadable. Stakeholders need answers, not spreadsheets, and analysts need a repeatable pipeline instead of one-off charts rebuilt every week.",
    solution:
      "A Python-powered cleaning pipeline feeding SQL queries into Power BI. The dashboard layers KPIs, trend lines, and breakdowns so a reader can move from summary to detail in three clicks.",
    features: [
      "Automated Python data-cleaning pipeline",
      "SQL aggregation layer for fast queries",
      "KPI cards, trend analysis, and cohort views",
      "Cross-filtering between every visual",
      "Exportable snapshots for reporting",
    ],
    process:
      "Profiled the raw dataset first, documented every quality issue, designed the DAX measures around the questions stakeholders actually ask, then iterated the visual hierarchy until the main story read in five seconds.",
    challenges:
      "Balancing depth against clarity. Early drafts tried to show everything at once; the breakthrough was committing to a strict question-first hierarchy where each screen answers exactly one question.",
    result:
      "A dashboard that cuts weekly reporting from hours of manual charting to a single refresh, and doubles as a template for future datasets.",
    screenshots: [
      "/projects/data-dashboard.svg",
      "/projects/portfolio.svg",
      "/projects/lost-phone-tracker.svg",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "portfolio",
    number: "03",
    title: "Personal Portfolio",
    description:
      "Interactive personal portfolio with scroll-driven animations.",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "GSAP"],
    image: "/projects/portfolio.svg",

    overview:
      "This very site: a scroll-driven portfolio combining GSAP ScrollTrigger mechanics, smooth Lenis scrolling, and a component-built MacBook hero — no framework UI kits, everything hand-assembled.",
    problem:
      "Most student portfolios are static card grids. The goal was a site where the medium itself demonstrates skill: scroll choreography, physics-adjacent motion, and interactive set pieces.",
    solution:
      "Each section is its own mechanic — pinned viewfinder for the tech stack, anchored speech bubbles for testimonials, a code-generated MacBook as the projects gateway — all driven by one shared smooth-scroll clock.",
    features: [
      "Pinned telescope tech-stack sequence",
      "Anchored headline testimonial field",
      "Fully CSS-built interactive MacBook",
      "Lenis + ScrollTrigger single-clock wiring",
      "StrictMode-safe animation cleanup",
    ],
    process:
      "Prototyped each scroll mechanic standalone first, then ported them into React with careful teardown ordering — ticker removal before instance destruction, context reverts, and cancellation flags for async refreshes.",
    challenges:
      "React StrictMode double-mounting silently duplicated pins, triggers, and Lenis instances. Every effect needed load-bearing cleanup, not defensive decoration, to survive development mode.",
    result:
      "A production build where every animation is reversible, every trigger fires once, and the whole site reads as one continuous motion system.",
    screenshots: [
      "/projects/portfolio.svg",
      "/projects/lost-phone-tracker.svg",
      "/projects/data-dashboard.svg",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
];
