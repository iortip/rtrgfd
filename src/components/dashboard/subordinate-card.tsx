"use client";

import React from "react";
import { motion } from "framer-motion";
import { Admin } from "@/lib/types";
import { getRankConfig } from "@/lib/ranks";
import { normalizeForumLink, normalizeDiscordLink } from "@/lib/links";
import { formatDate, formatDateTime, getStatusLabel, getStatusBgColor, getStatusColor } from "@/lib/utils";
import {
  ForumIcon,
  DiscordIcon,
  WarningIcon,
  CalendarIcon,
  ClockIcon,
} from "@/components/icons";
import SteamAvatar from "./steam-avatar";

interface SubordinateCardProps {
  admin: Admin;
  index: number;
  animationsEnabled: boolean;
}

export default function SubordinateCard({ admin, index, animationsEnabled }: SubordinateCardProps) {
  const rankConfig = getRankConfig(admin.rang);
  const forumUrl = normalizeForumLink(admin.forumLink);
  const discordUrl = normalizeDiscordLink(admin.discordLink);

  const progress = admin.required > 0 ? Math.min((admin.tickets7d / admin.required) * 100, 100) : 100;
  const progressColor =
    progress >= 100
      ? "bg-emerald-500"
      : progress >= 60
        ? "bg-amber-500"
        : "bg-red-500";

  return (
    <motion.div
      className="glass rounded-xl p-5 transition-all duration-200 hover:scale-[1.01] gradient-border group"
      initial={animationsEnabled ? { opacity: 0, y: 15 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      {/* Top: Avatar + Name + Rank */}
      <div className="flex items-start gap-3 mb-4">
        <div className="relative">
          <SteamAvatar
            steam64Id={admin.steam64Id}
            name={admin.realName}
            size="md"
          />
          {admin.online && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[rgb(var(--primary))] online-pulse" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={rankConfig.icon} alt="" className="w-4 h-4 object-contain shrink-0" />
            <h3 className="text-sm font-semibold truncate" style={{ color: "rgb(var(--text-primary))" }}>
              {admin.realName || admin.profileName}
            </h3>
          </div>
          <p className="text-xs truncate" style={{ color: rankConfig.color }}>
            {admin.rang}
          </p>
          {admin.profileName && admin.realName && admin.profileName !== admin.realName && (
            <p className="text-xs truncate mt-0.5" style={{ color: "rgb(var(--text-muted))" }}>
              {admin.profileName}
            </p>
          )}
        </div>

        {/* Status badge */}
        <span className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusBgColor(admin.status)} ${getStatusColor(admin.status)}`}>
          {getStatusLabel(admin.status)}
        </span>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <StatCell label="7 дней" value={admin.tickets7d} />
        <StatCell label="30 дней" value={admin.tickets30d} />
        <StatCell label="Минимум" value={admin.required} />
      </div>

      {/* Progress bar */}
      {admin.required > 0 && (
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1">
            <span style={{ color: "rgb(var(--text-muted))" }}>Прогресс</span>
            <span style={{ color: "rgb(var(--text-secondary))" }}>{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full" style={{ background: "rgba(var(--secondary), 0.5)" }}>
            <div
              className={`h-full rounded-full progress-bar ${progressColor}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Details */}
      <div className="space-y-1.5 mb-3">
        <DetailRow label="Отдел" value={admin.department} />
        <DetailRow
          label="Дата вступления"
          value={formatDate(admin.joinDate)}
          icon={<CalendarIcon size={11} />}
        />
        <DetailRow
          label="Обновлено"
          value={formatDateTime(admin.lastUpdate)}
          icon={<ClockIcon size={11} />}
        />
        <DetailRow label="Зарплата 30д" value={String(admin.salary30d)} />
        {admin.salaryBonus > 0 && (
          <DetailRow label="Бонус" value={String(admin.salaryBonus)} />
        )}
        {admin.salaryText && (
          <DetailRow label="Зарплата" value={admin.salaryText} />
        )}
      </div>

      {/* Badges row */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {admin.warning > 0 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-500/20 border border-red-500/30 text-red-400">
            <WarningIcon size={10} />
            {admin.warning} пред.
          </span>
        )}

        {admin.probation && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/20 border border-amber-500/30 text-amber-400">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.imgur.com/Mh98NZ5.png" alt="" className="w-3 h-3" />
            Испытательный
          </span>
        )}

        {admin.salaryBest && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-500/20 border border-yellow-500/30 text-yellow-400">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.imgur.com/IAIJe65.png" alt="" className="w-3 h-3" />
            Лучший
          </span>
        )}

        {admin.vacation && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.imgur.com/gykWRac.png" alt="" className="w-3 h-3" />
            Отпуск
          </span>
        )}
      </div>

      {/* Links */}
      <div className="flex gap-2">
        {forumUrl ? (
          <a
            href={forumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all hover:scale-105"
            style={{ background: "rgba(var(--secondary), 0.5)", color: "rgb(var(--text-secondary))" }}
          >
            <ForumIcon size={12} />
            Форум
          </a>
        ) : (
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs opacity-30 cursor-not-allowed"
            style={{ background: "rgba(var(--secondary), 0.3)", color: "rgb(var(--text-muted))" }}>
            <ForumIcon size={12} />
            Форум
          </span>
        )}

        {discordUrl ? (
          <a
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all hover:scale-105"
            style={{ background: "rgba(88, 101, 242, 0.15)", color: "#7289da" }}
          >
            <DiscordIcon size={12} />
            Discord
          </a>
        ) : (
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs opacity-30 cursor-not-allowed"
            style={{ background: "rgba(var(--secondary), 0.3)", color: "rgb(var(--text-muted))" }}>
            <DiscordIcon size={12} />
            Discord
          </span>
        )}
      </div>
    </motion.div>
  );
}

function StatCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg p-2.5 text-center" style={{ background: "rgba(var(--secondary), 0.4)" }}>
      <p className="text-xs mb-0.5" style={{ color: "rgb(var(--text-muted))" }}>{label}</p>
      <p className="text-base font-bold" style={{ color: "rgb(var(--text-primary))" }}>{value}</p>
    </div>
  );
}

function DetailRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="flex items-center gap-1" style={{ color: "rgb(var(--text-muted))" }}>
        {icon}
        {label}
      </span>
      <span className="truncate ml-2 text-right" style={{ color: "rgb(var(--text-secondary))" }}>
        {value || "\u2014"}
      </span>
    </div>
  );
}
