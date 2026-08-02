import { Header } from "@/components/shared/Header";
import { Sidebar } from "@/components/shared/Sidebar";
import { InventoryProvider } from "@/lib/inventory-store";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <InventoryProvider>
      <div className="min-h-screen flex bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 p-8 overflow-y-auto bg-background">
            <div className="max-w-7xl mx-auto space-y-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </InventoryProvider>
  );
}
