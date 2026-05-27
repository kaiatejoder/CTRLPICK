"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { colorScales, typographyTokens, spacingTokens, motionTokens, shadowTokens, radiusTokens } from "@/lib/data";

type Tab = "colors" | "typography" | "spacing" | "motion" | "shadows" | "radius";

const TABS: { id: Tab; label: string }[] = [
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "motion", label: "Motion" },
  { id: "shadows", label: "Shadows" },
  { id: "radius", label: "Radius" },
];

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState<Tab>("colors");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  function copyToken(val: string) {
    navigator.clipboard.writeText(val);
    setCopiedToken(val);
    setTimeout(() => setCopiedToken(null), 1500);
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2 py-0.5 text-xs font-mono rounded"
            style={{ background: "rgba(99,102,241,0.1)", color: "var(--accent-hover)", fontFamily: "DM Mono, monospace", border: "1px solid rgba(99,102,241,0.2)" }}>
            DESIGN TOKENS
          </span>
        </div>
        <h1 className="text-4xl font-bold" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
          Design System
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>All visual tokens, foundations, and design decisions in one place.</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl w-fit" style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="relative px-4 py-2 rounded-lg text-sm transition-colors"
            style={{ color: activeTab === tab.id ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: activeTab === tab.id ? 500 : 400 }}
          >
            {activeTab === tab.id && (
              <motion.div layoutId="ds-tab" className="absolute inset-0 rounded-lg"
                style={{ background: "var(--bg-overlay)" }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        {activeTab === "colors" && <ColorsTab copyToken={copyToken} copiedToken={copiedToken} />}
        {activeTab === "typography" && <TypographyTab />}
        {activeTab === "spacing" && <SpacingTab />}
        {activeTab === "motion" && <MotionTab />}
        {activeTab === "shadows" && <ShadowsTab />}
        {activeTab === "radius" && <RadiusTab />}
      </motion.div>
    </div>
  );
}

/* ─── Colors ─── */
function ColorsTab({ copyToken, copiedToken }: { copyToken: (v: string) => void; copiedToken: string | null }) {
  return (
    <div className="space-y-10">
      {colorScales.map((scale) => (
        <section key={scale.name} className="space-y-4">
          <TokenSectionHeader title={scale.name} count={scale.colors.length} />
          <div className="grid grid-cols-5 gap-3 lg:grid-cols-10">
            {scale.colors.map((c) => (
              <motion.button
                key={c.name}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => copyToken(c.hex)}
                className="group space-y-2"
                title={`Copy ${c.hex}`}
              >
                <div
                  className="w-full aspect-square rounded-xl relative overflow-hidden"
                  style={{ background: c.hex, border: c.hex === "#F9F9FF" || c.hex === "#F0F0FF" || c.hex === "#EEF2FF" ? "1px solid var(--border)" : "none" }}
                >
                  {copiedToken === c.hex && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-xl">
                      <span className="text-white text-xs font-mono">✓</span>
                    </div>
                  )}
                </div>
                <div className="text-left">
                  <p className="text-xs font-mono" style={{ color: "var(--text-secondary)", fontFamily: "DM Mono, monospace", fontSize: "10px" }}>
                    {c.name}
                  </p>
                  <p className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace", fontSize: "9px" }}>
                    {c.hex}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ─── Typography ─── */
function TypographyTab() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
        {typographyTokens.map((t, i) => (
          <div
            key={t.name}
            className="flex items-center gap-6 px-6 py-5 group transition-colors"
            style={{
              borderBottom: i < typographyTokens.length - 1 ? "1px solid var(--border)" : "none",
              background: "var(--bg-surface)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-elevated)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "var(--bg-surface)"; }}
          >
            <div className="w-32 flex-shrink-0">
              <p className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>{t.name}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-tertiary)", fontSize: "10px" }}>{t.fontFamily}</p>
            </div>
            <div className="flex-1 overflow-hidden">
              <p
                style={{
                  fontFamily: t.fontFamily === "Syne" ? "Syne, sans-serif" : t.fontFamily === "DM Mono" ? "DM Mono, monospace" : "Outfit, sans-serif",
                  fontSize: Math.min(parseInt(t.fontSize), 48) + "px",
                  fontWeight: parseInt(t.fontWeight),
                  lineHeight: t.lineHeight,
                  letterSpacing: t.letterSpacing,
                  color: "var(--text-primary)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {t.sample}
              </p>
            </div>
            <div className="flex gap-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              {[
                { label: "size", value: t.fontSize },
                { label: "weight", value: t.fontWeight },
                { label: "leading", value: t.lineHeight },
              ].map((prop) => (
                <div key={prop.label} className="text-right">
                  <p className="text-xs" style={{ color: "var(--text-tertiary)", fontSize: "10px" }}>{prop.label}</p>
                  <p className="text-xs font-mono" style={{ color: "var(--text-secondary)", fontFamily: "DM Mono, monospace" }}>{prop.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Spacing ─── */
function SpacingTab() {
  return (
    <div className="space-y-2">
      {spacingTokens.map((token) => {
        const rem = token.px === 0 ? "0rem" : `${(token.px / 16).toFixed(4).replace(/\.?0+$/, "")}rem`;
        return (
          <div
            key={token.name}
            className="flex items-center gap-4 px-5 py-3 rounded-xl group transition-colors"
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-active)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
          >
            <span className="w-10 flex-shrink-0 text-xs font-mono" style={{ color: "var(--accent-hover)", fontFamily: "DM Mono, monospace" }}>
              {token.name}
            </span>
            <div className="flex-1 flex items-center">
              {token.px > 0 && (
                <div
                  className="rounded-sm"
                  style={{
                    width: `${Math.min(token.px * 2, 280)}px`,
                    height: "10px",
                    background: "linear-gradient(90deg, rgba(99,102,241,0.5), rgba(139,92,246,0.3))",
                    border: "1px solid rgba(99,102,241,0.25)",
                  }}
                />
              )}
            </div>
            <div className="flex gap-8 flex-shrink-0">
              <TokenMeta label="rem" value={rem} />
              <TokenMeta label="px" value={`${token.px}px`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Motion ─── */
function MotionTab() {
  const [playing, setPlaying] = useState<string | null>(null);

  function play(name: string) {
    setPlaying(name);
    setTimeout(() => setPlaying(null), 600);
  }

  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
      {motionTokens.map((token) => (
        <div
          key={token.name}
          className="p-5 rounded-xl"
          style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{token.name}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{token.usage}</p>
            </div>
            <button
              onClick={() => play(token.name)}
              className="px-3 py-1 rounded-lg text-xs font-mono transition-colors"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--accent-hover)",
                border: "1px solid rgba(99,102,241,0.2)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              ▶ Play
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "var(--bg-overlay)" }}>
              <motion.div
                key={playing === token.name ? "play" : "idle"}
                initial={{ width: "0%" }}
                animate={{ width: playing === token.name ? "100%" : "0%" }}
                transition={{ duration: parseFloat(token.duration) / 1000, ease: "easeInOut" }}
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #6366F1, #8B5CF6)" }}
              />
            </div>
          </div>
          <div className="flex gap-6 mt-3">
            <TokenMeta label="Duration" value={token.duration} />
            <TokenMeta label="Easing" value={token.easing} mono />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Shadows ─── */
function ShadowsTab() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      {shadowTokens.map((s) => (
        <div
          key={s.name}
          className="p-6 rounded-xl flex flex-col items-center gap-4"
          style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
        >
          <div
            className="w-16 h-16 rounded-xl"
            style={{
              background: "var(--bg-elevated)",
              boxShadow: s.value,
              border: "1px solid var(--border)",
            }}
          />
          <div className="text-center">
            <p className="text-sm font-semibold" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>shadow.{s.name}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{s.usage}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Radius ─── */
function RadiusTab() {
  return (
    <div className="grid grid-cols-3 gap-4 lg:grid-cols-5">
      {radiusTokens.map((r) => (
        <div
          key={r.name}
          className="p-5 flex flex-col items-center gap-4"
          style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "12px" }}
        >
          <div
            className="w-14 h-14"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: r.value,
            }}
          />
          <div className="text-center">
            <p className="text-sm font-medium" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{r.name}</p>
            <p className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>{r.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Shared ─── */
function TokenSectionHeader({ title, count }: { title: string; count: number }) {
  return (
    <div className="flex items-center gap-3">
      <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)", fontFamily: "Syne, sans-serif" }}>{title}</h3>
      <span className="text-xs font-mono px-1.5 py-0.5 rounded"
        style={{ background: "var(--bg-elevated)", color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
        {count}
      </span>
      <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
    </div>
  );
}

function TokenMeta({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-xs" style={{ color: "var(--text-tertiary)", fontSize: "10px" }}>{label}</p>
      <p className="text-xs font-mono" style={{
        color: "var(--text-secondary)",
        fontFamily: mono ? "DM Mono, monospace" : "DM Mono, monospace",
        fontSize: "11px",
      }}>{value}</p>
    </div>
  );
}
