"use client";

import React, { useState } from "react";
import { Admin, TeamStats } from "@/lib/types";
import { generateIntermediateStats, generateWeeklyStats, copyToClipboard } from "@/lib/clipboard";
import { CopyIcon, CheckIcon } from "@/components/icons";

interface CopyButtonsProps {
  senior: Admin;
  subordinates: Admin[];
  stats: TeamStats;
}

export default function CopyButtons({ senior, subordinates, stats }: CopyButtonsProps) {
  const [copiedIntermediate, setCopiedIntermediate] = useState(false);
  const [copiedWeekly, setCopiedWeekly] = useState(false);

  const handleCopyIntermediate = async () => {
    const text = generateIntermediateStats(senior, subordinates, stats);
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedIntermediate(true);
      setTimeout(() => setCopiedIntermediate(false), 2000);
    }
  };

  const handleCopyWeekly = async () => {
    const text = generateWeeklyStats(senior, subordinates, stats);
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedWeekly(true);
      setTimeout(() => setCopiedWeekly(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleCopyIntermediate}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        style={{
          background: copiedIntermediate
            ? "rgba(52, 211, 153, 0.2)"
            : "linear-gradient(135deg, rgba(var(--grad-start), 0.3), rgba(var(--grad-end), 0.2))",
          color: copiedIntermediate ? "#34d399" : "rgb(var(--text-primary))",
          border: copiedIntermediate
            ? "1px solid rgba(52, 211, 153, 0.3)"
            : "1px solid rgba(var(--accent), 0.15)",
        }}
      >
        {copiedIntermediate ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {copiedIntermediate ? "Скопировано" : "Промежуточная статистика"}
      </button>

      <button
        onClick={handleCopyWeekly}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        style={{
          background: copiedWeekly
            ? "rgba(52, 211, 153, 0.2)"
            : "linear-gradient(135deg, rgba(var(--grad-start), 0.3), rgba(var(--grad-end), 0.2))",
          color: copiedWeekly ? "#34d399" : "rgb(var(--text-primary))",
          border: copiedWeekly
            ? "1px solid rgba(52, 211, 153, 0.3)"
            : "1px solid rgba(var(--accent), 0.15)",
        }}
      >
        {copiedWeekly ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {copiedWeekly ? "Скопировано" : "Еженедельная статистика"}
      </button>
    </div>
  );
}
