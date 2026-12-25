import type { Metadata } from "next";
import {
  BcsModulesSection,
  BcsShowcaseSection,
  CapabilitiesSection,
  CaseStudiesSection,
  CustomDevelopmentSection,
  FinalCtaSection,
  HomeHero,
  IndustriesSection,
  ProcessSection,
  WhyLoopcSection,
} from "@/components/home/home-sections";
import { ProductDemoSection } from "@/components/home/product-demo";
import { type ErpWebsitePage, type ErpWebsiteSection, erpFetch, sectionByKey } from "@/lib/erp-api";
import { pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: pageSeo.home.title,
    description: pageSeo.home.description,
    path: "/",
  }),
  title: { absolute: pageSeo.home.title },
};

type SitePayload = {
  home?: ErpWebsitePage | null;
};

/* Pre-BCS seed copy still stored in the CMS; treated as unset so the current positioning shows. */
const LEGACY_SEED_TITLES = new Set([
  "Build Better. Operate Smarter. Grow Faster.",
  "Ready to build software that works the way your business does?",
]);

function editedSection(section: ErpWebsiteSection | undefined): ErpWebsiteSection | undefined {
  if (!section?.title || LEGACY_SEED_TITLES.has(section.title.trim())) return undefined;
  return section;
}

export default async function HomePage() {
  const data = await erpFetch<SitePayload>("/api/public/site");
  const hero = editedSection(sectionByKey(data?.home?.sections, "hero"));
  const bcs = editedSection(sectionByKey(data?.home?.sections, "bcs"));
  const cta = editedSection(sectionByKey(data?.home?.sections, "cta"));

  return (
    <>
      <HomeHero
        title={hero?.title ?? undefined}
        subtitle={hero?.subtitle ?? undefined}
        ctaLabel={hero?.ctaLabel ?? undefined}
        ctaHref={hero?.ctaHref ?? undefined}
      />
      <CapabilitiesSection />
      <BcsShowcaseSection title={bcs?.title ?? undefined} description={bcs?.subtitle ?? undefined} />
      <BcsModulesSection />
      <CustomDevelopmentSection />
      <IndustriesSection />
      <ProductDemoSection />
      <WhyLoopcSection />
      <ProcessSection />
      <CaseStudiesSection />
      <FinalCtaSection title={cta?.title ?? undefined} description={cta?.subtitle ?? undefined} />
    </>
  );
}
