import { erpFetch } from "@/lib/erp-api";
import { getPublishedEmail, isPublished, siteConfig } from "@/lib/site-config";

type SiteSettingsPayload = {
  site?: {
    email?: string | null;
    phone?: string | null;
    address?: string | null;
  } | null;
};

export type CompanyContact = {
  email: string | null;
  phone: string | null;
  phoneTel: string | null;
  address: string;
};

/** Contact details: values published in Admin → Website take precedence over site-config. */
export async function getCompanyContact(): Promise<CompanyContact> {
  const data = await erpFetch<SiteSettingsPayload>("/api/public/site");
  const cms = data?.site ?? null;

  const email = isPublished(cms?.email) ? cms!.email!.trim() : getPublishedEmail();
  const phone = isPublished(cms?.phone)
    ? cms!.phone!.trim()
    : isPublished(siteConfig.phoneDisplay)
      ? siteConfig.phoneDisplay
      : null;
  const phoneTel = phone ? phone.replace(/[^\d+]/g, "") : null;
  const address = isPublished(cms?.address) ? cms!.address!.trim() : siteConfig.location.display;

  return { email, phone, phoneTel, address };
}
