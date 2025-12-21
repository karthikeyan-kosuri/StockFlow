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
  permission?: string;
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
    permission:'inventory.view',
  },
  {
    title:"Alerts",
    icon: Bell,
    link:"/dashboard/alerts",
    permission:'alerts.view',
  },
  {
    title: "Supplier & Buyers",
    icon: Handshake,
    link: "/dashboard/supplier&buyers",
    permission:'suppliers.view',
  },
    {
    title: "Reports",
    icon: FolderClosedIcon,
    link:"/dashboard/reports",
    permission:'reports.view',
  },
    {
    title:"Users & Roles",
    icon: Users,
    link:"/dashboard/users",
    permission:'users.view'
  },
    {
    title:"Audit Log",
    icon: FileLock2,
    link:"/dashboard/audits",
    permission:'audit_log.view'
  },
  {
    title: "Settings",
    icon: Settings,
    link: "/dashboard/settings",
  },
];
export default items