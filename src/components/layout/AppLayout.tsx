import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Outlet, useLocation } from "react-router-dom";
import { Bell, Search, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AppLayout() {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const pageTitleKeys: Record<string, string> = {
    "/": "page.dashboard",
    "/clients": "page.clients",
    "/caregivers": "page.caregivers",
    "/visits": "page.visits",
    "/routes": "page.routes",
    "/analytics": "page.analytics",
    "/churn": "page.churn",
    "/forecasting": "page.forecasting",
    "/reports": "page.reports",
    "/settings": "page.settings",
  };

  const titleKey = pageTitleKeys[location.pathname] || "page.dashboard";
  const title = t(titleKey);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b bg-card px-4 gap-4">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <h1 className="text-lg font-semibold text-foreground truncate">{title}</h1>
            </div>
            <div className="flex items-center gap-2">
              {/* Language Toggle */}
              <div className="flex items-center gap-1 bg-muted/50 rounded-full p-0.5">
                <button
                  onClick={() => setLanguage("de")}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    language === "de"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  DE
                </button>
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    language === "en"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  EN
                </button>
              </div>
              <Badge variant="outline" className="hidden sm:flex items-center gap-1 bg-primary/10 text-primary border-primary/20 text-[10px]">
                <Shield className="h-3 w-3" /> {t("layout.administrator")}
              </Badge>
              <div className="relative hidden md:block">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder={t("layout.search")} className="w-56 pl-8 h-9 bg-muted/50 border-0 text-sm" />
              </div>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
              </Button>
              <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">AD</div>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
