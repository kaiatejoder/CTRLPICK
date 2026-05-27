import type {
  ColorScale,
  TypographyToken,
  SpacingToken,
  Component,
  Wireframe,
  UserFlow,
  Screen,
  Asset,
  Metric,
  Activity,
} from "./types";

export const colorScales: ColorScale[] = [
  {
    name: "Primary",
    colors: [
      { name: "50", value: "primary-50", hex: "#EEF2FF", rgb: "238 242 255", usage: "Subtle backgrounds" },
      { name: "100", value: "primary-100", hex: "#E0E7FF", rgb: "224 231 255", usage: "Hover states" },
      { name: "200", value: "primary-200", hex: "#C7D2FE", rgb: "199 210 254", usage: "Active borders" },
      { name: "300", value: "primary-300", hex: "#A5B4FC", rgb: "165 180 252", usage: "Muted text" },
      { name: "400", value: "primary-400", hex: "#818CF8", rgb: "129 140 248", usage: "Secondary actions" },
      { name: "500", value: "primary-500", hex: "#6366F1", rgb: "99 102 241", usage: "Primary brand" },
      { name: "600", value: "primary-600", hex: "#4F46E5", rgb: "79 70 229", usage: "Pressed state" },
      { name: "700", value: "primary-700", hex: "#4338CA", rgb: "67 56 202", usage: "Dark variant" },
      { name: "800", value: "primary-800", hex: "#3730A3", rgb: "55 48 163", usage: "Subtle on dark" },
      { name: "900", value: "primary-900", hex: "#312E81", rgb: "49 46 129", usage: "Deep accent" },
    ],
  },
  {
    name: "Violet",
    colors: [
      { name: "50", value: "violet-50", hex: "#F5F3FF", rgb: "245 243 255", usage: "Subtle bg" },
      { name: "200", value: "violet-200", hex: "#DDD6FE", rgb: "221 214 254", usage: "Border" },
      { name: "400", value: "violet-400", hex: "#A78BFA", rgb: "167 139 250", usage: "Muted" },
      { name: "500", value: "violet-500", hex: "#8B5CF6", rgb: "139 92 246", usage: "Secondary brand" },
      { name: "600", value: "violet-600", hex: "#7C3AED", rgb: "124 58 237", usage: "Accent" },
      { name: "900", value: "violet-900", hex: "#4C1D95", rgb: "76 29 149", usage: "Deep" },
    ],
  },
  {
    name: "Neutral",
    colors: [
      { name: "50", value: "neutral-50", hex: "#F9F9FF", rgb: "249 249 255", usage: "Page bg light" },
      { name: "100", value: "neutral-100", hex: "#F0F0FF", rgb: "240 240 255", usage: "Text primary" },
      { name: "200", value: "neutral-200", hex: "#C8C9E8", rgb: "200 201 232", usage: "Text secondary" },
      { name: "400", value: "neutral-400", hex: "#8889A8", rgb: "136 137 168", usage: "Muted text" },
      { name: "600", value: "neutral-600", hex: "#4B4C6B", rgb: "75 76 107", usage: "Tertiary text" },
      { name: "700", value: "neutral-700", hex: "#2C2C42", rgb: "44 44 66", usage: "Surface border" },
      { name: "800", value: "neutral-800", hex: "#1A1A28", rgb: "26 26 40", usage: "Overlay" },
      { name: "850", value: "neutral-850", hex: "#13131F", rgb: "19 19 31", usage: "Elevated" },
      { name: "900", value: "neutral-900", hex: "#0D0D1A", rgb: "13 13 26", usage: "Surface" },
      { name: "950", value: "neutral-950", hex: "#07070F", rgb: "7 7 15", usage: "Base bg" },
    ],
  },
  {
    name: "Semantic",
    colors: [
      { name: "success", value: "success", hex: "#10B981", rgb: "16 185 129", usage: "Positive states" },
      { name: "warning", value: "warning", hex: "#F59E0B", rgb: "245 158 11", usage: "Caution states" },
      { name: "danger", value: "danger", hex: "#EF4444", rgb: "239 68 68", usage: "Error states" },
      { name: "info", value: "info", hex: "#3B82F6", rgb: "59 130 246", usage: "Informational" },
    ],
  },
];

export const typographyTokens: TypographyToken[] = [
  { name: "Display XL", fontFamily: "Syne", fontSize: "72px", fontWeight: "800", lineHeight: "1.05", letterSpacing: "-0.03em", sample: "Aa" },
  { name: "Display L", fontFamily: "Syne", fontSize: "56px", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-0.02em", sample: "Design System" },
  { name: "Display M", fontFamily: "Syne", fontSize: "40px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-0.02em", sample: "Component Library" },
  { name: "H1", fontFamily: "Syne", fontSize: "32px", fontWeight: "600", lineHeight: "1.2", letterSpacing: "-0.01em", sample: "Typography Scale" },
  { name: "H2", fontFamily: "Syne", fontSize: "24px", fontWeight: "600", lineHeight: "1.3", letterSpacing: "-0.01em", sample: "Section Header" },
  { name: "H3", fontFamily: "Outfit", fontSize: "20px", fontWeight: "600", lineHeight: "1.4", letterSpacing: "0", sample: "Subsection Title" },
  { name: "Body L", fontFamily: "Outfit", fontSize: "16px", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0", sample: "Body text for longer reading contexts and descriptions." },
  { name: "Body M", fontFamily: "Outfit", fontSize: "14px", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0", sample: "Default body text for UI interfaces and content." },
  { name: "Body S", fontFamily: "Outfit", fontSize: "12px", fontWeight: "400", lineHeight: "1.5", letterSpacing: "0.01em", sample: "Small captions and metadata labels." },
  { name: "Label", fontFamily: "DM Mono", fontSize: "11px", fontWeight: "500", lineHeight: "1.4", letterSpacing: "0.08em", sample: "MONO LABEL" },
  { name: "Code", fontFamily: "DM Mono", fontSize: "13px", fontWeight: "400", lineHeight: "1.7", letterSpacing: "0", sample: "const value = tokens.spacing[4]" },
];

export const spacingTokens: SpacingToken[] = [
  { name: "0", value: "0px", px: 0 },
  { name: "1", value: "4px", px: 4 },
  { name: "2", value: "8px", px: 8 },
  { name: "3", value: "12px", px: 12 },
  { name: "4", value: "16px", px: 16 },
  { name: "5", value: "20px", px: 20 },
  { name: "6", value: "24px", px: 24 },
  { name: "8", value: "32px", px: 32 },
  { name: "10", value: "40px", px: 40 },
  { name: "12", value: "48px", px: 48 },
  { name: "16", value: "64px", px: 64 },
  { name: "20", value: "80px", px: 80 },
  { name: "24", value: "96px", px: 96 },
];

export const components: Component[] = [
  { id: "btn", name: "Button", category: "Actions", description: "Trigger actions and navigation", variants: ["primary", "secondary", "ghost", "danger", "outline"], status: "stable", tokens: ["color.primary", "spacing.3", "radius.md"] },
  { id: "inp", name: "Input", category: "Forms", description: "Text input with states and validation", variants: ["default", "error", "success", "disabled"], status: "stable", tokens: ["color.neutral", "spacing.3", "border"] },
  { id: "sel", name: "Select", category: "Forms", description: "Dropdown selection component", variants: ["default", "multi", "searchable"], status: "stable", tokens: ["color.neutral", "spacing.3"] },
  { id: "mod", name: "Modal", category: "Overlay", description: "Focused dialog for important actions", variants: ["sm", "md", "lg", "fullscreen"], status: "stable", tokens: ["color.overlay", "shadow.xl"] },
  { id: "tbl", name: "Table", category: "Data", description: "Structured data display with sorting", variants: ["default", "striped", "compact"], status: "stable", tokens: ["color.neutral", "spacing.4"] },
  { id: "crd", name: "Card", category: "Layout", description: "Contained surface for grouped content", variants: ["default", "ghost", "elevated", "interactive"], status: "stable", tokens: ["color.surface", "radius.lg", "shadow.sm"] },
  { id: "nav", name: "Navigation", category: "Navigation", description: "Top-level navigation bar", variants: ["horizontal", "vertical", "compact"], status: "stable", tokens: ["color.surface", "spacing.4"] },
  { id: "tab", name: "Tabs", category: "Navigation", description: "Tabbed content switcher", variants: ["line", "pill", "card"], status: "stable", tokens: ["color.primary"] },
  { id: "tst", name: "Toast", category: "Feedback", description: "Temporary notification messages", variants: ["info", "success", "warning", "error"], status: "stable", tokens: ["color.semantic", "shadow.lg"] },
  { id: "tip", name: "Tooltip", category: "Overlay", description: "Contextual hover information", variants: ["default", "rich", "arrow"], status: "stable", tokens: ["color.overlay", "shadow.sm"] },
  { id: "bdg", name: "Badge", category: "Display", description: "Status and label indicators", variants: ["default", "dot", "count"], status: "stable", tokens: ["color.semantic"] },
  { id: "avt", name: "Avatar", category: "Display", description: "User and entity representations", variants: ["image", "initials", "icon", "group"], status: "stable", tokens: ["color.neutral"] },
  { id: "prg", name: "Progress", category: "Feedback", description: "Task and loading progress", variants: ["bar", "circle", "indeterminate"], status: "stable", tokens: ["color.primary"] },
  { id: "slr", name: "Slider", category: "Forms", description: "Range and value selection", variants: ["single", "range", "step"], status: "beta", tokens: ["color.primary", "spacing"] },
  { id: "chk", name: "Checkbox", category: "Forms", description: "Boolean and multi-select input", variants: ["default", "indeterminate", "switch"], status: "stable", tokens: ["color.primary"] },
  { id: "emp", name: "Empty State", category: "Feedback", description: "No-data and zero-state views", variants: ["minimal", "illustration", "action"], status: "stable", tokens: ["color.neutral"] },
];

export const wireframes: Wireframe[] = [
  { id: "w1", name: "Onboarding — Welcome", flow: "Onboarding", status: "approved", author: "Sara M.", date: "2026-05-20", tags: ["onboarding", "auth"], notes: "Hero with CTA and social proof", version: "v2.1" },
  { id: "w2", name: "Onboarding — Setup Project", flow: "Onboarding", status: "approved", author: "Sara M.", date: "2026-05-20", tags: ["onboarding", "wizard"], notes: "3-step wizard form", version: "v1.3" },
  { id: "w3", name: "Dashboard — Overview", flow: "Core", status: "approved", author: "Carlos T.", date: "2026-05-18", tags: ["dashboard", "home"], notes: "Main metrics and quick actions", version: "v3.0" },
  { id: "w4", name: "Dashboard — Analytics", flow: "Core", status: "review", author: "Carlos T.", date: "2026-05-21", tags: ["dashboard", "charts"], notes: "Time-series charts section", version: "v1.1" },
  { id: "w5", name: "Design System — Overview", flow: "Core", status: "approved", author: "Ana R.", date: "2026-05-15", tags: ["design-system"], notes: "Entry point for design tokens", version: "v1.0" },
  { id: "w6", name: "Components — Library", flow: "Core", status: "approved", author: "Ana R.", date: "2026-05-16", tags: ["components", "library"], notes: "Component browsing interface", version: "v2.0" },
  { id: "w7", name: "Settings — Profile", flow: "Settings", status: "approved", author: "Miguel H.", date: "2026-05-10", tags: ["settings", "profile"], notes: "User profile management", version: "v1.0" },
  { id: "w8", name: "Settings — Team", flow: "Settings", status: "review", author: "Miguel H.", date: "2026-05-22", tags: ["settings", "team"], notes: "Member management and roles", version: "v1.2" },
  { id: "w9", name: "Wireframes — Viewer", flow: "Core", status: "draft", author: "Sara M.", date: "2026-05-24", tags: ["wireframes", "viewer"], notes: "Canvas-based wireframe viewer", version: "v0.3" },
  { id: "w10", name: "Mobile — Home", flow: "Mobile", status: "review", author: "Carlos T.", date: "2026-05-23", tags: ["mobile", "home"], notes: "Responsive mobile home view", version: "v1.0" },
  { id: "w11", name: "Auth — Login", flow: "Auth", status: "approved", author: "Sara M.", date: "2026-05-08", tags: ["auth", "login"], notes: "Email + social login", version: "v2.0" },
  { id: "w12", name: "Auth — Signup", flow: "Auth", status: "approved", author: "Sara M.", date: "2026-05-08", tags: ["auth", "signup"], notes: "Account creation flow", version: "v2.0" },
];

export const userFlows: UserFlow[] = [
  {
    id: "f1",
    name: "Onboarding Flow",
    description: "New user registration and setup",
    nodes: [
      { id: "n1", label: "Landing", type: "start", x: 60, y: 100 },
      { id: "n2", label: "Sign Up", type: "screen", x: 220, y: 100 },
      { id: "n3", label: "Verify Email", type: "screen", x: 380, y: 100 },
      { id: "n4", label: "Email OK?", type: "decision", x: 540, y: 100 },
      { id: "n5", label: "Setup Project", type: "screen", x: 700, y: 60 },
      { id: "n6", label: "Resend Email", type: "action", x: 540, y: 200 },
      { id: "n7", label: "Dashboard", type: "end", x: 860, y: 60 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n2", to: "n3" },
      { id: "e3", from: "n3", to: "n4" },
      { id: "e4", from: "n4", to: "n5", label: "Yes" },
      { id: "e5", from: "n4", to: "n6", label: "No" },
      { id: "e6", from: "n6", to: "n3" },
      { id: "e7", from: "n5", to: "n7" },
    ],
  },
  {
    id: "f2",
    name: "Auth Flow",
    description: "Login and authentication paths",
    nodes: [
      { id: "n1", label: "Login Page", type: "start", x: 60, y: 100 },
      { id: "n2", label: "Enter Credentials", type: "action", x: 220, y: 100 },
      { id: "n3", label: "Valid?", type: "decision", x: 380, y: 100 },
      { id: "n4", label: "2FA Check", type: "screen", x: 540, y: 60 },
      { id: "n5", label: "Error State", type: "screen", x: 380, y: 200 },
      { id: "n6", label: "Dashboard", type: "end", x: 700, y: 60 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n2", to: "n3" },
      { id: "e3", from: "n3", to: "n4", label: "Valid" },
      { id: "e4", from: "n3", to: "n5", label: "Invalid" },
      { id: "e5", from: "n5", to: "n2" },
      { id: "e6", from: "n4", to: "n6" },
    ],
  },
];

export const screens: Screen[] = [
  { id: "s1", name: "Dashboard Overview", category: "Dashboard", device: "desktop", status: "final", tags: ["analytics", "home"], bgColor: "#1a1a2e" },
  { id: "s2", name: "Analytics Charts", category: "Dashboard", device: "desktop", status: "final", tags: ["charts", "data"], bgColor: "#16213e" },
  { id: "s3", name: "Component Library", category: "Design System", device: "desktop", status: "final", tags: ["ds", "components"], bgColor: "#0f3460" },
  { id: "s4", name: "Login Screen", category: "Auth", device: "desktop", status: "final", tags: ["auth"], bgColor: "#1a1a2e" },
  { id: "s5", name: "Mobile Dashboard", category: "Mobile", device: "mobile", status: "wip", tags: ["mobile", "home"], bgColor: "#533483" },
  { id: "s6", name: "Settings Profile", category: "Settings", device: "desktop", status: "final", tags: ["settings"], bgColor: "#2c3e50" },
  { id: "s7", name: "Wireframe Viewer", category: "Core", device: "desktop", status: "wip", tags: ["wireframes"], bgColor: "#1e3a5f" },
  { id: "s8", name: "Mobile Onboarding", category: "Mobile", device: "mobile", status: "concept", tags: ["mobile", "onboarding"], bgColor: "#4a0072" },
  { id: "s9", name: "Team Management", category: "Settings", device: "desktop", status: "wip", tags: ["team"], bgColor: "#1a3a4a" },
  { id: "s10", name: "Color System", category: "Design System", device: "desktop", status: "final", tags: ["colors", "ds"], bgColor: "#1a1a3e" },
  { id: "s11", name: "Documentation", category: "Docs", device: "desktop", status: "final", tags: ["docs"], bgColor: "#2a1a3a" },
  { id: "s12", name: "Tablet View", category: "Mobile", device: "tablet", status: "concept", tags: ["tablet"], bgColor: "#1a3a2a" },
];

export const assets: Asset[] = [
  { id: "a1", name: "Logo Full", type: "logo", tags: ["brand", "main"], format: "SVG", size: "4.2 KB" },
  { id: "a2", name: "Logo Mark", type: "logo", tags: ["brand", "icon"], format: "SVG", size: "1.8 KB" },
  { id: "a3", name: "Logo Dark", type: "logo", tags: ["brand", "dark"], format: "SVG", size: "4.2 KB" },
  { id: "a4", name: "Home Illustration", type: "illustration", tags: ["hero", "home"], format: "SVG", size: "12.4 KB" },
  { id: "a5", name: "Empty State #1", type: "illustration", tags: ["empty", "data"], format: "SVG", size: "8.1 KB" },
  { id: "a6", name: "Empty State #2", type: "illustration", tags: ["empty", "search"], format: "SVG", size: "7.3 KB" },
  { id: "a7", name: "Success State", type: "illustration", tags: ["success"], format: "SVG", size: "6.9 KB" },
  { id: "a8", name: "Icon Set — UI", type: "icon", tags: ["ui", "system"], format: "SVG", size: "48.2 KB" },
  { id: "a9", name: "Icon Set — Brand", type: "icon", tags: ["brand"], format: "SVG", size: "22.6 KB" },
  { id: "a10", name: "Avatar Placeholder", type: "image", tags: ["avatar", "user"], format: "PNG", size: "3.4 KB" },
  { id: "a11", name: "Cover Image", type: "image", tags: ["cover", "hero"], format: "WEBP", size: "124 KB" },
  { id: "a12", name: "Pattern Tile", type: "image", tags: ["pattern", "bg"], format: "SVG", size: "2.1 KB" },
];

export const metrics: Metric[] = [
  { label: "Components", value: 48, delta: "+6", positive: true },
  { label: "Screens", value: 124, delta: "+18", positive: true },
  { label: "Wireframes", value: 67, delta: "+12", positive: true },
  { label: "User Flows", value: 14, delta: "+2", positive: true },
  { label: "Tokens", value: 312, delta: "+24", positive: true },
  { label: "Assets", value: 89, delta: "+11", positive: true },
];

export const activity: Activity[] = [
  { id: "act1", user: "Sara M.", avatar: "SM", action: "updated", target: "Wireframe — Onboarding Welcome", time: "2m ago" },
  { id: "act2", user: "Carlos T.", avatar: "CT", action: "approved", target: "Dashboard Analytics flow", time: "18m ago" },
  { id: "act3", user: "Ana R.", avatar: "AR", action: "added", target: "New component — Data Table", time: "1h ago" },
  { id: "act4", user: "Miguel H.", avatar: "MH", action: "commented on", target: "Settings — Team wireframe", time: "2h ago" },
  { id: "act5", user: "Sara M.", avatar: "SM", action: "exported", target: "Color tokens v3.2", time: "3h ago" },
  { id: "act6", user: "Carlos T.", avatar: "CT", action: "created", target: "Mobile Onboarding flow", time: "5h ago" },
  { id: "act7", user: "Ana R.", avatar: "AR", action: "updated", target: "Typography scale — Body fonts", time: "1d ago" },
  { id: "act8", user: "Miguel H.", avatar: "MH", action: "merged", target: "Design system v3.1 → main", time: "2d ago" },
];

export const recentPages = [
  { label: "Design System", href: "/design-system", icon: "Palette" },
  { label: "Component Library", href: "/components", icon: "Blocks" },
  { label: "Wireframes", href: "/wireframes", icon: "Layout" },
  { label: "Overview", href: "/overview", icon: "LayoutDashboard" },
];

export const motionTokens = [
  { name: "instant", duration: "0ms", easing: "linear", usage: "State toggles" },
  { name: "fast", duration: "100ms", easing: "ease-out", usage: "Micro-interactions" },
  { name: "normal", duration: "200ms", easing: "cubic-bezier(0.4, 0, 0.2, 1)", usage: "Default transitions" },
  { name: "slow", duration: "350ms", easing: "cubic-bezier(0.4, 0, 0.2, 1)", usage: "Page transitions" },
  { name: "enter", duration: "250ms", easing: "cubic-bezier(0, 0, 0.2, 1)", usage: "Elements entering" },
  { name: "exit", duration: "200ms", easing: "cubic-bezier(0.4, 0, 1, 1)", usage: "Elements leaving" },
  { name: "spring", duration: "500ms", easing: "cubic-bezier(0.175, 0.885, 0.32, 1.275)", usage: "Playful interactions" },
];

export const shadowTokens = [
  { name: "xs", value: "0 1px 2px rgba(0,0,0,0.4)", usage: "Subtle lift" },
  { name: "sm", value: "0 2px 8px rgba(0,0,0,0.4)", usage: "Cards" },
  { name: "md", value: "0 4px 16px rgba(0,0,0,0.5)", usage: "Dropdowns" },
  { name: "lg", value: "0 8px 32px rgba(0,0,0,0.5)", usage: "Modals" },
  { name: "xl", value: "0 16px 64px rgba(0,0,0,0.6)", usage: "Popovers" },
  { name: "glow", value: "0 0 24px rgba(99,102,241,0.15)", usage: "Accent elements" },
];

export const radiusTokens = [
  { name: "none", value: "0px" },
  { name: "xs", value: "2px" },
  { name: "sm", value: "4px" },
  { name: "md", value: "6px" },
  { name: "lg", value: "8px" },
  { name: "xl", value: "12px" },
  { name: "2xl", value: "16px" },
  { name: "3xl", value: "24px" },
  { name: "full", value: "9999px" },
];
