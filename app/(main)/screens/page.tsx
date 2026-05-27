"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Smartphone, Tablet, X, ExternalLink } from "lucide-react";
import { screens } from "@/lib/data";
import type { Screen } from "@/lib/types";

const STATUS_CONFIG = {
  final: { color: "#10B981", label: "Final" },
  wip: { color: "#F59E0B", label: "WIP" },
  concept: { color: "#6B7180", label: "Concept" },
};

const DEVICE_ICONS = { desktop: Monitor, mobile: Smartphone, tablet: Tablet };
const DEVICE_LABELS = { desktop: "Desktop", mobile: "Mobile", tablet: "Tablet" };
const CATEGORIES = ["All", "Dashboard", "Auth", "Design System", "Settings", "Mobile", "Docs"];

function ScreenCard({ screen, selected, onSelect }: { screen: Screen; selected: boolean; onSelect: () => void }) {
  const sc = STATUS_CONFIG[screen.status];
  const DeviceIcon = DEVICE_ICONS[screen.device];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className="rounded-xl overflow-hidden cursor-pointer group"
      style={{
        background: "var(--bg-surface)",
        border: selected ? "1px solid rgba(99,102,241,0.5)" : "1px solid var(--border)",
        boxShadow: selected ? "0 0 0 2px rgba(99,102,241,0.1)" : "none",
      }}
      onMouseEnter={(e) => { if (!selected) e.currentTarget.style.borderColor = "var(--border-active)"; }}
      onMouseLeave={(e) => { if (!selected) e.currentTarget.style.borderColor = "var(--border)"; }}
    >
      {/* Screen preview */}
      <div
        className="aspect-video relative overflow-hidden flex items-center justify-center"
        style={{ background: screen.bgColor }}
      >
        {/* Fake UI chrome inside device */}
        <div className="absolute inset-2 rounded-lg overflow-hidden opacity-60"
          style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="h-5 flex items-center gap-1 px-2" style={{ background: "rgba(0,0,0,0.3)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />)}
          </div>
          <div className="p-2 space-y-1.5">
            <div className="h-2 rounded" style={{ background: "rgba(255,255,255,0.1)", width: "60%" }} />
            <div className="h-1.5 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "90%" }} />
            <div className="h-1.5 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "75%" }} />
          </div>
        </div>

        {/* Device indicator */}
        <div className="absolute top-2 right-2 p-1 rounded-md"
          style={{ background: "rgba(0,0,0,0.4)", color: "rgba(255,255,255,0.6)" }}>
          <DeviceIcon size={10} />
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "rgba(99,102,241,0.9)" }}>
            <ExternalLink size={13} className="text-white" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="text-xs font-semibold" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{screen.name}</p>
          <span className="text-xs flex-shrink-0 flex items-center gap-1" style={{ color: sc.color }}>
            <span className="w-1 h-1 rounded-full" style={{ background: sc.color }} />
            {sc.label}
          </span>
        </div>
        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{screen.category} · {DEVICE_LABELS[screen.device]}</p>
      </div>
    </motion.div>
  );
}

export default function ScreensPage() {
  const [category, setCategory] = useState("All");
  const [device, setDevice] = useState<string>("All");
  const [selected, setSelected] = useState<Screen | null>(null);

  const filtered = screens.filter((s) =>
    (category === "All" || s.category === category) &&
    (device === "All" || s.device === device)
  );

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
          Screens
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>Final UI screen designs across all devices and flows.</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex gap-1">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)}
              className="px-3 py-1.5 rounded-lg text-xs transition-colors"
              style={{
                background: category === cat ? "rgba(99,102,241,0.15)" : "var(--bg-surface)",
                color: category === cat ? "var(--accent-hover)" : "var(--text-secondary)",
                border: `1px solid ${category === cat ? "rgba(99,102,241,0.3)" : "var(--border)"}`,
              }}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex gap-1 ml-auto">
          {(["All", "desktop", "mobile", "tablet"] as const).map((d) => (
            <button key={d} onClick={() => setDevice(d)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors capitalize"
              style={{
                background: device === d ? "rgba(99,102,241,0.15)" : "var(--bg-surface)",
                color: device === d ? "var(--accent-hover)" : "var(--text-secondary)",
                border: `1px solid ${device === d ? "rgba(99,102,241,0.3)" : "var(--border)"}`,
              }}>
              {d !== "All" && (() => { const Icon = DEVICE_ICONS[d as keyof typeof DEVICE_ICONS]; return <Icon size={11} />; })()}
              {d === "All" ? "All Devices" : d}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((screen) => (
            <ScreenCard
              key={screen.id}
              screen={screen}
              selected={selected?.id === screen.id}
              onSelect={() => setSelected(selected?.id === screen.id ? null : screen)}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-8"
            style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="rounded-2xl overflow-hidden max-w-2xl w-full"
              style={{ background: "var(--bg-surface)", border: "1px solid var(--border-active)" }}
            >
              <div className="aspect-video" style={{ background: selected.bgColor, position: "relative" }}>
                <div className="absolute inset-4 rounded-xl overflow-hidden opacity-60"
                  style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div className="h-8 flex items-center gap-2 px-3" style={{ background: "rgba(0,0,0,0.3)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    {[1,2,3].map(i => <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />)}
                    <div className="flex-1 h-3 rounded-full ml-2" style={{ background: "rgba(255,255,255,0.1)" }} />
                  </div>
                  <div className="p-4 grid grid-cols-3 gap-3">
                    {[1,2,3,4,5,6].map(i => <div key={i} className="h-10 rounded-lg" style={{ background: "rgba(255,255,255,0.07)" }} />)}
                  </div>
                </div>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold" style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)" }}>{selected.name}</h3>
                  <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                    {selected.category} · {DEVICE_LABELS[selected.device]} · {STATUS_CONFIG[selected.status].label}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-full text-xs"
                        style={{ background: "var(--bg-elevated)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 rounded-lg"
                  style={{ background: "var(--bg-elevated)", color: "var(--text-secondary)" }}>
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
