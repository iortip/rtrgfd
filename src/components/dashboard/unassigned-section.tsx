"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Admin, SortKey, SortDirection, ViewMode, StatusFilter } from "@/lib/types";
import SubordinatesGrid from "./subordinates-grid";
import { ChevronDownIcon, UsersIcon } from "@/components/icons";

interface UnassignedSectionProps {
  admins: Admin[];
  searchQuery: string;
  statusFilter: StatusFilter;
  departmentFilter: string;
  sortKey: SortKey;
  sortDirection: SortDirection;
  viewMode: ViewMode;
  animationsEnabled: boolean;
}

export default function UnassignedSection({
  admins,
  searchQuery,
  statusFilter,
  departmentFilter,
  sortKey,
  sortDirection,
  viewMode,
  animationsEnabled,
}: UnassignedSectionProps) {
  const [expanded, setExpanded] = useState(false);

  if (admins.length === 0) return null;

  return (
    <div className="glass rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-5 transition-colors hover:bg-white/[0.02]"
      >
        <div className="flex items-center gap-3">
          <UsersIcon size={18} className="opacity-60" />
          <span className="text-sm font-semibold" style={{ color: "rgb(var(--text-primary))" }}>
            Без привязки к старшему
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(var(--accent), 0.15)",
              color: "rgb(var(--text-muted))",
            }}
          >
            {admins.length}
          </span>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDownIcon size={18} className="opacity-50" />
        </motion.div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0">
              <SubordinatesGrid
                subordinates={admins}
                searchQuery={searchQuery}
                statusFilter={statusFilter}
                departmentFilter={departmentFilter}
                sortKey={sortKey}
                sortDirection={sortDirection}
                viewMode={viewMode}
                animationsEnabled={animationsEnabled}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
