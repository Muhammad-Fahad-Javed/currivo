import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/session";
import { getPublishedArticles, readCmsStore } from "@/lib/cms/store";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { staticPairSlugs } from "@/lib/currency/pairs";
import { FINANCIAL_TOOLS } from "@/lib/tools/registry";
import { guides } from "@/data/guides";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Portal",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const store = readCmsStore();
  const publishedArticles = getPublishedArticles().filter((a) => !a.noindex);
  const nonEmptyCategories = store.categories.filter((c) =>
    publishedArticles.some((a) => a.categorySlug === c.slug)
  );

  // Real count of canonical indexable URLs exposed in sitemap.xml
  const indexedUrlCount =
    14 + // core static + trust + directory pages
    FINANCIAL_TOOLS.length +
    staticPairSlugs.length +
    guides.length +
    nonEmptyCategories.length +
    publishedArticles.length;

  return (
    <AdminDashboardClient
      initialStore={store}
      session={session}
      indexedUrlCount={indexedUrlCount}
    />
  );
}
