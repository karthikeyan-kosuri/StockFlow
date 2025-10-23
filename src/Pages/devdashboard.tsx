import { Bell, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import UsersSection from "@/components/users";

export default function DevDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-background to-muted/30 text-foreground">
      {/* Top Navbar */}
      <header className="top-0 z-50 backdrop-blur-md bg-card/80 border-b border-border">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Branding */}
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
              <img src="/Logo.svg" alt="Logo" className="size-5" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">StockFlow</h1>
          </div>

          {/* Navbar Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hover:bg-accent">
              <Bell className="h-5 w-5 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-accent">
              <Settings className="h-5 w-5 text-muted-foreground" />
            </Button>
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold hover:ring-2 hover:ring-primary/30 transition-all cursor-pointer">
              <User className="h-4 w-4" />
            </div>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <section className="px-6 pt-8 pb-4 bg-background/60 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              User Management
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Manage team members, roles, and permissions in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <UsersSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/70 backdrop-blur-sm py-3 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} StockFlow
      </footer>
    </div>
  );
}
