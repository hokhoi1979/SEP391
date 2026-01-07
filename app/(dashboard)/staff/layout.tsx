import Sidebar from "@/components/layout/Sidebar";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="staff" />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
