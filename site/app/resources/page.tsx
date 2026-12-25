import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { type ErpBlogPost, erpFetch } from "@/lib/erp-api";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.resources.title,
  description: pageSeo.resources.description,
  path: "/resources",
});

type BlogPayload = { posts: ErpBlogPost[] };

const resources = [
  { title: "Blog", description: "Articles on business software, BCS and custom development.", href: "/blog", icon: "book" },
  { title: "FAQ", description: "Answers about LoopC BCS, projects, plans and support.", href: "/faq", icon: "search" },
  { title: "Company brochure", description: "An overview of LoopC, our products and services — printable.", href: "/brochure", icon: "layers" },
  { title: "LoopC BCS overview", description: "Modules, editions and how the platform fits together.", href: "/products/bcs", icon: "erp" },
  { title: "Our process", description: "How we deliver custom projects and BCS onboarding.", href: "/process", icon: "workflow" },
  { title: "Case studies", description: "Projects we have designed and built.", href: "/work", icon: "chart" },
] as const;

export default async function ResourcesPage() {
  const data = await erpFetch<BlogPayload>("/api/public/blog");
  const latest = (data?.posts ?? []).slice(0, 3);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />
      <PageHero
        eyebrow="Resources"
        title="Guides, answers and product information"
        description="Everything you need to evaluate LoopC BCS or plan a software project with us."
        dark
      />
      <Section tone="white" labelledBy="resources-title">
        <h2 id="resources-title" className="sr-only">
          Resources
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full flex-col rounded-xl border border-[var(--border)] p-6 transition-colors hover:border-[#087bff]/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary-dark)]">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      {latest.length ? (
        <Section tone="light" labelledBy="latest-articles-title">
          <h2 id="latest-articles-title" className="type-h2 text-[var(--text)]">
            Latest articles
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {latest.map((post) => (
              <li key={post.id} className="rounded-xl border border-[var(--border)] bg-white p-6">
                <h3 className="font-semibold text-[var(--text)]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[var(--primary-dark)]">
                    {post.title}
                  </Link>
                </h3>
                {post.excerpt ? <p className="mt-2 text-sm text-[var(--muted)]">{post.excerpt}</p> : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}
