"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Grid, List, CheckCircle, Clock, AlertCircle, X, Tag } from "lucide-react";
import { wireframes } from "@/lib/data";
import type { Wireframe } from "@/lib/types";

const FLOWS = ["All", "Onboarding", "Core", "Auth", "Settings", "Mobile"];

const STATUS_CONFIG = {
  approved: { icon: CheckCircle, color: "#10B981", bg: "rgba(16,185,129,0.1)", label: "Approved" },
  review: { icon: Clock, color: "#F59E0B", bg: "rgba(245,158,11,0.1)", label: "Review" },
  draft: { icon: AlertCircle, color: "#6B7180", bg: "rgba(107,113,128,0.1)", label: "Draft" },
};

// Wireframe mockup shapes
function WireframeMockup({ id, name }: { id: string; name: string }) {
  const layouts = [
    // Layout 0: Dashboard
    <>
      <div className="h-3 rounded mb-2" style={{ background: "var(--bg-overlay)", width: "40%" }} />
      <div className="grid grid-cols-3 gap-1 mb-2">
        {[1,2,3].map(i => <div key={i} className="h-6 rounded" style={{ background: "var(--bg-overlay)" }} />)}
      </div>
      <div className="h-10 rounded" style={{ background: "var(--bg-overlay)", opacity: 0.6 }} />
    </>,
    // Layout 1: Form
    <>
      <div className="h-2 rounded mb-3 mx-auto" style={{ background: "var(--bg-overlay)", width: "60%" }} />
      {[1,2,3].map(i => (
        <div key={i} className="mb-2">
          <div className="h-1.5 rounded mb-1" style={{ background: "var(--bg-overlay)", width: "30%" }} />
          <div className="h-4 rounded" style={{ background: "var(--bg-overlay)", opacity: 0.6 }} />
        </div>
      ))}
      <div className="h-4 rounded mt-1" style={{ background: "rgba(99,102,241,0.3)", width: "50%", margin: "0 auto" }} />
    </>,
    // Layout 2: Content
    <>
      <div className="h-8 rounded mb-2" style={{ background: "var(--bg-overlay)" }} />
      <div className="space-y-1.5">
        {[1,2,3,4].map(i => <div key={i} className="h-1.5 rounded" style={{ background: "var(--bg-overlay)", width: i % 3 === 0 ? "75%" : "100%", opacity: 0.7 }} />)}
      </div>
    </>,
    // Layout 3: Two-column
    <>
      <div className="flex gap-2 h-full">
        <div className="w-1/3 rounded space-y-1.5">
          {[1,2,3,4,5].map(i => <div key={i} className="h-3 rounded" style={{ background: "var(--bg-overlay)", opacity: 0.8 }} />)}
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="h-4 rounded" style={{ background: "var(--bg-overlay)", width: "60%" }} />
          {[1,2].map(i => <div key={i} className="h-8 rounded" style={{ background: "var(--bg-overlay)", opacity: 0.6 }} />)}
        </div>
      </div>
    </>,
  ];

  const idx = parseInt(id.replace("w", "")) % layouts.length;
  return (
    <div className="w-full h-full p-3 flex flex-col justify-start">
      {/* Mockup header bar */}
      <div className="flex items-center gap-1 mb-2">
        {[1,2,3].map(i => <div key={i} className="w-2 h-2 rounded-full" style={{ background: "var(--bg-overlay)" }} />)}
        <div className="flex-1 h-2 rounded-full ml-2" style={{ background: "var(--bg-overlay)", opacity: 0.5 }} />
      </div>
      {layouts[idx]}
    </div>
  );
}

export default function WireframesPage() {
  const [flow, setFlow] = useState("All");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<Wireframe | null>(null);
  const [zoom, setZoom] = useState(100);

  const filtered = wireframes.filter((w) =>
    (flow === "All" || w.flow === flow) &&
    (search === "" || w.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-6 py-4 flex-shrink-0 flex-wrap"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-surface)" }}>
          <div className="relative">
            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-tertiary)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search wireframes..."
              className="pl-8 pr-4 py-1.5 rounded-lg text-xs outline-none"
              style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", width: "200px" }}
            />
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            {FLOWS.map((f) => (
              <button key={f} onClick={() => setFlow(f)}
                className="px-3 py-1.5 rounded-lg text-xs transition-colors"
                style={{
                  background: flow === f ? "rgba(99,102,241,0.15)" : "var(--bg-elevated)",
                  color: flow === f ? "var(--accent-hover)" : "var(--text-secondary)",
                  border: `1px solid ${flow === f ? "rgba(99,102,241,0.3)" : "var(--border)"}`,
                }}>
                {f}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg p-1" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
              <button onClick={() => setView("grid")} className="p-1.5 rounded transition-colors"
                style={{ background: view === "grid" ? "var(--bg-overlay)" : "transparent", color: view === "grid" ? "var(--text-primary)" : "var(--text-tertiary)" }}>
                <Grid size={13} />
              </button>
              <button onClick={() => setView("list")} className="p-1.5 rounded transition-colors"
                style={{ background: view === "list" ? "var(--bg-overlay)" : "transparent", color: view === "list" ? "var(--text-primary)" : "var(--text-tertiary)" }}>
                <List size={13} />
              </button>
            </div>

            <div className="flex items-center gap-1 text-xs" style={{ color: "var(--text-tertiary)" }}>
              <button onClick={() => setZoom(Math.max(50, zoom - 25))} className="w-6 h-6 rounded flex items-center justify-center"
                style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>−</button>
              <span className="w-10 text-center font-mono" style={{ fontFamily: "DM Mono, monospace", fontSize: "10px" }}>{zoom}%</span>
              <button onClick={() => setZoom(Math.min(150, zoom + 25))} className="w-6 h-6 rounded flex items-center justify-center"
                style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>+</button>
            </div>

            <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
              {filtered.length} frames
            </span>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto p-6"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}>
          {view === "grid" ? (
            <div className="grid gap-4"
              style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${Math.round(220 * zoom / 100)}px, 1fr))` }}>
              <AnimatePresence mode="popLayout">
                {filtered.map((wf) => {
                  const sc = STATUS_CONFIG[wf.status];
                  const StatusIcon = sc.icon;
                  return (
                    <motion.div
                      key={wf.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => setSelected(selected?.id === wf.id ? null : wf)}
                      className="rounded-xl cursor-pointer overflow-hidden group"
                      style={{
                        background: "var(--bg-surface)",
                        border: selected?.id === wf.id ? "1px solid rgba(99,102,241,0.5)" : "1px solid var(--border)",
                        boxShadow: selected?.id === wf.id ? "0 0 0 2px rgba(99,102,241,0.1)" : "none",
                      }}
                      whileHover={{ y: -3 }}
                      onMouseEnter={(e) => { if (selected?.id !== wf.id) e.currentTarget.style.borderColor = "var(--border-active)"; }}
                      onMouseLeave={(e) => { if (selected?.id !== wf.id) e.currentTarget.style.borderColor = "var(--border)"; }}
                    >
                      {/* Mockup area */}
                      <div className="aspect-[4/3] overflow-hidden" style={{ background: "var(--bg-elevated)" }}>
                        <WireframeMockup id={wf.id} name={wf.name} />
                      </div>

                      {/* Info */}
                      <div className="p-3">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <p className="text-xs font-semibold leading-snug" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{wf.name}</p>
                          <span className="flex items-center gap-1 flex-shrink-0 px-1.5 py-0.5 rounded text-xs"
                            style={{ background: sc.bg, color: sc.color, fontSize: "10px" }}>
                            <StatusIcon size={9} />
                            {sc.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>{wf.flow}</span>
                          <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace", fontSize: "10px" }}>{wf.version}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="space-y-2 max-w-3xl">
              {filtered.map((wf) => {
                const sc = STATUS_CONFIG[wf.status];
                const StatusIcon = sc.icon;
                return (
                  <motion.div
                    key={wf.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => setSelected(selected?.id === wf.id ? null : wf)}
                    className="flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all"
                    style={{
                      background: "var(--bg-surface)",
                      border: selected?.id === wf.id ? "1px solid rgba(99,102,241,0.4)" : "1px solid var(--border)",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-active)"; }}
                    onMouseLeave={(e) => { if (selected?.id !== wf.id) e.currentTarget.style.borderColor = "var(--border)"; }}
                  >
                    <div className="w-12 h-9 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "var(--bg-elevated)" }}>
                      <WireframeMockup id={wf.id} name={wf.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{wf.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{wf.flow} · {wf.author}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>{wf.version}</span>
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                        style={{ background: sc.bg, color: sc.color }}>
                        <StatusIcon size={10} />
                        {sc.label}
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>{wf.date}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 300, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="flex-shrink-0 overflow-hidden"
            style={{ borderLeft: "1px solid var(--border)", background: "var(--bg-surface)" }}
          >
            <div className="w-[300px] p-5 space-y-5">
              <div className="flex items-start justify-between">
                <h3 className="font-bold text-sm leading-snug pr-4" style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)" }}>{selected.name}</h3>
                <button onClick={() => setSelected(null)}><X size={14} style={{ color: "var(--text-tertiary)" }} /></button>
              </div>

              <div className="aspect-[4/3] rounded-xl overflow-hidden" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
                <WireframeMockup id={selected.id} name={selected.name} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Flow", value: selected.flow },
                  { label: "Version", value: selected.version },
                  { label: "Author", value: selected.author },
                  { label: "Updated", value: selected.date },
                ].map((m) => (
                  <div key={m.label} className="p-3 rounded-lg" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
                    <p className="text-xs mb-0.5" style={{ color: "var(--text-tertiary)", fontSize: "10px" }}>{m.label}</p>
                    <p className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{m.value}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider mb-2" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>Notes</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{selected.notes}</p>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider mb-2" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                      style={{ background: "var(--bg-overlay)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}>
                      <Tag size={9} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
