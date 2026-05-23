"use client";

import React from "react";
import { motion } from "framer-motion";
import { Admin } from "@/lib/types";
import { getRankConfig } from "@/lib/ranks";
import { formatDate, getStatusLabel, getStatusColor } from "@/lib/utils";
import SteamAvatar from "./steam-avatar";
import { WarningIcon } from "@/components/icons";

interface SubordinateTableProps {
  admins: Admin[];
  animationsEnabled: boolean;
}

export default function SubordinateTable({ admins, animationsEnabled }: SubordinateTableProps) {
  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "rgba(var(--secondary), 0.5)" }}>
              <th className="text-left px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>Имя</th>
              <th className="text-left px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>Ранг</th>
              <th className="text-left px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>Статус</th>
              <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>7д</th>
              <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>30д</th>
              <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>Мин.</th>
              <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>Варны</th>
              <th className="text-left px-4 py-3 text-xs font-medium" style={{ color: "rgb(var(--text-muted))" }}>Дата</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin, i) => {
              const rankConfig = getRankConfig(admin.rang);
              return (
                <motion.tr
                  key={admin.id}
                  className="border-t transition-colors hover:bg-white/[0.02]"
                  style={{ borderColor: "rgba(var(--accent), 0.07)" }}
                  initial={animationsEnabled ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <SteamAvatar steam64Id={admin.steam64Id} name={admin.realName} size="sm" />
                      <div>
                        <p className="font-medium truncate max-w-[150px]" style={{ color: "rgb(var(--text-primary))" }}>
                          {admin.realName}
                        </p>
                        {admin.online && (
                          <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={rankConfig.icon} alt="" className="w-4 h-4" />
                      <span className="text-xs truncate" style={{ color: rankConfig.color }}>{admin.rang}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs ${getStatusColor(admin.status)}`}>
                      {getStatusLabel(admin.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center font-semibold" style={{ color: "rgb(var(--text-primary))" }}>
                    {admin.tickets7d}
                  </td>
                  <td className="px-4 py-3 text-center font-semibold" style={{ color: "rgb(var(--text-primary))" }}>
                    {admin.tickets30d}
                  </td>
                  <td className="px-4 py-3 text-center" style={{ color: "rgb(var(--text-secondary))" }}>
                    {admin.required}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {admin.warning > 0 ? (
                      <span className="inline-flex items-center gap-1 text-red-400">
                        <WarningIcon size={12} />
                        {admin.warning}
                      </span>
                    ) : (
                      <span style={{ color: "rgb(var(--text-muted))" }}>0</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: "rgb(var(--text-muted))" }}>
                    {formatDate(admin.joinDate)}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
