"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronRight, ChevronDown } from "lucide-react";

const DOCS = [
  {
    section: "Brand & Identity",
    icon: "🎨",
    pages: [
      {
        title: "Brand Guidelines",
        content: `
## Brand Overview

Our design system is built on a foundation of clarity, intentionality, and craft. Every decision — from the choice of typeface to the spacing of elements — reflects our commitment to building tools that feel both powerful and effortless.

### Voice & Tone

We communicate with precision and warmth. Our voice is:

- **Clear** — No jargon, no ambiguity. Every word earns its place.
- **Direct** — State the thing. Don't circle around it.
- **Human** — Technology in service of people, not the other way around.

### Personality

Think of the brand as a senior engineer who also happens to have excellent taste. Confident without being arrogant, helpful without being condescending.
        `,
      },
      {
        title: "Logo Usage",
        content: `
## Logo Usage

The logo exists in three variants: **Full**, **Mark only**, and **Wordmark only**.

### Clear Space

Always maintain a minimum clear space of 1× the height of the logo mark around the logo. Never crowd it.

### Do's ✓
- Use on dark backgrounds with the light variant
- Scale proportionally at any size
- Use the monochrome version on complex backgrounds

### Don'ts ✗
- Never rotate, skew, or distort
- Never apply drop shadows
- Never change the colors
- Never use on backgrounds with insufficient contrast
        `,
      },
    ],
  },
  {
    section: "UX Guidelines",
    icon: "🧭",
    pages: [
      {
        title: "Design Principles",
        content: `
## Design Principles

These principles guide every decision in the design system.

### 1. Hierarchy First

Information architecture drives visual hierarchy. Users should always know where they are, what matters most, and what action to take next — without thinking about it.

### 2. Progressive Disclosure

Show only what's needed. Reveal complexity as the user is ready for it. Start simple, layer depth.

### 3. Consistent Rhythm

Spacing, sizing, and timing follow predictable patterns. Users build muscle memory. Consistency reduces cognitive load.

### 4. Feedback Always

Every interaction acknowledges the user. Loading, success, error, empty — all states are designed. No interaction goes unacknowledged.

### 5. Accessible by Default

WCAG AA compliance is the baseline, not the goal. We aim higher. Color is never the sole conveyor of meaning.
        `,
      },
      {
        title: "Interaction Patterns",
        content: `
## Interaction Patterns

### Hover States

All interactive elements have hover states with a 200ms ease-out transition. Hover communicates affordance, not just style.

### Focus Management

Keyboard navigation follows logical tab order. Focus rings are visible at all times. Skip links are provided on all major pages.

### Loading States

- **< 200ms**: No loading indicator needed
- **200ms – 1s**: Skeleton screens
- **> 1s**: Spinner with progress where possible

### Error Handling

Errors appear inline, adjacent to the element that caused them. Never use alert dialogs for form validation. Error messages explain what went wrong and how to fix it.
        `,
      },
    ],
  },
  {
    section: "Accessibility",
    icon: "♿",
    pages: [
      {
        title: "Color & Contrast",
        content: `
## Color & Contrast

### Minimum Requirements

| Context | Ratio |
|---------|-------|
| Normal text (< 18pt) | 4.5:1 |
| Large text (≥ 18pt) | 3:1 |
| UI components & graphics | 3:1 |

### Dark Mode Considerations

Our dark theme is designed for reduced eye strain, not just aesthetics. We carefully manage luminance across the color scale to maintain legibility without creating harsh contrast or "glare."

### Color Blindness

All semantic states (error, success, warning) use both color AND an icon/label. Never rely on color alone to convey state.
        `,
      },
    ],
  },
  {
    section: "Naming Conventions",
    icon: "📐",
    pages: [
      {
        title: "Token Naming",
        content: `
## Token Naming

All design tokens follow a structured naming convention:

\`\`\`
[category].[variant].[scale]
\`\`\`

### Examples

- \`color.primary.500\` → Main brand color
- \`color.semantic.success\` → Success state
- \`spacing.4\` → 16px (base-4 scale)
- \`radius.lg\` → 8px border radius
- \`shadow.md\` → Medium elevation
- \`motion.normal\` → 200ms ease transition

### Category Prefixes

| Prefix | Category |
|--------|----------|
| \`color.\` | All color tokens |
| \`spacing.\` | Size and spacing |
| \`radius.\` | Border radius |
| \`shadow.\` | Box shadows |
| \`motion.\` | Transitions & animations |
| \`font.\` | Typography |
        `,
      },
    ],
  },
];

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState(0);
  const [activePage, setActivePage] = useState(0);
  const [expanded, setExpanded] = useState<number[]>([0]);

  const currentDoc = DOCS[activeSection]?.pages[activePage];

  function toggleSection(idx: number) {
    setExpanded((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  }

  function renderMarkdown(text: string) {
    const lines = text.trim().split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("## ")) return <h2 key={i} className="text-2xl font-bold mt-6 mb-3" style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)", fontWeight: 700 }}>{line.slice(3)}</h2>;
      if (line.startsWith("### ")) return <h3 key={i} className="text-lg font-semibold mt-5 mb-2" style={{ fontFamily: "Syne, sans-serif", color: "var(--text-primary)" }}>{line.slice(4)}</h3>;
      if (line.startsWith("| ") && line.includes("|")) {
        const cells = line.split("|").filter(Boolean).map((c) => c.trim());
        const isHeader = lines[i + 1]?.includes("---");
        if (isHeader) return (
          <tr key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
            {cells.map((c, j) => <th key={j} className="py-2 pr-6 text-left text-xs font-semibold" style={{ color: "var(--text-secondary)", fontFamily: "Syne, sans-serif" }}>{c}</th>)}
          </tr>
        );
        if (line.includes("---")) return null;
        return (
          <tr key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
            {cells.map((c, j) => <td key={j} className="py-2 pr-6 text-sm" style={{ color: "var(--text-secondary)", fontFamily: "DM Mono, monospace", fontSize: "12px" }}>{c}</td>)}
          </tr>
        );
      }
      if (line.startsWith("- **")) {
        const match = line.match(/^- \*\*(.+?)\*\* — (.+)$/);
        if (match) return <li key={i} className="mb-1.5 text-sm" style={{ color: "var(--text-secondary)" }}><strong style={{ color: "var(--text-primary)" }}>{match[1]}</strong> — {match[2]}</li>;
      }
      if (line.startsWith("- ✓") || line.startsWith("- ✗")) return (
        <li key={i} className="mb-1 text-sm" style={{ color: line.startsWith("- ✓") ? "#10B981" : "#EF4444" }}>
          {line.slice(2)}
        </li>
      );
      if (line.startsWith("- ")) return <li key={i} className="mb-1 text-sm" style={{ color: "var(--text-secondary)" }}>{line.slice(2)}</li>;
      if (line.startsWith("```")) return line === "```" ? null : (
        <div key={i} className="mt-1 font-mono" style={{ display: "none" }} />
      );
      if (line.match(/^`[^`]+`/)) {
        return <p key={i} className="mb-2 text-sm" style={{ color: "var(--text-secondary)" }}>{line}</p>;
      }
      if (line === "") return <div key={i} className="h-2" />;
      return <p key={i} className="mb-3 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>{line}</p>;
    });
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 overflow-y-auto p-4 space-y-1"
        style={{ borderRight: "1px solid var(--border)", background: "var(--bg-surface)" }}>
        <p className="text-xs font-mono uppercase tracking-wider px-2 py-2 mb-2"
          style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
          Documentation
        </p>
        {DOCS.map((doc, si) => (
          <div key={si}>
            <button
              onClick={() => toggleSection(si)}
              className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-left transition-colors"
              style={{ color: activeSection === si ? "var(--text-primary)" : "var(--text-secondary)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-elevated)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              <span className="text-sm">{doc.icon}</span>
              <span className="text-xs font-medium flex-1">{doc.section}</span>
              {expanded.includes(si) ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
            </button>
            <AnimatePresence>
              {expanded.includes(si) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  {doc.pages.map((page, pi) => (
                    <button
                      key={pi}
                      onClick={() => { setActiveSection(si); setActivePage(pi); }}
                      className="w-full flex items-center gap-2 pl-7 pr-2 py-1.5 rounded-lg text-left text-xs transition-colors"
                      style={{
                        color: activeSection === si && activePage === pi ? "var(--accent-hover)" : "var(--text-tertiary)",
                        background: activeSection === si && activePage === pi ? "rgba(99,102,241,0.08)" : "transparent",
                      }}
                      onMouseEnter={(e) => { if (!(activeSection === si && activePage === pi)) e.currentTarget.style.color = "var(--text-secondary)"; }}
                      onMouseLeave={(e) => { if (!(activeSection === si && activePage === pi)) e.currentTarget.style.color = "var(--text-tertiary)"; }}
                    >
                      {page.title}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </aside>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {currentDoc ? (
          <motion.div
            key={`${activeSection}-${activePage}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto p-10"
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{DOCS[activeSection].icon}</span>
                <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontFamily: "DM Mono, monospace" }}>
                  {DOCS[activeSection].section}
                </span>
                <ChevronRight size={10} style={{ color: "var(--text-tertiary)" }} />
                <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{currentDoc.title}</span>
              </div>
            </div>

            <article className="prose-custom">
              <div className="space-y-1">
                {renderMarkdown(currentDoc.content)}
              </div>
            </article>

            {/* Next page link */}
            <div className="mt-12 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
              <div className="flex justify-between">
                {activePage > 0 && (
                  <button
                    onClick={() => setActivePage(activePage - 1)}
                    className="flex items-center gap-2 text-sm transition-colors"
                    style={{ color: "var(--text-secondary)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-hover)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
                  >
                    ← {DOCS[activeSection].pages[activePage - 1].title}
                  </button>
                )}
                {activePage < DOCS[activeSection].pages.length - 1 && (
                  <button
                    onClick={() => setActivePage(activePage + 1)}
                    className="flex items-center gap-2 text-sm ml-auto transition-colors"
                    style={{ color: "var(--text-secondary)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-hover)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
                  >
                    {DOCS[activeSection].pages[activePage + 1].title} →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-4" style={{ color: "var(--text-tertiary)" }}>
            <BookOpen size={32} />
            <p className="text-sm">Select a document from the sidebar</p>
          </div>
        )}
      </div>
    </div>
  );
}
