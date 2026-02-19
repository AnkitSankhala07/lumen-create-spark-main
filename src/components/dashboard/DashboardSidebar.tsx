import { Link, useLocation } from "react-router-dom";
import {
  Sparkles,
  LayoutDashboard,
  FileText,
  Image,
  FileSearch,
  Eraser,
  Wand2,
  LayoutGrid,
  Search,
  Calendar,
  History,
  Settings,
  CreditCard,
  LogOut,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BarChart3, label: "Performance", href: "/dashboard/analytics" },
  {
    type: "separator",
    label: "Creative Suite"
  },
  { icon: FileText, label: "Article Generator", href: "/dashboard/article-generator" },
  { icon: Image, label: "Image Generator", href: "/dashboard/image-generator" },
  { icon: LayoutGrid, label: "Content Repurposer", href: "/dashboard/content-repurposer" },
  { icon: Calendar, label: "Content Calendar", href: "/dashboard/content-calendar" },
  {
    type: "separator",
    label: "Professional Tools"
  },
  { icon: FileSearch, label: "Resume Analyzer", href: "/dashboard/resume-analyzer" },
  { icon: Search, label: "Job Matcher (ATS)", href: "/dashboard/job-matcher" },
  { icon: Sparkles, label: "Brand Builder", href: "/dashboard/brand-builder" },
  { icon: Wand2, label: "Prompt Optimizer", href: "/dashboard/prompt-optimizer" },
  { icon: Briefcase, label: "Business Toolkit", href: "/dashboard/business-toolkit" },
  {
    type: "separator",
    label: "Account"
  },
  { icon: History, label: "History", href: "/dashboard/history" },
  { icon: CreditCard, label: "Billing", href: "/dashboard/billing" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

interface DashboardSidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function DashboardSidebar({ collapsed = false, onToggle }: DashboardSidebarProps) {
  const location = useLocation();

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 z-40",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary flex-shrink-0" />
          {!collapsed && (
            <span className="font-display text-xl font-bold gradient-text">Akxton</span>
          )}
        </Link>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-secondary border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        <ul className="space-y-1 px-2">
          {navItems.map((item, index) => {
            if (item.type === "separator") {
              return (
                <li key={index} className="pt-4 pb-2">
                  {!collapsed && (
                    <span className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </span>
                  )}
                </li>
              );
            }

            const Icon = item.icon!;
            const isActive = location.pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  to={item.href!}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="text-sm font-medium">{item.label}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-sidebar-border">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@example.com</p>
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
              JD
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
