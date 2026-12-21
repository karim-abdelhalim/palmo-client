"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";

const pageTitles: Record<string, string> = {
  products: "المنتجات",
  orders: "الطلبات",
  customers: "العملاء",
  users: "المستخدمين",
};

export default function NavTop() {
  const pathname = usePathname();

  const title = pageTitles[pathname.split("/")[3]] ?? "لوحة التحكم";

  return (
    <header className="flex items-center justify-between border-b p-2">
      {/* Right */}
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <Separator orientation="vertical" />
        <h1 className="text-sm font-semibold">{title}</h1>
      </div>

      {/* Left */}
      <div className="flex items-center gap-3">
        <ModeToggle />
      </div>
    </header>
  );
}