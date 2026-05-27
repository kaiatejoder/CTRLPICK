"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Share2, Download, ChevronRight, Bell, Moon, Sun, Users } from "lucide-react";
import { useState } from "react";

const BREADCRUMB_MAP: Record<string, string[]> = {
  "/overview": ["Overview"],
  "/design-system": ["Design System"],
  "/components": ["Design System", "Components"],
  "/wireframes": ["Wireframes"],
  "/flows": ["Wireframes", "User Flows"],
  "/screens": ["Screens"],
  "/assets": ["Assets"],
  "/docs": ["Documentation"],
};

const STATUS_COLORS: Record<string, string> = {
  "In Progress": "#F59E0B",
  "Live": "#10B981",
  "Review": "#6366F1",
};

const COLLABORATORS = [
  { initials: "SM", color: "#6366F1" },
  { initials: "CT", color: "#8B5CF6" },
  { initials: "AR", color: "#10B981" },
  { initials: "MH", color: "#F59E0B" },
];

export default function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const crumbs = BREADCRUMB_MAP[pathname] ?? [pathname.slice(1)];
  const status = "In Progress";

  return (
    <header
      className="flex items-center justify-between px-5 h-14 flex-shrink-0 z-10"
      style={{
        background: "rgba(13,13,26,0.8)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5">
        <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>DesignSys</span>
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <ChevronRight size={12} style={{ color: "var(--text-tertiary)" }} />
            <span
              className="text-xs font-medium"
              style={{ color: i === crumbs.length - 1 ? "var(--text-primary)" : "var(--text-secondary)" }}
            >
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Status */}
        <div
          className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            color: STATUS_COLORS[status],
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: STATUS_COLORS[status] }} />
          {status}
        </div>

        {/* Collaborators */}
        <div className="flex items-center -space-x-2">
          {COLLABORATORS.map((c) => (
            <motion.div
              key={c.initials}
              whileHover={{ scale: 1.15, zIndex: 10 }}
              className="w-6 h-6 rounded-full flex items-center justify-center text-white border-2 cursor-pointer"
              style={{
                background: c.color,
                borderColor: "var(--bg-surface)",
                fontSize: "9px",
                fontWeight: 600,
                fontFamily: "Syne, sans-serif",
              }}
            >
              {c.initials}
            </motion.div>
          ))}
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs cursor-pointer ml-2"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              color: "var(--text-tertiary)",
            }}
          >
            <Users size={10} />
          </div>
        </div>

        <div className="w-px h-5" style={{ background: "var(--border)" }} />

        {/* Search */}
        <IconButton onClick={() => {}}>
          <Search size={14} />
        </IconButton>

        {/* Dark/Light toggle */}
        <IconButton onClick={() => setDark(!dark)}>
          {dark ? <Moon size={14} /> : <Sun size={14} />}
        </IconButton>

        {/* Notifications */}
        <IconButton onClick={() => {}}>
          <div className="relative">
            <Bell size={14} />
            <span
              className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--accent)" }}
            />
          </div>
        </IconButton>

        <div className="w-px h-5" style={{ background: "var(--border)" }} />

        {/* Share */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <Share2 size={12} />
          Share
        </motion.button>

        {/* Export */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{
            background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
            color: "white",
          }}
        >
          <Download size={12} />
          Export
        </motion.button>
      </div>
    </header>
  );
}

function IconButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
      style={{ color: "var(--text-secondary)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--bg-elevated)";
        e.currentTarget.style.color = "var(--text-primary)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--text-secondary)";
      }}
    >
      {children}
    </motion.button>
  );
}
