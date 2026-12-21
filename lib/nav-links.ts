import {
  FolderTree,
  LayoutDashboard,
  MapPin,
  Package,
  ShoppingCart,
  Tag,
  Truck,
  Users,
  UserRound,
  Wrench,
  LucideIcon,
} from "lucide-react";

export interface INavLink {
  label: string;
  path: string;
  icon: LucideIcon;
  isAdmin: boolean;
}

const navLinks: INavLink[] = [
  {
    label: "لوحة التحكم",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
    isAdmin: true,
  },
  {
    label: "المستخدمين",
    path: "/admin/dashboard/users",
    icon: Users,
    isAdmin: true,
  },
  {
    label: "الطلبات",
    path: "/admin/dashboard/orders",
    icon: ShoppingCart,
    isAdmin: false,
  },
  {
    label: "العملاء",
    path: "/admin/dashboard/customers",
    icon: UserRound,
    isAdmin: false,
  },
  {
    label: "التصنيفات",
    path: "/admin/dashboard/categories",
    icon: FolderTree,
    isAdmin: true,
  },
  {
    label: "البرندات",
    path: "/admin/dashboard/brands",
    icon: Tag,
    isAdmin: true,
  },
  {
    label: "المنتجات",
    path: "/admin/dashboard/products",
    icon: Package,
    isAdmin: true,
  },
  {
    label: "شركات الشحن",
    path: "/admin/dashboard/carriers",
    icon: Truck,
    isAdmin: true,
  },
  {
    label: "الخدمات",
    path: "/admin/dashboard/services",
    icon: Wrench,
    isAdmin: true,
  },
  {
    label: "المحافظات",
    path: "/admin/dashboard/governorates",
    icon: MapPin,
    isAdmin: true,
  },
];

export default navLinks;
