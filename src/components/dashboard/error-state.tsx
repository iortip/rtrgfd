"use client";

import React from "react";
import { RefreshIcon } from "@/components/icons";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="glass rounded-2xl p-12 text-center max-w-lg mx-auto">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://i.imgur.com/7jx4MKF.png"
        alt=""
        className="w-24 h-24 mx-auto mb-6 opacity-40 object-contain"
      />
      <h3
        className="text-xl font-bold mb-3"
        style={{ color: "rgb(var(--text-primary))" }}
      >
        Ошибка загрузки данных
      </h3>
      <p className="text-sm mb-6" style={{ color: "rgb(var(--text-muted))" }}>
        {message}
      </p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, rgba(var(--grad-start), 0.3), rgba(var(--grad-end), 0.2))",
          color: "rgb(var(--text-primary))",
          border: "1px solid rgba(var(--accent), 0.2)",
        }}
      >
        <RefreshIcon size={16} />
        Попробовать снова
      </button>
    </div>
  );
}
