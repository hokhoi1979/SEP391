import Sidebar from "@/components/layout/Sidebar";

export default function TenantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="tenant" />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
