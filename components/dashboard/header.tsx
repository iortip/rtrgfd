"use client";

import React from "react";
import { RefreshIcon, SettingsIcon, ClockIcon } from "@/components/icons";
import { formatDateTime } from "@/lib/utils";

interface HeaderProps {
  lastUpdated: string | null;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenSettings: () => void;
}

export default function Header({
  lastUpdated,
  isLoading,
  onRefresh,
  onOpenSettings,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & title */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.imgur.com/7jx4MKF.png"
              alt="UnionTeams"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
            />
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: "rgb(var(--text-primary))" }}>
                UnionTeams
              </h1>
              <p className="text-xs sm:text-sm hidden sm:block" style={{ color: "rgb(var(--text-muted))" }}>
                Панель администрации сервера 4
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Last updated indicator */}
            {lastUpdated && (
              <div className="hidden md:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full" style={{ color: "rgb(var(--text-muted))", background: "rgba(var(--secondary), 0.5)" }}>
                <ClockIcon size={12} />
                <span>{formatDateTime(lastUpdated)}</span>
              </div>
            )}

            {/* Refresh button */}
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-2 sm:p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50"
              style={{ background: "rgba(var(--secondary), 0.5)" }}
              title="Обновить данные"
            >
              <RefreshIcon size={18} className={`${isLoading ? "animate-spin" : ""}`} />
            </button>

            {/* Settings button */}
            <button
              onClick={onOpenSettings}
              className="p-2 sm:p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: "rgba(var(--secondary), 0.5)" }}
              title="Настройки"
            >
              <SettingsIcon size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
