import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/* Keep in sync with serviceSlugAliases in lib/services.ts. */
const legacyServiceSlugs: Record<string, string> = {
  "custom-software": "custom-software-development",
  "web-applications": "web-application-development",
  "mobile-applications": "mobile-app-development",
  "saas-applications": "saas-development",
  "business-dashboards": "dashboard-development",
  "ui-ux": "ui-ux-design",
  "api-integrations": "api-integration",
  "business-automation": "automation",
  "support-growth": "maintenance-support",
};

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/service", destination: "/services", permanent: true },
      { source: "/erp", destination: "/products/bcs", permanent: true },
      { source: "/erp/pricing", destination: "/pricing", permanent: false },
      { source: "/erp/:path*", destination: "/products/bcs", permanent: true },
      { source: "/features", destination: "/products/bcs#modules", permanent: true },
      { source: "/benefits", destination: "/products/bcs", permanent: true },
      { source: "/bcs", destination: "/products/bcs", permanent: true },
      { source: "/insights", destination: "/blog", permanent: true },
      { source: "/insights/:slug", destination: "/blog/:slug", permanent: false },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/case-studies/:slug", destination: "/work/:slug", permanent: false },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/demo", destination: "/contact?intent=demo", permanent: true },
      { source: "/request-demo", destination: "/contact?intent=demo", permanent: true },
      { source: "/free-demo", destination: "/contact?intent=demo", permanent: true },
      { source: "/support", destination: "/contact?intent=support", permanent: false },
      { source: "/get-started", destination: "/pricing", permanent: true },
      { source: "/free-audit", destination: "/contact", permanent: true },
      { source: "/free-consultation", destination: "/contact", permanent: true },
      { source: "/download-brochure", destination: "/brochure", permanent: true },
      { source: "/services/erp-solutions", destination: "/products/bcs", permanent: true },
      ...Object.entries(legacyServiceSlugs).map(([from, to]) => ({
        source: `/services/${from}`,
        destination: `/services/${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
