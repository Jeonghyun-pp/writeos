"use client";

import { useState } from "react";
import { BlockEditor } from "./block-editor";
import { AIPanel } from "./ai-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, Eye, ChevronDown } from "lucide-react";

export function EditorView() {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="flex h-full">
      {/* Main Editor Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Editor Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-3 dark:border-gray-800">
          <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
            <ArrowLeft className="h-4 w-4" />
            뒤로
          </button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Save className="h-4 w-4" />
              임시저장
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4" />
              미리보기
            </Button>
            <Button size="sm">
              발행
              <ChevronDown className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Title + Editor */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-6 py-8">
            <input
              type="text"
              placeholder="제목을 입력하세요"
              className="mb-6 w-full border-0 bg-transparent text-3xl font-bold text-gray-900 placeholder:text-gray-300 focus:outline-none dark:text-white dark:placeholder:text-gray-600"
            />
            <BlockEditor onAIClick={() => setAiOpen(!aiOpen)} />
          </div>
        </div>
      </div>

      {/* AI Panel */}
      <AIPanel open={aiOpen} onClose={() => setAiOpen(false)} />
    </div>
  );
}
