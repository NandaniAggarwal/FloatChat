import { NavLink, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Map, 
  BarChart3, 
  GitCompare, 
  MessageSquare, 
  Download,
  Waves
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Map",
    url: "/map",
    icon: Map,
  },
  {
    title: "Profiles",
    url: "/profiles",
    icon: BarChart3,
  },
  {
    title: "Compare",
    url: "/compare",
    icon: GitCompare,
  },
  {
    title: "Chat Assistant",
    url: "/chat",
    icon: MessageSquare,
  },
  {
    title: "Downloads",
    url: "/downloads",
    icon: Download,
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  const getNavCls = (path: string) =>
    isActive(path) 
      ? "bg-sidebar-accent text-sidebar-primary font-medium" 
      : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-primary";

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarContent className="bg-sidebar">
        {/* Header */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-ocean-depth rounded-lg flex items-center justify-center animate-float">
              <Waves className="w-5 h-5 text-white" />
            </div>
            {state === "expanded" && (
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground">FloatChat</h1>
                <p className="text-xs text-sidebar-foreground/70">Ocean Data Explorer</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/80 text-xs uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      end={item.url === "/"}
                      className={`${getNavCls(item.url)} transition-wave`}
                    >
                      <item.icon className="w-4 h-4" />
                      {state === "expanded" && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Status indicator */}
        {state === "expanded" && (
          <div className="mt-auto p-6 border-t border-sidebar-border">
            <div className="flex items-center gap-2 text-xs text-sidebar-foreground/70">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span>Connected to ARGO</span>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}