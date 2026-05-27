"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Palette, Blocks, Layout, GitFork, Monitor, FolderOpen,
  ArrowUpRight, TrendingUp, Clock, Zap,
} from "lucide-react";
import { metrics, activity, colorScales } from "@/lib/data";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
};

const QUICK_NAV = [
  { label: "Design System", desc: "Colors, typography, tokens", icon: Palette, href: "/design-system", color: "#6366F1" },
  { label: "Components", desc: "48 production-ready components", icon: Blocks, href: "/components", color: "#8B5CF6" },
  { label: "Wireframes", desc: "67 wireframes across 8 flows", icon: Layout, href: "/wireframes", color: "#06B6D4" },
  { label: "User Flows", desc: "14 interactive flow diagrams", icon: GitFork, href: "/flows", color: "#10B981" },
  { label: "Screens", desc: "124 final UI screen designs", icon: Monitor, href: "/screens", color: "#F59E0B" },
  { label: "Assets", desc: "Logos, icons, illustrations", icon: FolderOpen, href: "/assets", color: "#EF4444" },
];

const TIMELINE = [
  { version: "v3.2", date: "May 2026", title: "Motion system overhaul", desc: "Complete animation token redesign with 7 presets" },
  { version: "v3.1", date: "Apr 2026", title: "Component refresh", desc: "48 components updated to new design language" },
  { version: "v3.0", date: "Mar 2026", title: "Dark mode system", desc: "Full dark-first color system with semantic tokens" },
  { version: "v2.5", date: "Jan 2026", title: "Typography scale", desc: "Syne + Outfit pairing, 11-step type scale" },
];

export default function OverviewPage() {
  const primaryColors = colorScales[0].colors.slice(4, 8);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      {/* Hero */}
      <motion.section variants={stagger} initial="initial" animate="animate" className="space-y-6">
        <motion.div variants={fadeUp} className="space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-mono"
              style={{
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.2)",
                color: "var(--accent-hover)",
                fontFamily: "DM Mono, monospace",
                letterSpacing: "0.06em",
              }}
            >
              v3.2.0 — STABLE
            </span>
            <span
              className="px-3 py-1 rounded-full text-xs font-mono"
              style={{
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
                color: "#10B981",
                fontFamily: "DM Mono, monospace",
                letterSpacing: "0.06em",
              }}
            >
              PRODUCTION READY
            </span>
          </div>

          <div className="relative">
            <h1
              className="text-5xl font-bold leading-tight"
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
              }}
            >
              Design System
              <br />
              <span style={{
                background: "linear-gradient(135deg, #818CF8, #A78BFA, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                & Wireframe Viewer
              </span>
            </h1>
          </div>

          <p className="text-lg max-w-2xl" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
            A centralized space to explore the complete visual language — from design tokens
            to production-ready components, wireframes, and user flows.
          </p>
        </motion.div>

        {/* Color strip */}
        <motion.div variants={fadeUp} className="flex items-center gap-2">
          {primaryColors.map((c) => (
            <div
              key={c.name}
              className="w-8 h-8 rounded-lg cursor-pointer transition-transform hover:scale-110"
              style={{ background: c.hex }}
              title={`${c.name}: ${c.hex}`}
            />
          ))}
          <span className="ml-2 text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
            Primary scale
          </span>
        </motion.div>
      </motion.section>

      {/* Metrics */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="grid grid-cols-3 gap-4 lg:grid-cols-6">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="rounded-xl p-4 text-center"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <p
                className="text-2xl font-bold"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)", fontWeight: 700 }}
              >
                {m.value}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>{m.label}</p>
              {m.delta && (
                <p className="text-xs mt-1 flex items-center justify-center gap-0.5" style={{ color: "#10B981" }}>
                  <TrendingUp size={10} />
                  {m.delta}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Quick Navigation */}
      <section className="space-y-4">
        <SectionHeader title="Navigate" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {QUICK_NAV.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
              >
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="group p-5 rounded-xl cursor-pointer transition-all"
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border)",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-active)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: `${item.color}18`, color: item.color }}
                      >
                        <Icon size={18} />
                      </div>
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: "var(--text-tertiary)" }}
                      />
                    </div>
                    <p className="font-semibold text-sm mb-1" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>
                      {item.label}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{item.desc}</p>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Two columns: Timeline + Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Timeline */}
        <section className="space-y-4">
          <SectionHeader title="Changelog" />
          <div
            className="rounded-xl p-5 space-y-5"
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
          >
            {TIMELINE.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(99,102,241,0.15)", color: "var(--accent-hover)" }}
                  >
                    <Zap size={10} />
                  </div>
                  {i < TIMELINE.length - 1 && (
                    <div className="w-px flex-1 mt-2" style={{ background: "var(--border)", minHeight: "20px" }} />
                  )}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xs font-mono px-1.5 py-0.5 rounded"
                      style={{
                        background: "var(--bg-elevated)",
                        color: "var(--accent-hover)",
                        fontFamily: "DM Mono, monospace",
                        fontSize: "10px",
                      }}
                    >
                      {item.version}
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>{item.date}</span>
                  </div>
                  <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Activity */}
        <section className="space-y-4">
          <SectionHeader title="Recent Activity" />
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
          >
            {activity.slice(0, 6).map((act, i) => (
              <div
                key={act.id}
                className="flex items-start gap-3 px-5 py-3 transition-colors"
                style={{ borderBottom: i < 5 ? "1px solid var(--border)" : "none" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-elevated)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                    color: "white",
                    fontSize: "10px",
                    fontWeight: 600,
                    fontFamily: "Syne, sans-serif",
                  }}
                >
                  {act.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{act.user}</span>
                    {" "}{act.action}{" "}
                    <span style={{ color: "var(--text-primary)" }}>{act.target}</span>
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={10} style={{ color: "var(--text-tertiary)" }} />
                    <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>{act.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3">
      <h2
        className="text-sm font-semibold"
        style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif", fontWeight: 600 }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
    </div>
  );
}
