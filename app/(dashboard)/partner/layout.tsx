import Sidebar from "@/components/layout/Sidebar";

export default function PartnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="landlord" />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
