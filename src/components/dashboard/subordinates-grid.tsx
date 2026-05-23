"use client";

import React from "react";
import { Admin, SortKey, SortDirection, StatusFilter, ViewMode } from "@/lib/types";
import SubordinateCard from "./subordinate-card";
import SubordinateTable from "./subordinate-table";
import EmptyState from "./empty-state";

interface SubordinatesGridProps {
  subordinates: Admin[];
  searchQuery: string;
  statusFilter: StatusFilter;
  departmentFilter: string;
  sortKey: SortKey;
  sortDirection: SortDirection;
  viewMode: ViewMode;
  animationsEnabled: boolean;
}

function filterAndSort(
  admins: Admin[],
  searchQuery: string,
  statusFilter: StatusFilter,
  departmentFilter: string,
  sortKey: SortKey,
  sortDirection: SortDirection
): Admin[] {
  let filtered = [...admins];

  // Search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (a) =>
        a.realName.toLowerCase().includes(q) ||
        a.profileName.toLowerCase().includes(q)
    );
  }

  // Status filter
  if (statusFilter !== "all") {
    filtered = filtered.filter((a) => {
      const s = a.status.toLowerCase();
      switch (statusFilter) {
        case "active":
          return s === "активен" || s === "active";
        case "vacation":
          return a.vacation || s === "в отпуске" || s === "vacation";
        case "frost":
          return s === "мороз" || s === "frost" || s === "заморожен";
        case "warning":
          return a.warning > 0;
        default:
          return true;
      }
    });
  }

  // Department filter
  if (departmentFilter) {
    filtered = filtered.filter((a) => a.department === departmentFilter);
  }

  // Sort
  filtered.sort((a, b) => {
    let cmp = 0;
    switch (sortKey) {
      case "name":
        cmp = (a.realName || a.profileName).localeCompare(b.realName || b.profileName, "ru");
        break;
      case "7d":
        cmp = a.tickets7d - b.tickets7d;
        break;
      case "30d":
        cmp = a.tickets30d - b.tickets30d;
        break;
      case "warning":
        cmp = a.warning - b.warning;
        break;
      case "join_date":
        cmp = (a.joinDate || "").localeCompare(b.joinDate || "");
        break;
    }
    return sortDirection === "asc" ? cmp : -cmp;
  });

  return filtered;
}

export default function SubordinatesGrid({
  subordinates,
  searchQuery,
  statusFilter,
  departmentFilter,
  sortKey,
  sortDirection,
  viewMode,
  animationsEnabled,
}: SubordinatesGridProps) {
  const filtered = filterAndSort(
    subordinates,
    searchQuery,
    statusFilter,
    departmentFilter,
    sortKey,
    sortDirection
  );

  if (filtered.length === 0) {
    return (
      <EmptyState
        title="Нет результатов"
        description="Попробуйте изменить параметры поиска или фильтрации"
      />
    );
  }

  if (viewMode === "table") {
    return <SubordinateTable admins={filtered} animationsEnabled={animationsEnabled} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
      {filtered.map((admin, i) => (
        <SubordinateCard
          key={admin.id}
          admin={admin}
          index={i}
          animationsEnabled={animationsEnabled}
        />
      ))}
    </div>
  );
}
