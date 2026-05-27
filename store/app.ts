"use client";
import { create } from "zustand";

interface AppStore {
  sidebarCollapsed: boolean;
  activeSection: string;
  searchOpen: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (v: boolean) => void;
  setActiveSection: (s: string) => void;
  setSearchOpen: (v: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  sidebarCollapsed: false,
  activeSection: "overview",
  searchOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
  setActiveSection: (section) => set({ activeSection: section }),
  setSearchOpen: (v) => set({ searchOpen: v }),
}));
