export type ProcessStep = {
  id: string;
  num: string;
  title: string;
  summary: string;
  detail: string;
};

export const deliveryProcess: ProcessStep[] = [
  {
    id: "discover",
    num: "01",
    title: "Discover",
    summary: "Understand the business, users and the real problem.",
    detail:
      "We start by mapping how work happens today — who does what, where it breaks, and what better would change. The output is a shared picture of the product, not a slide deck of buzzwords.",
  },
  {
    id: "plan",
    num: "02",
    title: "Plan",
    summary: "Define scope, architecture and delivery approach.",
    detail:
      "A clear roadmap covering technology choices, integrations, milestones and risks — agreed before a single line of code is written.",
  },
  {
    id: "design",
    num: "03",
    title: "Design",
    summary: "Map flows and craft intuitive interfaces.",
    detail:
      "We design the path a person takes: the first action, the exception, the approval, the report. Wireframes and UI aligned to how people actually work.",
  },
  {
    id: "develop",
    num: "04",
    title: "Develop",
    summary: "Build the real product, not a demo that cannot grow.",
    detail:
      "Web, mobile and backend work against the same model. Architecture that is purposely boring where it should be, and custom where the business demands it.",
  },
  {
    id: "test",
    num: "05",
    title: "Test",
    summary: "Prove it works the way the business works.",
    detail:
      "Functional checks, edge cases, devices and roles. We would rather find the broken path in staging than in your first live week.",
  },
  {
    id: "launch",
    num: "06",
    title: "Launch",
    summary: "Go live with a plan, not a hope.",
    detail:
      "Hosting, access, data migration and a go-live sequence your team can follow. Launch is a delivery step, not a surprise.",
  },
  {
    id: "support",
    num: "07",
    title: "Support",
    summary: "Stay on as the product meets real use.",
    detail:
      "Monitoring, fixes and the next set of features. Software that is used will change — we plan for that instead of disappearing after the invoice.",
  },
];

/** Four-stage summary used on the homepage and service pages. */
export const fourStageProcess: ProcessStep[] = [
  {
    id: "discover",
    num: "01",
    title: "Discover",
    summary: "Understand the business, users and the real problem.",
    detail:
      "We map how work happens today, agree scope and priorities, and decide whether LoopC BCS, custom software or a combination is the right fit.",
  },
  {
    id: "design",
    num: "02",
    title: "Design",
    summary: "Plan the architecture and design the experience.",
    detail:
      "Flows, wireframes and interface design for each role, plus the technical architecture, integrations and delivery plan.",
  },
  {
    id: "develop",
    num: "03",
    title: "Develop",
    summary: "Build, configure and test in short cycles.",
    detail:
      "Web, mobile and backend development — or BCS configuration — with regular reviews and testing against real scenarios.",
  },
  {
    id: "deploy-support",
    num: "04",
    title: "Deploy & Support",
    summary: "Go live with a plan, then keep improving.",
    detail:
      "Deployment, data migration, training and handover, followed by maintenance, monitoring and the next set of improvements.",
  },
];
