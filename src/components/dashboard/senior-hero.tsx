"use client";

import React from "react";
import { motion } from "framer-motion";
import { Admin, TeamStats } from "@/lib/types";
import { getRankConfig } from "@/lib/ranks";
import { normalizeForumLink, normalizeDiscordLink } from "@/lib/links";
import { formatDate, getStatusLabel, getStatusBgColor } from "@/lib/utils";
import { ForumIcon, DiscordIcon, ShieldIcon, CalendarIcon, WarningIcon } from "@/components/icons";
import SteamAvatar from "./steam-avatar";
import CopyButtons from "./copy-buttons";

interface SeniorHeroProps {
  senior: Admin;
  subordinates: Admin[];
  stats: TeamStats;
  animationsEnabled: boolean;
}

export default function SeniorHero({
  senior,
  subordinates,
  stats,
  animationsEnabled,
}: SeniorHeroProps) {
  const rankConfig = getRankConfig(senior.rang);
  const forumUrl = normalizeForumLink(senior.forumLink);
  const discordUrl = normalizeDiscordLink(senior.discordLink);

  return (
    <motion.div
      className="glass rounded-2xl p-6 sm:p-8 gradient-border"
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Left: Avatar and basic info */}
        <motion.div
          className="flex flex-col sm:flex-row items-center sm:items-start gap-5"
          initial={animationsEnabled ? { opacity: 0, x: -10 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <div className="relative">
            <SteamAvatar
              steam64Id={senior.steam64Id}
              name={senior.realName}
              size="xl"
              isSenior={true}
            />
            {senior.online && (
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-[rgb(var(--primary))] online-pulse" />
            )}
          </div>

          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={rankConfig.icon} alt={rankConfig.label} className="w-5 h-5 object-contain" />
              <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "rgb(var(--text-primary))" }}>
                {senior.realName || senior.profileName}
              </h2>
            </div>

            <p className="text-sm mb-3" style={{ color: rankConfig.color }}>
              {senior.rang}
            </p>

            {/* Status badges */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusBgColor(senior.status)}`}>
                {getStatusLabel(senior.status)}
              </span>

              {senior.online && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                  Online
                </span>
              )}

              {senior.probation && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 border border-amber-500/30 text-amber-400">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://i.imgur.com/Mh98NZ5.png" alt="" className="w-4 h-4" />
                  Испытательный
                </span>
              )}

              {senior.vacation && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://i.imgur.com/gykWRac.png" alt="" className="w-4 h-4" />
                  В отпуске
                </span>
              )}

              {senior.warning > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 border border-red-500/30 text-red-400">
                  <WarningIcon size={12} />
                  {senior.warning}
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right: Details grid */}
        <motion.div
          className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4"
          initial={animationsEnabled ? { opacity: 0, x: 10 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <InfoBlock label="Отдел" value={senior.department} icon={<ShieldIcon size={14} />} />
          <InfoBlock label="Профиль" value={senior.profileName} />
          <InfoBlock label="Дата вступления" value={formatDate(senior.joinDate)} icon={<CalendarIcon size={14} />} />
          <InfoBlock label="7 дней" value={String(senior.tickets7d)} />
          <InfoBlock label="30 дней" value={String(senior.tickets30d)} />
          <InfoBlock label="Зарплата" value={senior.salaryText || String(senior.salary30d)} />

          {/* Links */}
          <div className="col-span-2 sm:col-span-3 flex gap-2 flex-wrap">
            {forumUrl ? (
              <a
                href={forumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all hover:scale-105"
                style={{ background: "rgba(var(--secondary), 0.6)", color: "rgb(var(--text-secondary))" }}
              >
                <ForumIcon size={14} />
                Форум
              </a>
            ) : (
              <span
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium opacity-40 cursor-not-allowed"
                style={{ background: "rgba(var(--secondary), 0.3)", color: "rgb(var(--text-muted))" }}
              >
                <ForumIcon size={14} />
                Форум
              </span>
            )}

            {discordUrl ? (
              <a
                href={discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all hover:scale-105"
                style={{ background: "rgba(88, 101, 242, 0.2)", color: "#7289da" }}
              >
                <DiscordIcon size={14} />
                Discord
              </a>
            ) : (
              <span
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium opacity-40 cursor-not-allowed"
                style={{ background: "rgba(var(--secondary), 0.3)", color: "rgb(var(--text-muted))" }}
              >
                <DiscordIcon size={14} />
                Discord
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Copy buttons */}
      <div className="mt-6 pt-5 border-t border-white/5">
        <CopyButtons senior={senior} subordinates={subordinates} stats={stats} />
      </div>
    </motion.div>
  );
}

function InfoBlock({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl px-4 py-3"
      style={{ background: "rgba(var(--secondary), 0.4)" }}
    >
      <div className="flex items-center gap-1.5 mb-1">
        {icon && <span style={{ color: "rgb(var(--text-muted))" }}>{icon}</span>}
        <span className="text-xs" style={{ color: "rgb(var(--text-muted))" }}>
          {label}
        </span>
      </div>
      <p className="text-sm font-semibold truncate" style={{ color: "rgb(var(--text-primary))" }}>
        {value || "\u2014"}
      </p>
    </div>
  );
}
