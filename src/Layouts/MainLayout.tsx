import { useState } from "react";
import { Sidebar, SidebarItem } from "../components/sidebar";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon, Search } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import items from "@/Data/sidebardata";
import { Input } from "@/components/ui/input";

function MainLayout() {
  const navigate = useNavigate();
  //sidebar state
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  //set active sidebar
  const [activeSidebarItem, setactiveSidebarItem] = useState("Dashboard");
  //handles sidebar item click and shows page
  const handleMenuItemClick = (itemname: string, link: string) => {
    setactiveSidebarItem(itemname);
    navigate(link);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <div
        className={`flex-shrink-0 border-r transition-all duration-300 ${
          sidebarExpanded ? "w-64" : "w-16"
        }`}
      >
        <Sidebar expanded={sidebarExpanded}>
          {items.map((item, index) => (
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
      <main className="flex-1 flex flex-col h-full">
        {/* Header */}
        <header className="flex items-center h-16 px-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <Button
            variant="secondary"
            size="icon"
            className="mr-4"
            onClick={() => setSidebarExpanded((curr) => !curr)}
          >
            {sidebarExpanded ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </Button>
          <nav className="flex flex-1 items-center justify-between">
            <h1 className="font-semibold text-primary text-xl">{activeSidebarItem}</h1>
            <div className="relative w-full max-w-sm px-4">
              <Search className="absolute left-7 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                className="rounded-full w-full pl-9"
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
