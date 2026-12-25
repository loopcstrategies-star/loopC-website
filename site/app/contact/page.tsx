import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui/container";
import { getCompanyContact } from "@/lib/company";
import { contactJourneys, mapIntentQuery, mapServiceQuery } from "@/lib/contact";
import { getLoginNav } from "@/lib/navigation";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";
import { getWhatsAppUrl, siteConfig, whatsappPrefill } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; intent?: string }>;
}) {
  const params = await searchParams;
  const intent = mapIntentQuery(params.intent);
  const journey = contactJourneys.find((item) => item.id === intent) ?? contactJourneys[1];
  const { email, phone, phoneTel, address } = await getCompanyContact();
  const whatsapp = getWhatsAppUrl(whatsappPrefill);
  const login = getLoginNav();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHero eyebrow="Contact" title={journey.title} description={journey.description} dark />
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="h-fit space-y-6">
          <nav aria-label="Enquiry type">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">How can we help?</p>
            <ul className="mt-3 space-y-2">
              {contactJourneys.map((item) => {
                const active = item.id === journey.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/contact?intent=${item.id}`}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg border p-4 transition-colors ${
                        active
                          ? "border-[#087bff] bg-blue-50/60"
                          : "border-[var(--border)] bg-white hover:border-[#087bff]/40"
                      }`}
                    >
                      <span className="block font-semibold text-[var(--text)]">{item.label}</span>
                      <span className="mt-1 block text-sm text-[var(--muted)]">{item.description}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="rounded-lg border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold text-[var(--text)]">{siteConfig.name}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{address}</p>
            <div className="mt-4 space-y-2 text-sm">
              {email ? (
                <p>
                  <a href={`mailto:${email}`} className="font-medium text-[var(--primary-dark)] hover:underline">
                    {email}
                  </a>
                </p>
              ) : null}
              {phone && phoneTel ? (
                <p>
                  <a href={`tel:${phoneTel}`} className="font-medium text-[var(--text)]">
                    {phone}
                  </a>
                </p>
              ) : null}
              {whatsapp ? (
                <p>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-[var(--primary-dark)] hover:underline">
                    WhatsApp
                  </a>
                </p>
              ) : null}
            </div>
          </div>
          {journey.id === "support" ? (
            <p className="text-sm text-[var(--muted)]">
              Existing customers can also manage billing and account settings from the{" "}
              <a href={login.href} className="font-medium text-[var(--primary-dark)] hover:underline">
                customer portal
              </a>
              .
            </p>
          ) : null}
        </aside>
        <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-md)] sm:p-8">
          <h2 className="type-h3 text-[var(--text)]">{journey.label}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Fields marked * are required. We reply by email.</p>
          <div className="mt-6">
            <ContactForm
              key={journey.id}
              intent={journey.id}
              defaultService={mapServiceQuery(params.service) || journey.defaultService}
              submitLabel={journey.submitLabel}
              messageLabel={journey.messageLabel}
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
