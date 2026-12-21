import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/app-sidebar";
import NavTop from "./components/nav-top";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider dir="rtl">
      <AppSidebar />
      <main className="w-full p-4 space-y-4">
        <NavTop />
        {children}
      </main>
    </SidebarProvider>
  );
}
