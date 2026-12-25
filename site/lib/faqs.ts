import { bcsFaqs } from "@/lib/bcs";
import { siteConfig } from "@/lib/site-config";

export type FaqItem = { q: string; a: string };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };

export const generalFaqs: FaqItem[] = [
  {
    q: "What does LoopC do?",
    a: "LoopC builds business software. We offer LoopC BCS, our ready-made Business Controlling System, and we design and develop custom websites, web applications, mobile apps and SaaS products.",
  },
  {
    q: "Should I choose LoopC BCS or custom software?",
    a: "Choose BCS when you need accounting, sales, purchase, inventory or jewellery management that works without a long build. Choose custom development when your workflow is unique or you are building a product for your own customers. Many businesses use BCS and add custom work around it.",
  },
  {
    q: "Where is LoopC based?",
    a: `We are based in ${siteConfig.location.display}, and work with businesses remotely.`,
  },
];

export const projectFaqs: FaqItem[] = [
  {
    q: "How long does a custom project take?",
    a: "It depends on scope. After a discovery conversation we provide a plan with milestones and an estimate before development starts.",
  },
  {
    q: "How is a custom project priced?",
    a: "We estimate each project from its scope, either as a fixed price for a defined scope or in phases. You receive the estimate before any commitment.",
  },
  {
    q: "Who owns the code for a custom project?",
    a: "Ownership and licensing are agreed in the project contract before work begins.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance and support covering fixes, updates, monitoring and new features.",
  },
];

export const faqCategories: FaqCategory[] = [
  { id: "general", title: "General", items: generalFaqs },
  { id: "bcs", title: "LoopC BCS", items: bcsFaqs },
  { id: "projects", title: "Custom projects", items: projectFaqs },
];
