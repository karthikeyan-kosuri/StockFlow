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
    link: "/",
  },
  {
    title: "Inventory",
    icon: Package,
    link: "/inventory",
  },
  {
    title:"Alerts",
    icon: Bell,
    link:"/alerts",
  },
  {
    title: "Supplier & Buyers",
    icon: Handshake,
    link: "/supplier&buyers",
  },
    {
    title: "Reports",
    icon: FolderClosedIcon,
    link:"/reports",
  },
    {
    title:"Users & Roles",
    icon: Users,
    link:"/users",
  },
    {
    title:"Audit Log",
    icon: FileLock2,
    link:"/audits",
  },
  {
    title: "Settings",
    icon: Settings,
    link: "/settings",
  },
];
export default items