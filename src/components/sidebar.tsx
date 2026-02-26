import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { LucideIcon } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Settings, LogOut } from "lucide-react";

interface SidebarProps {
  children: React.ReactNode;
  expanded: boolean;
}

const SidebarContext = createContext<boolean>(true);

function Sidebar({ children, expanded }: SidebarProps) {
  const navigate = useNavigate();
  const [profileName, setProfileName] = useState("User");
  const [profileRole, setProfileRole] = useState("");

  const handleSettingsClick = () => {
    navigate("/dashboard/settings");
  };
  const API_BASE_URL =
    import.meta.env.MODE === "production"
      ? "https://stockflow-n9d1.onrender.com"
      : "http://localhost:3000";

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/checkauth`, {
          method: "GET",
          credentials: "include",
        });
        if (!res.ok) return;

        const data = await res.json();
        setProfileName(data?.msg?.name || data?.msg?.first_name || "User");
        setProfileRole(data?.msg?.role || "");
      } catch (error) {
        setProfileName("User");
      }
    };

    loadProfile();
  }, [API_BASE_URL]);

  const profileInitials = useMemo(() => {
    const parts = String(profileName).trim().split(" ").filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }, [profileName]);

  const handleLogoutClick = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/logout`, {
        method: "GET",
        credentials: "include",
      });
      if (res.ok) {
        navigate("/login");
      } else {
        console.error("logout failed");
        navigate("/login");
      }
    } catch (error) {
      navigate("/login");
    }
  };

  return (
    <aside className="h-screen border-r shadow-md">
      <nav className="h-full w-full flex flex-col">
        {/* Header */}
        <div className="flex p-5 pb-7 justify-start items-center">
          <a
            href="#"
            className="flex items-center gap-2 font-medium cursor-pointer"
          >
            <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
              <img src="/Logo.svg" alt="Logo" className="size-5" />
            </div>
            {expanded ? <span>StockFlow</span> : null}
          </a>
        </div>

        {/* Middle Menu */}
        <SidebarContext.Provider value={expanded}>
          <ul className="flex-1 px-3 items-center">{children}</ul>
        </SidebarContext.Provider>

        {/* Footer */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex p-4 gap-4 cursor-pointer hover:bg-accent rounded-md mx-2 mb-2 transition-colors">
              <Avatar className="size-10">
                <AvatarImage />
                <AvatarFallback>{profileInitials}</AvatarFallback>
              </Avatar>
              <div
                className={`leading-5 truncate transition-all duration-300 ${
                  expanded ? "w-64" : "w-0"
                }`}
              >
                <h4 className="font-semibold truncate">{profileName}</h4>
                <span className="text-muted-foreground truncate">
                  {profileRole || "Logged in"}
                </span>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={handleSettingsClick}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogoutClick}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </aside>
  );
}

interface SidebarItemProps {
  icon: LucideIcon;
  text: string;
  alert?: boolean;
  active?: boolean;
  onClick?: () => void;
}

function SidebarItem({
  icon: Icon,
  text,
  alert,
  active,
  onClick,
}: SidebarItemProps) {
  const expanded = useContext(SidebarContext);
  return (
    <li
      className={`relative flex items-center p-2 my-2 transition-colors duration-400 rounded-md group ${
        active
          ? "bg-gradient-to-r from-slate-100 to bg-slate-300 text-primary"
          : "hover:bg-slate-200 text-primary"
      }`}
      onClick={onClick}
    >
      <Icon className="size-5" />
      <span
        className={`transition-all flex duration-100 overflow-hidden ${
          expanded ? "w-64 ml-2" : "w-0 max-h-8"
        }`}
      >
        {text}
      </span>
      {alert && (
        <div
          className={`rounded absolute size-2 bg-primary ${
            expanded ? "right-2" : "top-2 right-1"
          }`}
        />
      )}
      {!expanded && (
        <div
          className={`absolute left-full rounded-md px-2 ml-5 py-2 bg-slate-200 invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap`}
        >
          {text}
        </div>
      )}
    </li>
  );
}

export { Sidebar, SidebarItem };
