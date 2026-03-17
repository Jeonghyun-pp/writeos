"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";
import { DashboardOverview } from "@/components/dashboard/overview";
import { EditorView } from "@/components/editor/editor-view";

const pageTitles: Record<string, string> = {
  dashboard: "대시보드",
  content: "콘텐츠",
  distribute: "배포",
  subscribers: "구독자",
  community: "커뮤니티",
  monetization: "수익화",
  automation: "자동화",
  analytics: "분석",
  settings: "설정",
};

export default function Home() {
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeItem={activeNav} onNavigate={setActiveNav} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar title={pageTitles[activeNav] || "대시보드"} />
        <main className="flex-1 overflow-y-auto">
          {activeNav === "dashboard" && <DashboardOverview />}
          {activeNav === "content" && <EditorView />}
          {activeNav !== "dashboard" && activeNav !== "content" && (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <p className="text-lg font-medium text-gray-500 dark:text-gray-400">
                  {pageTitles[activeNav]} 페이지
                </p>
                <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
                  준비 중입니다
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
