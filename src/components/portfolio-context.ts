"use client";

import { createContext, useContext } from "react";

export const tabIds = ["posts", "projects", "about", "experience", "skills"] as const;
export type TabId = (typeof tabIds)[number];

export type PortfolioActions = {
  selectTab: (tab: TabId) => void;
  openPost: (id: string) => void;
  openStory: (index: number) => void;
  openContact: () => void;
};

export const PortfolioContext = createContext<PortfolioActions | null>(null);

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error("usePortfolio must be used inside <Portfolio>");
  return context;
}
