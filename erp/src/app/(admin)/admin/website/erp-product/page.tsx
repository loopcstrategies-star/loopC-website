import { PageEditorClient } from "@/components/admin/cms/page-editor-client";
import { requireAdminSession } from "@/lib/session-guards";
import { prisma } from "@/server/db";

export default async function AdminErpProductPage() {
  await requireAdminSession();

  const page = await prisma.websitePage.findUnique({
    where: { slug: "erp" },
    include: { sections: { orderBy: { sortOrder: "asc" } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">LoopC BCS Product Page</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Edit the intro copy for the public /products/bcs page (the old /erp URL redirects there). The
          &quot;intro&quot; section sets the headline and summary; module details are maintained in the site code.
          This is marketing content only.
        </p>
      </div>
      <PageEditorClient page={page} pageLabel="LoopC BCS Product" />
    </div>
  );
}
