"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Download, Image, Package, FileType, Layers } from "lucide-react";
import { assets } from "@/lib/data";

const TYPES = ["All", "logo", "icon", "illustration", "image"];
const TYPE_ICONS = { logo: Package, icon: Layers, illustration: Image, image: FileType };
const TYPE_COLORS = { logo: "#6366F1", icon: "#10B981", illustration: "#F59E0B", image: "#8B5CF6" };

function AssetPreview({ type, name }: { type: string; name: string }) {
  const colorMap: Record<string, string> = {
    logo: "#6366F1",
    icon: "#10B981",
    illustration: "#F59E0B",
    image: "#8B5CF6",
  };
  const color = colorMap[type] ?? "#6366F1";

  return (
    <div className="w-full aspect-square rounded-xl flex items-center justify-center"
      style={{ background: `${color}12`, border: `1px solid ${color}20` }}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        {type === "logo" && (
          <>
            <rect x="8" y="20" width="12" height="20" rx="2" fill={color} opacity="0.8" />
            <rect x="22" y="12" width="12" height="28" rx="2" fill={color} />
            <rect x="36" y="16" width="4" height="24" rx="2" fill={color} opacity="0.5" />
          </>
        )}
        {type === "icon" && (
          <>
            <circle cx="24" cy="24" r="12" stroke={color} strokeWidth="2" />
            <circle cx="24" cy="24" r="6" fill={color} opacity="0.4" />
            <circle cx="24" cy="24" r="2" fill={color} />
          </>
        )}
        {type === "illustration" && (
          <>
            <rect x="10" y="28" width="28" height="14" rx="3" fill={color} opacity="0.3" />
            <circle cx="24" cy="20" r="10" fill={color} opacity="0.5" />
            <rect x="20" y="10" width="8" height="4" rx="2" fill={color} />
            <circle cx="18" cy="18" r="2" fill="white" opacity="0.7" />
          </>
        )}
        {type === "image" && (
          <>
            <rect x="6" y="10" width="36" height="28" rx="4" stroke={color} strokeWidth="1.5" />
            <circle cx="16" cy="20" r="4" fill={color} opacity="0.5" />
            <path d="M6 30 L16 22 L24 28 L34 18 L42 26 L42 38 L6 38 Z" fill={color} opacity="0.3" />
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
    <div className="p-8 max-w-6xl mx-auto space-y-6">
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
          const color = TYPE_COLORS[t];
          return (
            <motion.button
              key={t}
              whileHover={{ y: -2 }}
              onClick={() => setType(type === t ? "All" : t)}
              className="p-4 rounded-xl text-left transition-all"
              style={{
                background: type === t ? `${color}12` : "var(--bg-surface)",
                border: `1px solid ${type === t ? `${color}30` : "var(--border)"}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} style={{ color }} />
                <span className="text-xs capitalize font-medium" style={{ color: "var(--text-secondary)" }}>{t}s</span>
              </div>
              <p className="text-2xl font-bold" style={{ fontFamily: "Syne, sans-serif", color }}>{count}</p>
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
          {TYPES.map((t) => (
            <button key={t} onClick={() => setType(t)}
              className="px-3 py-1.5 rounded-lg text-xs capitalize transition-colors"
              style={{
                background: type === t ? "rgba(99,102,241,0.15)" : "var(--bg-surface)",
                color: type === t ? "var(--accent-hover)" : "var(--text-secondary)",
                border: `1px solid ${type === t ? "rgba(99,102,241,0.3)" : "var(--border)"}`,
              }}>
              {t}
            </button>
          ))}
        </div>
        <span className="ml-auto text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
          {filtered.length} assets
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4 lg:grid-cols-4 xl:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((asset) => {
            const color = TYPE_COLORS[asset.type as keyof typeof TYPE_COLORS] ?? "#6366F1";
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
                      style={{ background: `${color}15`, color }}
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
