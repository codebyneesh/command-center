"use client";

import { useState, type ReactNode } from "react";
import { DashboardHeader } from "./DashboardHeader";
import {
  DashboardTabs,
  type DashboardTab,
} from "./DashboardTabs";

import { DashboardSidebar } from "./DashboardSidebar";
import { HeroBanner } from "../ui/HeroBanner";


interface DashboardShellProps {
  life: ReactNode;
  work: ReactNode;
  signOutAction: () => Promise<void>;
}

export function DashboardShell({
  life,
  work,
  signOutAction,
}: DashboardShellProps) {
  const [activeTab, setActiveTab] =
    useState<DashboardTab>("life");

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="flex min-h-[calc(100vh-2rem)] gap-5">
        <DashboardSidebar signOutAction={signOutAction} />

        <div className="min-w-0 flex-1">
          <DashboardHeader signOutAction={signOutAction} />

          <main className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <DashboardTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
                />
            </div>
            <HeroBanner
              title={activeTab ==="life" ? "Your Life" : "Your Work"}
              subtitle={ 
                activeTab === "life"
                  ? "Make time for what matters."
                  : "Focus on what moves you forward."}
              />
              {activeTab === "life" ? life : work}
                      </main>
        </div>
      </div>
    </div>
  );
}