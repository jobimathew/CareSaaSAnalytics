import {
  LayoutDashboard, Users, UserCheck, CalendarClock, MapPin,
  BarChart3, FileText, Settings, Heart, UserX, Sprout,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import { useLanguage } from "@/contexts/LanguageContext";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const mainNav = [
    { titleKey: "nav.dashboard", url: "/", icon: LayoutDashboard },
    { titleKey: "nav.clients", url: "/clients", icon: Users },
    { titleKey: "nav.caregivers", url: "/caregivers", icon: UserCheck },
    { titleKey: "nav.visits", url: "/visits", icon: CalendarClock },
    { titleKey: "nav.routes", url: "/routes", icon: MapPin },
  ];

  const analyticsNav = [
    { titleKey: "nav.analytics", url: "/analytics", icon: BarChart3 },
    { titleKey: "nav.churn", url: "/churn", icon: UserX },
    { titleKey: "nav.forecasting", url: "/forecasting", icon: Sprout },
    { titleKey: "nav.reports", url: "/reports", icon: FileText },
  ];

  const bottomNav = [
    { titleKey: "nav.settings", url: "/settings", icon: Settings },
  ];

  const renderNavItems = (items: typeof mainNav) =>
    items.map((item) => (
      <SidebarMenuItem key={item.titleKey}>
        <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={t(item.titleKey)}>
          <NavLink
            to={item.url}
            end={item.url === "/"}
            className="gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            activeClassName="bg-sidebar-accent text-sidebar-primary font-semibold"
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span className="text-sm">{t(item.titleKey)}</span>}
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-sidebar-primary-foreground tracking-tight">CareRoute</span>
              <span className="text-[10px] font-medium text-sidebar-muted tracking-widest uppercase">Analytics</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(mainNav)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className="text-sidebar-muted text-[10px] uppercase tracking-widest px-3">{t("nav.analysis")}</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(analyticsNav)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-2 pb-4">
        <SidebarMenu>{renderNavItems(bottomNav)}</SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
