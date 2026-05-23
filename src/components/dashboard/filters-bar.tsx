"use client";

import React from "react";
import { SortKey, SortDirection, ViewMode, StatusFilter } from "@/lib/types";
import {
  SearchIcon,
  GridIcon,
  ListIcon,
  SortAscIcon,
  SortDescIcon,
  ChevronDownIcon,
} from "@/components/icons";

interface FiltersBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (s: StatusFilter) => void;
  departmentFilter: string;
  onDepartmentFilterChange: (d: string) => void;
  departments: string[];
  sortKey: SortKey;
  onSortKeyChange: (k: SortKey) => void;
  sortDirection: SortDirection;
  onSortDirectionChange: (d: SortDirection) => void;
  viewMode: ViewMode;
  onViewModeChange: (v: ViewMode) => void;
}

export default function FiltersBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  departmentFilter,
  onDepartmentFilterChange,
  departments,
  sortKey,
  onSortKeyChange,
  sortDirection,
  onSortDirectionChange,
  viewMode,
  onViewModeChange,
}: FiltersBarProps) {
  return (
    <div className="glass rounded-xl p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по имени..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{
              background: "rgba(var(--secondary), 0.5)",
              color: "rgb(var(--text-primary))",
              border: "1px solid rgba(var(--accent), 0.1)",
            }}
          />
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as StatusFilter)}
            className="appearance-none pl-3 pr-8 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
            style={{
              background: "rgba(var(--secondary), 0.5)",
              color: "rgb(var(--text-primary))",
              border: "1px solid rgba(var(--accent), 0.1)",
            }}
          >
            <option value="all">Все статусы</option>
            <option value="active">Активен</option>
            <option value="vacation">В отпуске</option>
            <option value="frost">Мороз</option>
            <option value="warning">С предупреждениями</option>
          </select>
          <ChevronDownIcon size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40" />
        </div>

        {/* Department filter */}
        {departments.length > 0 && (
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => onDepartmentFilterChange(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
              style={{
                background: "rgba(var(--secondary), 0.5)",
                color: "rgb(var(--text-primary))",
                border: "1px solid rgba(var(--accent), 0.1)",
              }}
            >
              <option value="">Все отделы</option>
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <ChevronDownIcon size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40" />
          </div>
        )}

        {/* Sort */}
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={sortKey}
              onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
              className="appearance-none pl-3 pr-8 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
              style={{
                background: "rgba(var(--secondary), 0.5)",
                color: "rgb(var(--text-primary))",
                border: "1px solid rgba(var(--accent), 0.1)",
              }}
            >
              <option value="name">По имени</option>
              <option value="7d">По 7 дней</option>
              <option value="30d">По 30 дней</option>
              <option value="warning">По предупреждениям</option>
              <option value="join_date">По дате</option>
            </select>
            <ChevronDownIcon size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40" />
          </div>

          <button
            onClick={() => onSortDirectionChange(sortDirection === "asc" ? "desc" : "asc")}
            className="p-2.5 rounded-xl transition-all hover:scale-105"
            style={{
              background: "rgba(var(--secondary), 0.5)",
              border: "1px solid rgba(var(--accent), 0.1)",
            }}
            title={sortDirection === "asc" ? "По возрастанию" : "По убыванию"}
          >
            {sortDirection === "asc" ? <SortAscIcon size={16} /> : <SortDescIcon size={16} />}
          </button>
        </div>

        {/* View toggle */}
        <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(var(--accent), 0.1)" }}>
          <button
            onClick={() => onViewModeChange("cards")}
            className="p-2.5 transition-all"
            style={{
              background: viewMode === "cards" ? "rgba(var(--accent), 0.2)" : "rgba(var(--secondary), 0.3)",
            }}
          >
            <GridIcon size={16} />
          </button>
          <button
            onClick={() => onViewModeChange("table")}
            className="p-2.5 transition-all"
            style={{
              background: viewMode === "table" ? "rgba(var(--accent), 0.2)" : "rgba(var(--secondary), 0.3)",
            }}
          >
            <ListIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
