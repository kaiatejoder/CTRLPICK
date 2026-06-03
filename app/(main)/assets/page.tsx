"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Download, Image, Package, FileType, Layers } from "lucide-react";
import { assets } from "@/lib/data";

const TYPES = ["All", "logo", "icon", "illustration", "image"];
const TYPE_ICONS = { logo: Package, icon: Layers, illustration: Image, image: FileType };
// Use CSS variables for type colors (defined in globals.css)
const TYPE_VARS: Record<string, string> = { logo: "--type-logo", icon: "--type-icon", illustration: "--type-illustration", image: "--type-image" };

function AssetPreview({ type, name }: { type: string; name: string }) {
  const varName = TYPE_VARS[type] ?? "--type-logo";

  return (
    <div className="w-full aspect-square rounded-xl flex items-center justify-center"
      style={{ background: `var(${varName}-bg)`, border: `1px solid var(${varName}-border)` }}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        {type === "logo" && (
          <>
            <rect x="8" y="20" width="12" height="20" rx="2" fill={`var(${varName}-fg)`} opacity="0.8" />
            <rect x="22" y="12" width="12" height="28" rx="2" fill={`var(${varName}-fg)`} />
            <rect x="36" y="16" width="4" height="24" rx="2" fill={`var(${varName}-fg)`} opacity="0.5" />
          </>
        )}
        {type === "icon" && (
          <>
            <circle cx="24" cy="24" r="12" stroke={`var(${varName}-fg)`} strokeWidth="2" />
            <circle cx="24" cy="24" r="6" fill={`var(${varName}-fg)`} opacity="0.4" />
            <circle cx="24" cy="24" r="2" fill={`var(${varName}-fg)`} />
          </>
        )}
        {type === "illustration" && (
          <>
            <rect x="10" y="28" width="28" height="14" rx="3" fill={`var(${varName}-fg)`} opacity="0.3" />
            <circle cx="24" cy="20" r="10" fill={`var(${varName}-fg)`} opacity="0.5" />
            <rect x="20" y="10" width="8" height="4" rx="2" fill={`var(${varName}-fg)`} />
            <circle cx="18" cy="18" r="2" fill="var(--text-primary)" opacity="0.7" />
          </>
        )}
        {type === "image" && (
          <>
            <rect x="6" y="10" width="36" height="28" rx="4" stroke={`var(${varName}-fg)`} strokeWidth="1.5" />
            <circle cx="16" cy="20" r="4" fill={`var(${varName}-fg)`} opacity="0.5" />
            <path d="M6 30 L16 22 L24 28 L34 18 L42 26 L42 38 L6 38 Z" fill={`var(${varName}-fg)`} opacity="0.3" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function AssetsPage() {
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");
  const [downloading, setDownloading] = useState<string | null>(null);

  const filtered = assets.filter((a) =>
    (type === "All" || a.type === type) &&
    (search === "" || a.name.toLowerCase().includes(search.toLowerCase()))
  );

  function simulateDownload(id: string) {
    setDownloading(id);
    setTimeout(() => setDownloading(null), 1200);
  }

  return (
    <div className="app-container space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
          Assets
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>Logos, icons, illustrations, and images. Ready to download.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {(["logo", "icon", "illustration", "image"] as const).map((t) => {
          const count = assets.filter((a) => a.type === t).length;
          const Icon = TYPE_ICONS[t];
          const varName = TYPE_VARS[t];
          return (
            <motion.button
              key={t}
              whileHover={{ y: -2 }}
              onClick={() => setType(type === t ? "All" : t)}
              className="p-4 rounded-xl text-left transition-all"
              style={{
                background: type === t ? `var(${varName}-bg)` : "var(--bg-surface)",
                border: `1px solid ${type === t ? `var(${varName}-border)` : "var(--border)"}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} style={{ color: `var(${varName}-fg)` }} />
                <span className="text-xs capitalize font-medium" style={{ color: "var(--text-secondary)" }}>{t}s</span>
              </div>
              <p className="text-2xl font-bold" style={{ fontFamily: "Syne, sans-serif", color: `var(${varName}-fg)` }}>{count}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-tertiary)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets..."
            className="pl-8 pr-4 py-2 rounded-lg text-sm outline-none"
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", color: "var(--text-primary)", width: "220px" }}
          />
        </div>
        <div className="flex gap-1">
          {TYPES.map((t) => {
              const varName = TYPE_VARS[t as string] ?? "--type-logo";
              return (
              <button key={t} onClick={() => setType(t)}
                className="px-3 py-1.5 rounded-lg text-xs capitalize transition-colors"
                style={{
                  background: type === t ? `var(${varName}-bg)` : "var(--bg-surface)",
                  color: type === t ? "var(--accent-hover)" : "var(--text-secondary)",
                  border: `1px solid ${type === t ? `var(${varName}-border)` : "var(--border)"}`,
                }}>
                {t}
              </button>
              );
            })}
        </div>
        <span className="ml-auto text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
          {filtered.length} assets
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4 lg:grid-cols-4 xl:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((asset) => {
            const varName = TYPE_VARS[asset.type as keyof typeof TYPE_VARS] ?? "--type-logo";
            const isDl = downloading === asset.id;
            return (
              <motion.div
                key={asset.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -3 }}
                className="rounded-xl p-3 space-y-3 group cursor-pointer"
                style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-active)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
              >
                <AssetPreview type={asset.type} name={asset.name} />
                <div>
                  <p className="text-xs font-medium truncate" style={{ color: "var(--text-primary)" }}>{asset.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs" style={{ color: "var(--text-tertiary)", fontSize: "10px" }}>{asset.format} · {asset.size}</span>
                    <motion.button
                      onClick={() => simulateDownload(asset.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md"
                      style={{ background: `var(--type-${asset.type}-bg)`, color: `var(--type-${asset.type}-fg)` }}
                    >
                      {isDl ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        >
                          <Download size={10} />
                        </motion.div>
                      ) : (
                        <Download size={10} />
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
