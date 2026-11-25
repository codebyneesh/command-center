"use client";

import { useState, type ReactNode } from "react";
import { DashboardHeader } from "./DashboardHeader";
import {
  DashboardTabs,
  type DashboardTab,
} from "./DashboardTabs";

interface DashboardShellProps {
  life: ReactNode;
  work: ReactNode;
}

export function DashboardShell({
  life,
  work,
}: DashboardShellProps) {
  const [activeTab, setActiveTab] =
    useState<DashboardTab>("life");

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DashboardHeader />

        <main className="py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">
                {activeTab === "life"
                  ? "Your Life"
                  : "Your Work"}
              </h1>

              <p className="mt-1 text-sm text-muted">
                {activeTab === "life"
                  ? "Make time for what matters."
                  : "Focus on what moves you forward."}
              </p>
            </div>

            <DashboardTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {activeTab === "life" ? life : work}
        </main>
      </div>
    </div>
  );
}