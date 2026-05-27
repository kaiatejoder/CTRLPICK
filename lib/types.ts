export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
}

export interface ColorToken {
  name: string;
  value: string;
  hex: string;
  rgb: string;
  usage: string;
}

export interface ColorScale {
  name: string;
  colors: ColorToken[];
}

export interface TypographyToken {
  name: string;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing: string;
  sample: string;
}

export interface SpacingToken {
  name: string;
  value: string;
  px: number;
}

export interface Component {
  id: string;
  name: string;
  category: string;
  description: string;
  variants: string[];
  status: "stable" | "beta" | "deprecated";
  tokens: string[];
}

export interface Wireframe {
  id: string;
  name: string;
  flow: string;
  status: "draft" | "review" | "approved";
  author: string;
  date: string;
  tags: string[];
  notes: string;
  version: string;
}

export interface FlowNode {
  id: string;
  label: string;
  type: "start" | "screen" | "decision" | "end" | "action";
  x: number;
  y: number;
}

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export interface UserFlow {
  id: string;
  name: string;
  description: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface Screen {
  id: string;
  name: string;
  category: string;
  device: "desktop" | "mobile" | "tablet";
  status: "final" | "wip" | "concept";
  tags: string[];
  bgColor: string;
}

export interface Asset {
  id: string;
  name: string;
  type: "logo" | "icon" | "illustration" | "image";
  tags: string[];
  format: string;
  size: string;
}

export interface Metric {
  label: string;
  value: number | string;
  delta?: string;
  positive?: boolean;
}

export interface Activity {
  id: string;
  user: string;
  avatar: string;
  action: string;
  target: string;
  time: string;
}
