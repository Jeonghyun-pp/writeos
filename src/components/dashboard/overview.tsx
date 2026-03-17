"use client";

import { Users, DollarSign, Mail, Eye, TrendingUp, Sparkles } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const recentPosts = [
  { id: 1, title: "AI 시대의 콘텐츠 전략", status: "published", date: "2026.03.15", opens: 1234, clicks: 456 },
  { id: 2, title: "뉴스레터 성장의 비밀", status: "scheduled", date: "2026.03.20", opens: 0, clicks: 0 },
  { id: 3, title: "크리에이터 수익화 가이드", status: "draft", date: "", opens: 0, clicks: 0 },
];

const statusMap: Record<string, { label: string; variant: "success" | "warning" | "neutral" }> = {
  published: { label: "발행됨", variant: "success" },
  scheduled: { label: "예약", variant: "warning" },
  draft: { label: "초안", variant: "neutral" },
};

export function DashboardOverview() {
  return (
    <div className="space-y-6 p-6">
      {/* AI Insight Card */}
      <div className="flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-800/50 dark:bg-indigo-950/30">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/50">
          <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-indigo-900 dark:text-indigo-200">AI 인사이트</p>
          <p className="mt-0.5 text-sm text-indigo-700 dark:text-indigo-300">
            이번 주 구독자 이탈 위험 12명이 감지되었습니다. 맞춤형 콘텐츠를 보내 리텐션을 높여보세요.
          </p>
          <Button variant="ghost" size="sm" className="mt-2 text-indigo-700 hover:bg-indigo-100 dark:text-indigo-300">
            자동 이메일 만들기 →
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="총 구독자"
          value="3,456"
          trend={{ value: "+128 이번 주", direction: "up" }}
          icon={Users}
        />
        <StatCard
          label="이번 달 수익"
          value="₩2,340,000"
          trend={{ value: "+18.2%", direction: "up" }}
          icon={DollarSign}
        />
        <StatCard
          label="최근 발송"
          value="2,890건"
          trend={{ value: "오픈율 62.3%", direction: "up" }}
          icon={Mail}
        />
        <StatCard
          label="웹 조회수"
          value="12,456"
          trend={{ value: "-3.1%", direction: "down" }}
          icon={Eye}
        />
      </div>

      {/* Recent Content */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">최근 콘텐츠</h2>
          <Button variant="ghost" size="sm">
            전체 보기 →
          </Button>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {recentPosts.map((post) => {
            const status = statusMap[post.status];
            return (
              <div key={post.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{post.title}</p>
                    <p className="text-xs text-gray-500">{post.date || "작성 중"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {post.status === "published" && (
                    <div className="hidden items-center gap-3 text-xs text-gray-500 sm:flex">
                      <span>오픈 {post.opens.toLocaleString()}</span>
                      <span>클릭 {post.clicks.toLocaleString()}</span>
                    </div>
                  )}
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Growth Stats */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Subscriber Growth */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">구독자 증가 추이</h3>
            <Badge variant="success">
              <TrendingUp className="mr-1 h-3 w-3" />
              +12.4%
            </Badge>
          </div>
          <div className="mt-4 flex h-40 items-end gap-2">
            {[40, 55, 45, 60, 75, 65, 80, 90, 85, 95, 88, 100].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm bg-indigo-100 dark:bg-indigo-900/30" style={{ height: `${h}%` }}>
                <div
                  className="w-full rounded-t-sm bg-indigo-500 dark:bg-indigo-500"
                  style={{ height: `${Math.min(100, h * 0.7)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-400">
            <span>4월</span>
            <span>3월</span>
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="font-semibold text-gray-900 dark:text-white">수익 구성</h3>
          <div className="mt-4 space-y-3">
            {[
              { label: "멤버십 구독", amount: "₩1,800,000", pct: 77, color: "bg-indigo-500" },
              { label: "디지털 상품", amount: "₩320,000", pct: 14, color: "bg-emerald-500" },
              { label: "후원 (커피)", amount: "₩120,000", pct: 5, color: "bg-amber-500" },
              { label: "광고 수익", amount: "₩100,000", pct: 4, color: "bg-pink-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{item.amount}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
