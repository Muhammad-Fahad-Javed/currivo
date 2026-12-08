import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { getAdminSession, isAdminConfigured } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-md">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">
          Currivo Exchange CMS
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">Admin Portal</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Manage articles, SEO metadata, financial guides, FAQs, navigation, and redirects.
        </p>
        <div className="mt-6">
          <AdminLoginForm configured={isAdminConfigured()} />
        </div>
      </div>
    </Container>
  );
}
