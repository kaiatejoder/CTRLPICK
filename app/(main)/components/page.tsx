"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Blocks } from "lucide-react";
import { components } from "@/lib/data";
import type { Component } from "@/lib/types";

const CATEGORIES = ["All", "Actions", "Forms", "Data", "Layout", "Navigation", "Overlay", "Feedback", "Display"];

const STATUS_STYLES: Record<string, { bg: string; color: string }> = {
  stable: { bg: "rgba(16,185,129,0.1)", color: "#10B981" },
  beta: { bg: "rgba(245,158,11,0.1)", color: "#F59E0B" },
  deprecated: { bg: "rgba(239,68,68,0.1)", color: "#EF4444" },
};

// Minimal component previews
function ComponentPreview({ id }: { id: string }) {
  const previews: Record<string, React.ReactNode> = {
    btn: (
      <div className="flex gap-2 items-center flex-wrap justify-center">
        <div className="px-4 py-2 rounded-lg text-xs font-medium" style={{ background: "#6366F1", color: "white" }}>Primary</div>
        <div className="px-4 py-2 rounded-lg text-xs font-medium" style={{ background: "var(--bg-overlay)", color: "var(--text-primary)", border: "1px solid var(--border)" }}>Secondary</div>
        <div className="px-4 py-2 rounded-lg text-xs font-medium" style={{ color: "var(--text-secondary)" }}>Ghost</div>
      </div>
    ),
    inp: (
      <div className="w-full space-y-2">
        <div className="px-3 py-2 rounded-lg w-full text-xs" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>Placeholder text...</div>
        <div className="px-3 py-2 rounded-lg w-full text-xs" style={{ background: "var(--bg-elevated)", border: "1px solid #EF4444", color: "var(--text-primary)" }}>Error state</div>
      </div>
    ),
    bdg: (
      <div className="flex gap-2 flex-wrap justify-center">
        {["stable", "beta", "new"].map((s) => (
          <span key={s} className="px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(99,102,241,0.15)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.2)" }}>{s}</span>
        ))}
      </div>
    ),
    crd: (
      <div className="w-full rounded-xl p-4 space-y-2" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
        <div className="h-2 w-16 rounded-full" style={{ background: "var(--border-active)" }} />
        <div className="h-1.5 w-full rounded-full" style={{ background: "var(--border)" }} />
        <div className="h-1.5 w-3/4 rounded-full" style={{ background: "var(--border)" }} />
      </div>
    ),
    tab: (
      <div className="w-full space-y-2">
        <div className="flex gap-1">
          {["Tab 1", "Tab 2", "Tab 3"].map((t, i) => (
            <div key={t} className="px-3 py-1.5 rounded-lg text-xs" style={{
              background: i === 0 ? "var(--bg-overlay)" : "transparent",
              color: i === 0 ? "var(--text-primary)" : "var(--text-secondary)",
              borderBottom: i === 0 ? "1px solid var(--accent)" : "none",
            }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    prg: (
      <div className="w-full space-y-2">
        {[70, 45, 90].map((v, i) => (
          <div key={i} className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-overlay)" }}>
            <div className="h-full rounded-full" style={{ width: `${v}%`, background: "linear-gradient(90deg, #6366F1, #8B5CF6)" }} />
          </div>
        ))}
      </div>
    ),
    tst: (
      <div className="w-full space-y-2">
        {[
          { type: "success", label: "Operation completed", color: "#10B981" },
          { type: "warning", label: "Please review changes", color: "#F59E0B" },
        ].map((t) => (
          <div key={t.type} className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs" style={{ background: "var(--bg-elevated)", border: `1px solid ${t.color}30`, color: "var(--text-primary)" }}>
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: t.color }} />
            {t.label}
          </div>
        ))}
      </div>
    ),
    avt: (
      <div className="flex gap-2 justify-center items-center">
        {["SM", "CT", "AR"].map((i) => (
          <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)", fontFamily: "Syne, sans-serif" }}>
            {i}
          </div>
        ))}
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs"
          style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>
          +5
        </div>
      </div>
    ),
  };

  return (
    <div className="w-full h-24 rounded-lg flex items-center justify-center p-4 overflow-hidden"
      style={{ background: "var(--bg-base)", border: "1px solid var(--border)" }}>
      {previews[id] ?? (
        <div className="flex items-center justify-center opacity-30">
          <Blocks size={20} style={{ color: "var(--text-tertiary)" }} />
        </div>
      )}
    </div>
  );
}

export default function ComponentsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Component | null>(null);

  const filtered = components.filter((c) =>
    (category === "All" || c.category === category) &&
    (search === "" || c.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main grid */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
              Components
            </h1>
            <p className="mt-1" style={{ color: "var(--text-secondary)" }}>{components.length} components across {CATEGORIES.length - 1} categories</p>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-tertiary)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search components..."
              className="pl-8 pr-4 py-2 rounded-lg text-sm outline-none"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
                color: "var(--text-primary)",
                width: "240px",
              }}
            />
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="px-3 py-1.5 rounded-lg text-xs transition-colors"
                style={{
                  background: category === cat ? "rgba(99,102,241,0.15)" : "var(--bg-surface)",
                  color: category === cat ? "var(--accent-hover)" : "var(--text-secondary)",
                  border: `1px solid ${category === cat ? "rgba(99,102,241,0.3)" : "var(--border)"}`,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((comp) => {
              const ss = STATUS_STYLES[comp.status];
              return (
                <motion.div
                  key={comp.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelected(selected?.id === comp.id ? null : comp)}
                  className="rounded-xl p-4 cursor-pointer space-y-3 transition-all"
                  style={{
                    background: "var(--bg-surface)",
                    border: selected?.id === comp.id ? "1px solid rgba(99,102,241,0.4)" : "1px solid var(--border)",
                  }}
                  whileHover={{ y: -2 }}
                  onMouseEnter={(e) => { if (selected?.id !== comp.id) e.currentTarget.style.borderColor = "var(--border-active)"; }}
                  onMouseLeave={(e) => { if (selected?.id !== comp.id) e.currentTarget.style.borderColor = "var(--border)"; }}
                >
                  <ComponentPreview id={comp.id} />
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{comp.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>{comp.category}</p>
                    </div>
                    <span className="px-1.5 py-0.5 rounded text-xs capitalize" style={{ background: ss.bg, color: ss.color, fontSize: "10px" }}>
                      {comp.status}
                    </span>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {comp.variants.slice(0, 3).map((v) => (
                      <span key={v} className="px-1.5 py-0.5 rounded text-xs font-mono"
                        style={{ background: "var(--bg-elevated)", color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace", fontSize: "10px" }}>
                        {v}
                      </span>
                    ))}
                    {comp.variants.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-xs font-mono"
                        style={{ background: "var(--bg-elevated)", color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace", fontSize: "10px" }}>
                        +{comp.variants.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="flex-shrink-0 overflow-hidden"
            style={{ borderLeft: "1px solid var(--border)", background: "var(--bg-surface)" }}
          >
            <div className="p-6 w-80 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg" style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)" }}>{selected.name}</h3>
                  <button onClick={() => setSelected(null)} className="text-xs" style={{ color: "var(--text-tertiary)" }}>✕</button>
                </div>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{selected.description}</p>
              </div>

              <div>
                <ComponentPreview id={selected.id} />
              </div>

              <DetailSection title="Variants">
                <div className="flex flex-wrap gap-1.5">
                  {selected.variants.map((v) => (
                    <span key={v} className="px-2 py-1 rounded-lg text-xs font-mono"
                      style={{ background: "var(--bg-elevated)", color: "var(--text-secondary)", border: "1px solid var(--border)", fontFamily: "DM Mono, monospace" }}>
                      {v}
                    </span>
                  ))}
                </div>
              </DetailSection>

              <DetailSection title="Design Tokens">
                <div className="space-y-1">
                  {selected.tokens.map((t) => (
                    <div key={t} className="flex items-center gap-2 px-2 py-1.5 rounded-lg"
                      style={{ background: "var(--bg-elevated)" }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
                      <span className="text-xs font-mono" style={{ color: "var(--text-secondary)", fontFamily: "DM Mono, monospace" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </DetailSection>

              <DetailSection title="Usage">
                <div className="rounded-lg p-3 text-xs font-mono" style={{ background: "var(--bg-base)", color: "#A78BFA", fontFamily: "DM Mono, monospace", lineHeight: 1.8 }}>
                  {`import { ${selected.name} } from "@/components/ui"\n\n<${selected.name}\n  variant="primary"\n  size="md"\n/>`}
                </div>
              </DetailSection>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>{title}</p>
      {children}
    </div>
  );
}
