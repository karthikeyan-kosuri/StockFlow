import {
  Home,
  Package,
  Users,
  Settings,
  type LucideIcon,
  Bell,
  Handshake,
  FolderClosedIcon,
  FileLock2,
} from "lucide-react";
interface Items {
  title: string;
  icon: LucideIcon;
  link: string;
}
const items: Items[] = [
  {
    title: "Dashboard",
    icon: Home,
    link: "/dashboard",
  },
  {
    title: "Inventory",
    icon: Package,
    link: "/dashboard/inventory",
  },
  {
    title:"Alerts",
    icon: Bell,
    link:"/dashboard/alerts",
  },
  {
    title: "Supplier & Buyers",
    icon: Handshake,
    link: "/dashboard/supplier&buyers",
  },
    {
    title: "Reports",
    icon: FolderClosedIcon,
    link:"/dashboard/reports",
  },
    {
    title:"Users & Roles",
    icon: Users,
    link:"/dashboard/users",
  },
    {
    title:"Audit Log",
    icon: FileLock2,
    link:"/dashboard/audits",
  },
  {
    title: "Settings",
    icon: Settings,
    link: "/dashboard/settings",
  },
];
export default items