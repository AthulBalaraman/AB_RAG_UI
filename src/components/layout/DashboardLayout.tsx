import { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Database,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { logout } from "@/lib/auth";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { path: "/dashboard", icon: MessageSquare, label: "Chat" },
  { path: "/dashboard/knowledge", icon: Database, label: "Knowledge Base" },
  { path: "/dashboard/settings", icon: Settings, label: "Settings" },
];

const sidebarBg = `linear-gradient(180deg, hsl(330 60% 12%) 0%, hsl(280 40% 8%) 35%, hsl(250 45% 10%) 65%, hsl(222 47% 5%) 100%)`;

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Auto-collapse on small screens
  useEffect(() => {
    if (isMobile) setCollapsed(false);
  }, [isMobile]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const sidebarContent = (mobile: boolean) => (
    <>
      {/* Logo + collapse/close */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border/20 relative z-10">
        <div className="flex items-center gap-2 min-w-0">
          <Zap className="h-6 w-6 text-neon-pink shrink-0" />
          {(mobile || !collapsed) && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold neon-text text-lg truncate"
            >
              AB-RAG
            </motion.span>
          )}
        </div>
        {mobile ? (
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 relative z-10">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative ${
                isActive
                  ? "text-foreground bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId={mobile ? "active-pill-mobile" : "active-pill"}
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full bg-primary shadow-neon-pink"
                />
              )}
              <item.icon className={`h-5 w-5 shrink-0 ${isActive ? "text-neon-pink" : ""}`} />
              {(mobile || !collapsed) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2.5 mx-2 mb-4 rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors relative z-10"
      >
        <LogOut className="h-5 w-5 shrink-0" />
        {(mobile || !collapsed) && <span>Logout</span>}
      </button>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      {!isMobile && (
        <motion.aside
          animate={{ width: collapsed ? 64 : 240 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="hidden md:flex flex-col shrink-0 relative overflow-hidden border-r border-border/20"
          style={{ background: sidebarBg }}
        >
          {sidebarContent(false)}
        </motion.aside>
      )}

      {/* Mobile overlay sidebar */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed left-0 top-0 bottom-0 w-[280px] z-50 flex flex-col border-r border-border/20"
              style={{ background: sidebarBg }}
            >
              {sidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 md:h-16 border-b border-border/30 glass flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-3">
            {isMobile && (
              <button
                onClick={() => setMobileOpen(true)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors mr-1"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            <h1 className="text-sm font-medium text-foreground truncate">
              {navItems.find((n) => n.path === location.pathname)?.label ?? "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                className="appearance-none rounded-lg px-3 md:px-4 py-1.5 pr-7 md:pr-8 text-xs text-foreground focus:outline-none transition-all cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--surface)), hsl(var(--muted) / 0.5))`,
                  border: "1px solid hsl(var(--border) / 0.5)",
                }}
              >
                <option>All Sources</option>
                <option>Marketing DB</option>
                <option>Sales DB</option>
                <option>API Docs</option>
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path d="M1 1L5 5L9 1" stroke="hsl(var(--muted-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main
          className="flex-1 overflow-hidden"
          style={{
            background: `linear-gradient(160deg, hsl(222 47% 5%) 0%, hsl(260 35% 9%) 40%, hsl(300 30% 8%) 70%, hsl(222 47% 4%) 100%)`,
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
