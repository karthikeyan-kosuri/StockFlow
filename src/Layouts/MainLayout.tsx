import { useState, useEffect } from "react";
import { Sidebar, SidebarItem } from "../components/sidebar";
import { Button } from "@/components/ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Search,
  Menu,
  X,
} from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import items from "@/Data/sidebardata";
import { hasperms } from "@/lib/permchecker";
import { Input } from "@/components/ui/input";
import { usePermissions } from "@/lib/permissioncontext";

function MainLayout() {
  const navigate = useNavigate();
  //get permissions and role from context
  const userData = usePermissions();
  const permissions = userData?.permissions;
  const role = userData?.role;

  //sidebar state
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  //set active sidebar
  const [activeSidebarItem, setactiveSidebarItem] = useState("Dashboard");
  //handles sidebar item click and shows page
  const handleMenuItemClick = (itemname: string, link: string) => {
    setactiveSidebarItem(itemname);
    navigate(link);
    setMobileMenuOpen(false); // Close mobile menu after navigation
  };

  // Handle window resize to manage sidebar state
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarExpanded(false);
      } else {
        setSidebarExpanded(true);
      }
    };

    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 h-full border-r bg-background shadow-md transition-all duration-300 ${
          mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        } ${sidebarExpanded ? "w-64" : "w-16"}`}
      >
        <Sidebar expanded={sidebarExpanded}>
          {/* Mobile Close Button */}
          <div className="flex justify-end p-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          {items
            .filter(
              (item) =>
                role === "super_admin" || hasperms(permissions, item.permission)
            )
            .map((item, index) => (
              <SidebarItem
                key={index}
                icon={item.icon}
                text={item.title}
                active={activeSidebarItem === item.title}
                onClick={() => handleMenuItemClick(item.title, item.link)}
              />
            ))}
        </Sidebar>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full min-w-0">
        {/* Header */}
        <header className="flex items-center h-16 px-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          {/* Mobile Menu Button */}
          <Button
            variant="secondary"
            size="icon"
            className="mr-2 md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </Button>

          {/* Desktop Sidebar Toggle */}
          <Button
            variant="secondary"
            size="icon"
            className="mr-4 hidden md:flex"
            onClick={() => setSidebarExpanded((curr) => !curr)}
          >
            {sidebarExpanded ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </Button>

          <nav className="flex flex-1 items-center justify-between min-w-0">
            <h1 className="font-semibold text-primary text-lg md:text-xl truncate">
              {activeSidebarItem}
            </h1>
            <div className="relative w-full max-w-xs md:max-w-sm px-2 md:px-4">
              <Search className="absolute left-5 md:left-7 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                className="rounded-full w-full pl-8 md:pl-9 text-sm"
                placeholder="Search..."
                type="text"
              />
            </div>
          </nav>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
