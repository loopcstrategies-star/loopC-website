import { type ErpCmsService, asStringArray, erpFetch } from "@/lib/erp-api";
import { type Service, serviceSlugAliases, services } from "@/lib/services";

type ServicesPayload = { services: ErpCmsService[] };

/** CMS slug → canonical service slug. `erp-solutions` is the BCS product, not a service. */
function canonicalSlug(cmsSlug: string): string | null {
  if (cmsSlug === "erp-solutions") return null;
  return serviceSlugAliases[cmsSlug] ?? cmsSlug;
}

function applyCms(service: Service, cms: ErpCmsService): Service {
  const features = asStringArray(cms.featuresJson);
  return {
    ...service,
    summary: cms.summary?.trim() || service.summary,
    description: cms.description?.trim() || service.description,
    includes: features.length ? features : service.includes,
  };
}

function cmsOnlyService(cms: ErpCmsService): Service {
  const features = asStringArray(cms.featuresJson);
  return {
    slug: cms.slug,
    title: cms.name,
    shortTitle: cms.name,
    navLabel: cms.name,
    summary: cms.summary || cms.description || "",
    description: cms.description || cms.summary || "",
    whoFor: cms.summary || "Teams looking for a practical digital solution for their workflow.",
    includes: features.length ? features : ["Discovery and scoping", "Design and implementation", "Launch support"],
    outcomes: [
      "A clear delivery plan matched to your business",
      "A product your team can use day to day",
      "A path for ongoing improvement after launch",
    ],
    related: [],
    href: `/services/${cms.slug}`,
    motif: "gears",
    group: "build",
    contactService: "other",
  };
}

/**
 * Service catalogue with CMS edits applied. Static entries define the page set and URLs;
 * CMS entries override their copy, and CMS-only services are appended.
 */
export async function getServicesWithCms(): Promise<Service[]> {
  const data = await erpFetch<ServicesPayload>("/api/public/services");
  const cmsServices = data?.services ?? [];
  const bySlug = new Map<string, ErpCmsService>();
  for (const cms of cmsServices) {
    const slug = canonicalSlug(cms.slug);
    if (slug && !bySlug.has(slug)) bySlug.set(slug, cms);
  }

  const merged = services.map((service) => {
    const cms = bySlug.get(service.slug);
    return cms ? applyCms(service, cms) : service;
  });
  const known = new Set(services.map((service) => service.slug));
  const extras = [...bySlug.entries()]
    .filter(([slug]) => !known.has(slug))
    .map(([, cms]) => cmsOnlyService(cms));
  return [...merged, ...extras];
}

export async function getServiceWithCms(slug: string): Promise<Service | null> {
  const all = await getServicesWithCms();
  return all.find((service) => service.slug === slug) ?? null;
}
