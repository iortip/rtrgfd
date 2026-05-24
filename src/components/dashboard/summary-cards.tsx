"use client";

import React from "react";
import { motion } from "framer-motion";
import { TeamStats } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import {
  UsersIcon,
  ChartIcon,
  WarningIcon,
  StarIcon,
  SnowflakeIcon,
} from "@/components/icons";

interface SummaryCardsProps {
  stats: TeamStats;
  animationsEnabled: boolean;
}

interface CardData {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  subtext?: string;
}

export default function SummaryCards({ stats, animationsEnabled }: SummaryCardsProps) {
  const cards: CardData[] = [
    {
      label: "Всего подопечных",
      value: stats.total,
      icon: <UsersIcon size={18} />,
      color: "rgba(var(--light-accent), 0.8)",
    },
    {
      label: "Активных",
      value: stats.active,
      icon: <UsersIcon size={18} />,
      color: "rgba(52, 211, 153, 0.8)",
    },
    {
      label: "В отпуске",
      value: stats.vacation,
      icon: <UsersIcon size={18} />,
      color: "rgba(251, 191, 36, 0.8)",
    },
    {
      label: "В морозе",
      value: stats.frost,
      icon: <SnowflakeIcon size={18} />,
      color: "rgba(103, 232, 249, 0.8)",
    },
    {
      label: "За 7 дней",
      value: formatNumber(stats.sum7d),
      icon: <ChartIcon size={18} />,
      color: "rgba(147, 130, 255, 0.8)",
      subtext: `Ср: ${stats.avg7d}`,
    },
    {
      label: "За 30 дней",
      value: formatNumber(stats.sum30d),
      icon: <ChartIcon size={18} />,
      color: "rgba(96, 165, 250, 0.8)",
      subtext: `Ср: ${stats.avg30d}`,
    },
    {
      label: "Предупреждений",
      value: stats.totalWarnings,
      icon: <WarningIcon size={18} />,
      color: stats.totalWarnings > 0 ? "rgba(207, 62, 62, 0.8)" : "rgba(var(--text-muted), 0.8)",
    },
    {
      label: "Лучший (7д)",
      value: stats.best7d ? stats.best7d.tickets7d : "—",
      icon: <StarIcon size={18} />,
      color: "rgba(250, 204, 21, 0.8)",
      subtext: stats.best7d?.realName,
    },
    {
      label: "Лучший (30д)",
      value: stats.best30d ? stats.best30d.tickets30d : "—",
      icon: <StarIcon size={18} />,
      color: "rgba(234, 179, 8, 0.8)",
      subtext: stats.best30d?.realName,
    },
    {
      label: "Ниже минимума",
      value: stats.belowRequired.length,
      icon: <WarningIcon size={18} />,
      color: stats.belowRequired.length > 0 ? "rgba(239, 68, 68, 0.8)" : "rgba(52, 211, 153, 0.8)",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          className="glass rounded-xl p-4 sm:p-5 transition-all duration-200 hover:scale-[1.02]"
          initial={animationsEnabled ? { opacity: 0, y: 15 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04, duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span style={{ color: card.color }}>{card.icon}</span>
            <span className="text-xs" style={{ color: "rgb(var(--text-muted))" }}>
              {card.label}
            </span>
          </div>
          <p className="text-xl sm:text-2xl font-bold" style={{ color: "rgb(var(--text-primary))" }}>
            {card.value}
          </p>
          {card.subtext && (
            <p className="text-xs mt-1 truncate" style={{ color: "rgb(var(--text-muted))" }}>
              {card.subtext}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}
