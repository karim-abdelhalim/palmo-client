"use client";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import navLinks from "@/lib/nav-links";
import { useAuthStore } from "@/store/auth-store";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ContentSidebar() {
  const pathname = usePathname();
  const { isAdmin } = useAuthStore();

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent className="px-1.5 md:px-0">
          <SidebarMenu>
            {navLinks.map((link) => {
              if (link.isAdmin && !isAdmin) {
                return;
              }
              return (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton
                    tooltip={{
                      children: link.label,
                    }}
                    className="px-2.5 md:px-2"
                    asChild
                    isActive={link.path === pathname}
                  >
                    <Link href={link.path}>
                      <link.icon />
                      <span>{link.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}
