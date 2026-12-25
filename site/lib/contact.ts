export const contactServices = [
  { value: "bcs", label: "LoopC BCS (business software)" },
  { value: "bcs-jewellery", label: "LoopC BCS for Jewellery" },
  { value: "custom-software", label: "Custom Software" },
  { value: "web-application", label: "Web Application" },
  { value: "website", label: "Website" },
  { value: "mobile-app", label: "Mobile App (Android / iOS)" },
  { value: "saas", label: "SaaS Platform" },
  { value: "dashboard", label: "Dashboard" },
  { value: "ui-ux", label: "UI/UX Design" },
  { value: "integration", label: "API & Integration" },
  { value: "automation", label: "Automation" },
  { value: "support", label: "Support for existing software" },
  { value: "other", label: "Something Else" },
  /* Legacy values kept so older links and CMS CTAs still validate. */
  { value: "erp", label: "LoopC BCS — ERP" },
  { value: "erp-customization", label: "BCS Customisation" },
] as const;

/** Options shown in the project-type select (legacy values hidden). */
export const visibleContactServices = contactServices.filter(
  (item) => item.value !== "erp" && item.value !== "erp-customization",
);

export const budgetRanges = [
  { value: "", label: "Prefer not to say" },
  { value: "under-5l", label: "Under ₹5 lakh" },
  { value: "5-15l", label: "₹5–15 lakh" },
  { value: "15-40l", label: "₹15–40 lakh" },
  { value: "40l-plus", label: "₹40 lakh+" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const businessSizes = [
  { value: "", label: "Select team size" },
  { value: "1-10", label: "1–10 people" },
  { value: "11-50", label: "11–50 people" },
  { value: "51-200", label: "51–200 people" },
  { value: "200-plus", label: "200+ people" },
] as const;

export type ContactIntent = "demo" | "project" | "support";

export const contactJourneys: {
  id: ContactIntent;
  label: string;
  title: string;
  description: string;
  submitLabel: string;
  messageLabel: string;
  defaultService: string;
}[] = [
  {
    id: "demo",
    label: "Book a BCS demo",
    title: "See LoopC BCS with your workflow",
    description: "Tell us about your business and the modules you're interested in. We'll arrange a walkthrough.",
    submitLabel: "Request a demo",
    messageLabel: "What would you like to see in the demo?",
    defaultService: "bcs",
  },
  {
    id: "project",
    label: "Discuss a project",
    title: "Tell us what you want to build",
    description: "Websites, web and mobile apps, SaaS products or custom business software.",
    submitLabel: "Send project details",
    messageLabel: "Project requirements",
    defaultService: "",
  },
  {
    id: "support",
    label: "Get support",
    title: "Support for an existing LoopC customer",
    description: "Describe the issue or request. Include the product, screen and what you expected to happen.",
    submitLabel: "Submit support request",
    messageLabel: "Describe the issue",
    defaultService: "support",
  },
];

const slugToService: Record<string, string> = {
  "mobile-app-development": "mobile-app",
  "ios-development": "mobile-app",
  "android-development": "mobile-app",
  "web-development": "website",
  "web-application-development": "web-application",
  "web-applications": "web-application",
  "saas-development": "saas",
  "dashboard-development": "dashboard",
  "custom-software-development": "custom-software",
  "custom-software": "custom-software",
  "ui-ux-design": "ui-ux",
  "ui-ux": "ui-ux",
  automation: "automation",
  "business-automation": "automation",
  "api-integration": "integration",
  "api-integrations": "integration",
  "maintenance-support": "support",
  "support-growth": "support",
  jewellery: "bcs-jewellery",
  erp: "bcs",
  "erp-customization": "bcs",
};

export function mapServiceQuery(value?: string): string {
  if (!value) return "";
  const mapped = slugToService[value] ?? value;
  return visibleContactServices.some((item) => item.value === mapped) ? mapped : "";
}

export function mapIntentQuery(value?: string): ContactIntent {
  if (value === "demo" || value === "support") return value;
  return "project";
}
