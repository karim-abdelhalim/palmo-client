"use client";
import { SidebarFooter } from "@/components/ui/sidebar";
import { NavUser } from "./nav-user";
import { useDialogStore } from "@/store/dialog-store";
import LogoutForm from "@/features/auth/forms/logout-form";
import { useAuthStore } from "@/store/auth-store";

export default function FooterSidebar() {
  const { user } = useAuthStore();

  const { openDialog } = useDialogStore();

  const onLogout = () => {
    openDialog(<LogoutForm />);
  };

  return (
    <SidebarFooter>
      <NavUser user={user} onLogout={onLogout} />
    </SidebarFooter>
  );
}
