"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { userFlows } from "@/lib/data";
import type { UserFlow, FlowNode } from "@/lib/types";

const NODE_STYLES: Record<FlowNode["type"], { bg: string; border: string; color: string; shape?: string }> = {
  start: { bg: "rgba(16,185,129,0.15)", border: "#10B981", color: "#10B981", shape: "round" },
  end: { bg: "rgba(239,68,68,0.15)", border: "#EF4444", color: "#EF4444", shape: "round" },
  screen: { bg: "rgba(99,102,241,0.15)", border: "#6366F1", color: "#818CF8" },
  decision: { bg: "rgba(245,158,11,0.15)", border: "#F59E0B", color: "#F59E0B", shape: "diamond" },
  action: { bg: "rgba(139,92,246,0.15)", border: "#8B5CF6", color: "#A78BFA" },
};

const NODE_W = 110;
const NODE_H = 44;

function FlowNodeEl({ node }: { node: FlowNode }) {
  const s = NODE_STYLES[node.type];
  const isDiamond = s.shape === "diamond";
  const isRound = s.shape === "round";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1, type: "spring", bounce: 0.3 }}
      whileHover={{ scale: 1.04 }}
      className="absolute flex items-center justify-center cursor-default"
      style={{
        left: node.x,
        top: node.y,
        width: NODE_W,
        height: NODE_H,
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: isRound ? "999px" : isDiamond ? "6px" : "8px",
        transform: isDiamond ? "translate(0, 0) rotate(0)" : undefined,
        color: s.color,
        fontSize: "11px",
        fontWeight: 500,
        fontFamily: "Syne, sans-serif",
        textAlign: "center",
        boxShadow: `0 0 12px ${s.bg}`,
        zIndex: 2,
      }}
    >
      {node.label}
    </motion.div>
  );
}

function FlowEdgeEl({
  from, to, nodes, label,
}: {
  from: string; to: string; nodes: FlowNode[]; label?: string;
}) {
  const fromNode = nodes.find((n) => n.id === from);
  const toNode = nodes.find((n) => n.id === to);
  if (!fromNode || !toNode) return null;

  const x1 = fromNode.x + NODE_W;
  const y1 = fromNode.y + NODE_H / 2;
  const x2 = toNode.x;
  const y2 = toNode.y + NODE_H / 2;

  const midX = (x1 + x2) / 2;

  return (
    <g>
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut", delay: 0.3 }}
        d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
        stroke="rgba(99,102,241,0.4)"
        strokeWidth={1.5}
        fill="none"
        strokeDasharray="4 2"
        markerEnd="url(#arrow)"
      />
      {label && (
        <text
          x={midX}
          y={Math.min(y1, y2) - 6}
          textAnchor="middle"
          fill="rgba(139,92,246,0.8)"
          fontSize={9}
          fontFamily="DM Mono, monospace"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export default function FlowsPage() {
  const [activeFlow, setActiveFlow] = useState(userFlows[0]);

  const allX = activeFlow.nodes.map((n) => n.x);
  const allY = activeFlow.nodes.map((n) => n.y);
  const svgW = Math.max(...allX) + NODE_W + 80;
  const svgH = Math.max(...allY) + NODE_H + 80;

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
          User Flows
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>Interactive flow diagrams showing user paths and decision points.</p>
      </div>

      {/* Flow selector */}
      <div className="flex items-center gap-3">
        {userFlows.map((flow) => (
          <button
            key={flow.id}
            onClick={() => setActiveFlow(flow)}
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              background: activeFlow.id === flow.id ? "rgba(99,102,241,0.15)" : "var(--bg-surface)",
              color: activeFlow.id === flow.id ? "var(--accent-hover)" : "var(--text-secondary)",
              border: `1px solid ${activeFlow.id === flow.id ? "rgba(99,102,241,0.4)" : "var(--border)"}`,
              fontFamily: "Syne, sans-serif",
            }}
          >
            {flow.name}
          </button>
        ))}
      </div>

      {/* Flow info */}
      <div className="flex items-center gap-4">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{activeFlow.description}</p>
        <div className="flex items-center gap-3 ml-auto">
          {(["start", "screen", "decision", "action", "end"] as FlowNode["type"][]).map((type) => {
            const s = NODE_STYLES[type];
            return (
              <div key={type} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: s.bg, border: `1px solid ${s.border}` }} />
                <span className="text-xs capitalize" style={{ color: "var(--text-tertiary)" }}>{type}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Canvas */}
      <motion.div
        key={activeFlow.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl overflow-auto"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          minHeight: "300px",
        }}
      >
        <div className="relative" style={{ width: svgW, height: svgH, minWidth: "100%" }}>
          {/* SVG edges */}
          <svg
            className="absolute inset-0 pointer-events-none"
            width={svgW}
            height={svgH}
            style={{ overflow: "visible" }}
          >
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="rgba(99,102,241,0.6)" />
              </marker>
            </defs>
            {activeFlow.edges.map((edge) => (
              <FlowEdgeEl
                key={edge.id}
                from={edge.from}
                to={edge.to}
                nodes={activeFlow.nodes}
                label={edge.label}
              />
            ))}
          </svg>

          {/* Nodes */}
          {activeFlow.nodes.map((node) => (
            <FlowNodeEl key={node.id} node={node} />
          ))}
        </div>
      </motion.div>

      {/* Node stats */}
      <div className="grid grid-cols-3 gap-4 lg:grid-cols-5">
        {(["start", "screen", "decision", "action", "end"] as FlowNode["type"][]).map((type) => {
          const count = activeFlow.nodes.filter((n) => n.type === type).length;
          const s = NODE_STYLES[type];
          return (
            <div key={type} className="p-4 rounded-xl text-center" style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}>
              <p className="text-xl font-bold mb-1" style={{ fontFamily: "Syne, sans-serif", color: s.color }}>{count}</p>
              <p className="text-xs capitalize" style={{ color: "var(--text-tertiary)" }}>{type} nodes</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
