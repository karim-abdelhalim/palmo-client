import { Sidebar, SidebarHeader } from "@/components/ui/sidebar";
import FooterSidebar from "./footer-sidebar";
import ContentSidebar from "./content-sidebar";

export function AppSidebar() {
  return (
    <Sidebar side="right" collapsible="icon">
      <SidebarHeader />
      <ContentSidebar />
      <FooterSidebar />
    </Sidebar>
  );
}
