"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Wand2,
  RefreshCw,
  FileText,
  Globe,
  BarChart3,
  X,
  ChevronRight,
} from "lucide-react";

interface AIPanelProps {
  open: boolean;
  onClose: () => void;
}

const aiActions = [
  { id: "continue", label: "이어서 쓰기", icon: Wand2, description: "현재 맥락에서 글을 이어서 작성합니다" },
  { id: "tone", label: "톤 변환", icon: RefreshCw, description: "격식/친근/전문 톤으로 변환합니다" },
  { id: "summarize", label: "요약 생성", icon: FileText, description: "핵심 내용을 간결하게 요약합니다" },
  { id: "translate", label: "번역 (한↔영)", icon: Globe, description: "한국어↔영어 자동 번역" },
  { id: "title", label: "제목 A/B 추천", icon: BarChart3, description: "클릭률 높은 제목 후보를 제안합니다" },
];

export function AIPanel({ open, onClose }: AIPanelProps) {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAction = (actionId: string) => {
    setSelectedAction(actionId);
    setGenerating(true);
    setResult(null);

    // Simulate AI generation
    setTimeout(() => {
      setGenerating(false);
      if (actionId === "title") {
        setResult("1. AI가 바꿔놓은 콘텐츠 제작의 모든 것\n2. 2026년, 크리에이터가 반드시 알아야 할 AI 활용법\n3. 콘텐츠 제작 시간을 50% 줄이는 AI 워크플로우");
      } else if (actionId === "summarize") {
        setResult("이 글은 크리에이터가 AI를 활용하여 콘텐츠 제작 효율을 높이고, 구독자 경험을 개인화하는 방법을 다룹니다. 핵심 포인트는 자동화된 워크플로우 구축, 데이터 기반 콘텐츠 최적화, 그리고 AI 기반 구독자 인사이트 활용입니다.");
      } else {
        setResult("AI가 생성한 결과가 여기에 표시됩니다. 실제 서비스에서는 Claude API를 통해 콘텐츠를 생성합니다.");
      }
    }, 1500);
  };

  return (
    <div
      className={cn(
        "flex h-full flex-col border-l border-gray-200 bg-gray-50 transition-all duration-200 dark:border-gray-800 dark:bg-gray-950",
        open ? "w-80" : "w-0 overflow-hidden border-0"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">AI 어시스턴트</h3>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Actions */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="space-y-1.5">
          {aiActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => handleAction(action.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                  selectedAction === action.id
                    ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400"
                    : "text-gray-700 hover:bg-white dark:text-gray-300 dark:hover:bg-gray-900"
                )}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{action.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{action.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 flex-shrink-0 text-gray-400" />
              </button>
            );
          })}
        </div>

        {/* Result */}
        {(generating || result) && (
          <div className="mt-4 rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
            <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">
              {generating ? "생성 중..." : "결과"}
            </p>
            {generating ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
                <span className="text-sm text-gray-500">AI가 생각하고 있어요...</span>
              </div>
            ) : (
              <>
                <p className="whitespace-pre-line text-sm text-gray-800 dark:text-gray-200">{result}</p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="primary">적용하기</Button>
                  <Button size="sm" variant="ghost">다시 생성</Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
