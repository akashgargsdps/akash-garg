import type { Metadata } from "next";
import { getAdminSession, getExpectedAdminEmail } from "@/lib/admin-auth";
import { getPortfolioData, getStorageMode } from "@/lib/cms-store";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Console",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const initialData = session.authenticated
    ? {
        ...(await getPortfolioData({ strong: true })),
        storageMode: getStorageMode(),
      }
    : undefined;

  return (
    <AdminDashboard
      initialSession={{
        ...session,
        expectedEmailHint: session.configured
          ? getExpectedAdminEmail()
          : undefined,
      }}
      initialData={initialData}
    />
  );
}
