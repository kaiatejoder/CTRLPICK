"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Palette, Blocks, Layers, Layout, GitFork,
  Monitor, FolderOpen, BookOpen, Search, ChevronLeft, ChevronRight,
  Dot, Zap, Settings, HelpCircle, ChevronDown,
} from "lucide-react";
import { useAppStore } from "@/store/app";
import { cn } from "@/lib/cn";
import { recentPages } from "@/lib/data";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/overview" },
  { id: "design-system", label: "Design System", icon: Palette, href: "/design-system", children: [
    { label: "Colors", href: "/design-system#colors" },
    { label: "Typography", href: "/design-system#typography" },
    { label: "Spacing", href: "/design-system#spacing" },
    { label: "Motion", href: "/design-system#motion" },
  ]},
  { id: "components", label: "Components", icon: Blocks, href: "/components" },
  { id: "wireframes", label: "Wireframes", icon: Layout, href: "/wireframes" },
  { id: "flows", label: "User Flows", icon: GitFork, href: "/flows" },
  { id: "screens", label: "Screens", icon: Monitor, href: "/screens" },
  { id: "assets", label: "Assets", icon: FolderOpen, href: "/assets" },
  { id: "docs", label: "Documentation", icon: BookOpen, href: "/docs" },
];

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard, Palette, Blocks, Layout,
};

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 60 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-full flex-shrink-0 overflow-hidden"
      style={{
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-14 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
        <motion.div
          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
          whileHover={{ scale: 1.05 }}
        >
          <Zap size={14} className="text-white" />
        </motion.div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <span className="font-display font-700 text-sm tracking-tight whitespace-nowrap" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "var(--text-primary)" }}>
                DesignSys
              </span>
              <span className="block text-xs font-mono" style={{ fontFamily: "DM Mono, monospace", color: "var(--text-tertiary)", fontSize: "10px" }}>
                v3.2.0
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Search */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-3 py-3 flex-shrink-0"
          >
            <button
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                color: "var(--text-tertiary)",
              }}
            >
              <Search size={13} />
              <span style={{ fontSize: "12px" }}>Search...</span>
              <span className="ml-auto font-mono text-xs px-1 py-0.5 rounded" style={{ background: "var(--bg-overlay)", fontSize: "10px" }}>⌘K</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-1">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-2 py-2 uppercase tracking-wider"
              style={{ fontSize: "10px", fontFamily: "DM Mono, monospace", color: "var(--text-tertiary)", fontWeight: 500 }}
            >
              Navigation
            </motion.p>
          )}
        </AnimatePresence>

        <div className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <div key={item.id}>
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ x: sidebarCollapsed ? 0 : 2 }}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors group relative",
                      sidebarCollapsed && "justify-center"
                    )}
                    style={{
                      background: active ? "rgba(99,102,241,0.12)" : "transparent",
                      color: active ? "var(--accent-hover)" : "var(--text-secondary)",
                    }}
                  >
                    {active && (
                      <motion.div
                        layoutId="sidebar-indicator"
                        className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full"
                        style={{ background: "var(--accent)" }}
                      />
                    )}
                    <Icon size={15} className="flex-shrink-0" />
                    <AnimatePresence>
                      {!sidebarCollapsed && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-sm whitespace-nowrap flex-1"
                          style={{ fontWeight: active ? 500 : 400 }}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Recent */}
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6"
            >
              <p
                className="px-2 py-2 uppercase tracking-wider"
                style={{ fontSize: "10px", fontFamily: "DM Mono, monospace", color: "var(--text-tertiary)", fontWeight: 500 }}
              >
                Recent
              </p>
              {recentPages.map((page) => {
                const Icon = ICON_MAP[page.icon] || Dot;
                return (
                  <Link href={page.href} key={page.href}>
                    <div
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                      style={{ color: "var(--text-tertiary)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--bg-elevated)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-tertiary)"; e.currentTarget.style.background = "transparent"; }}
                    >
                      <Dot size={14} />
                      <span className="text-xs truncate">{page.label}</span>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Bottom: User */}
      <div className="flex-shrink-0 p-3" style={{ borderTop: "1px solid var(--border)" }}>
        {!sidebarCollapsed ? (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-elevated)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)", color: "white", fontFamily: "Syne, sans-serif" }}
            >
              CT
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm truncate" style={{ color: "var(--text-primary)", fontWeight: 500 }}>Carlos T.</p>
              <p className="text-xs truncate" style={{ color: "var(--text-tertiary)", fontSize: "11px" }}>hello@steasyapp.com</p>
            </div>
            <Settings size={13} style={{ color: "var(--text-tertiary)" }} />
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold cursor-pointer"
              style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)", color: "white" }}
            >
              CT
            </div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <motion.button
        onClick={toggleSidebar}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full flex items-center justify-center z-10 transition-colors"
        style={{
          background: "var(--bg-overlay)",
          border: "1px solid var(--border-active)",
          color: "var(--text-tertiary)",
        }}
        whileHover={{ scale: 1.1, color: "var(--text-primary)" }}
        whileTap={{ scale: 0.95 }}
      >
        {sidebarCollapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
      </motion.button>
    </motion.aside>
  );
}
