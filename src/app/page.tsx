"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Admin, SeniorGroup, DashboardSettings, SortKey, SortDirection, ViewMode, StatusFilter } from "@/lib/types";
import { fetchAdmins } from "@/lib/api";
import { groupBySenior } from "@/lib/grouping";
import { calculateTeamStats } from "@/lib/stats";
import { getBackgroundUrl } from "@/lib/backgrounds";
import { loadSettings, saveSettings, loadSelectedSenior, saveSelectedSenior } from "@/lib/storage";

import BackgroundLayer from "@/components/dashboard/background-layer";
import Header from "@/components/dashboard/header";
import SeniorTabs from "@/components/dashboard/senior-tabs";
import SeniorHero from "@/components/dashboard/senior-hero";
import SummaryCards from "@/components/dashboard/summary-cards";
import FiltersBar from "@/components/dashboard/filters-bar";
import SubordinatesGrid from "@/components/dashboard/subordinates-grid";
import UnassignedSection from "@/components/dashboard/unassigned-section";
import SettingsModal from "@/components/dashboard/settings-modal";
import LoadingState from "@/components/dashboard/loading-state";
import ErrorState from "@/components/dashboard/error-state";
import EmptyState from "@/components/dashboard/empty-state";

export default function DashboardPage() {
  // Data state
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  // UI state
  const [selectedSeniorId, setSelectedSeniorId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<DashboardSettings>({
    backgroundId: "bg1",
    blurIntensity: 16,
    transparency: 0.6,
    animationsEnabled: true,
  });

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  // Load settings from localStorage
  useEffect(() => {
    const s = loadSettings();
    setSettings(s);
    const savedSenior = loadSelectedSenior();
    if (savedSenior) setSelectedSeniorId(savedSenior);
  }, []);

  // Save settings
  const handleSettingsChange = useCallback((newSettings: DashboardSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  }, []);

  // Fetch data
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdmins();
      setAdmins(data);
      setLastUpdated(new Date().toISOString());
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Неизвестная ошибка";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Group data
  const { groups, unassigned } = useMemo(() => groupBySenior(admins), [admins]);

  // Seniors list
  const seniors = useMemo(() => groups.map((g) => g.senior), [groups]);

  // Auto-select first senior
  useEffect(() => {
    if (seniors.length > 0 && !selectedSeniorId) {
      const saved = loadSelectedSenior();
      if (saved && seniors.find((s) => s.steam64Id === saved)) {
        setSelectedSeniorId(saved);
      } else {
        setSelectedSeniorId(seniors[0].steam64Id);
      }
    }
  }, [seniors, selectedSeniorId]);

  const handleSelectSenior = useCallback((id: string) => {
    setSelectedSeniorId(id);
    saveSelectedSenior(id);
  }, []);

  // Current group
  const currentGroup: SeniorGroup | null = useMemo(() => {
    if (!selectedSeniorId) return null;
    return groups.find((g) => g.senior.steam64Id === selectedSeniorId) || null;
  }, [groups, selectedSeniorId]);

  // Stats
  const stats = useMemo(() => {
    if (!currentGroup) return null;
    return calculateTeamStats(currentGroup.subordinates);
  }, [currentGroup]);

  // Departments for filter
  const departments = useMemo(() => {
    if (!currentGroup) return [];
    const deps = new Set<string>();
    currentGroup.subordinates.forEach((a) => {
      if (a.department) deps.add(a.department);
    });
    return Array.from(deps).sort();
  }, [currentGroup]);

  const bgUrl = getBackgroundUrl(settings.backgroundId);

  return (
    <div className="min-h-screen">
      <BackgroundLayer url={bgUrl} transparency={settings.transparency} />

      <Header
        lastUpdated={lastUpdated}
        isLoading={loading}
        onRefresh={loadData}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {loading && admins.length === 0 ? (
          <LoadingState />
        ) : error && admins.length === 0 ? (
          <ErrorState message={error} onRetry={loadData} />
        ) : admins.length === 0 ? (
          <EmptyState
            title="Нет данных"
            description="Данные администрации пока не загружены"
          />
        ) : (
          <>
            {/* Senior tabs */}
            <SeniorTabs
              seniors={seniors}
              selectedId={selectedSeniorId}
              onSelect={handleSelectSenior}
              animationsEnabled={settings.animationsEnabled}
            />

            {/* Senior hero */}
            {currentGroup && stats && (
              <>
                <SeniorHero
                  key={currentGroup.senior.steam64Id}
                  senior={currentGroup.senior}
                  subordinates={currentGroup.subordinates}
                  stats={stats}
                  animationsEnabled={settings.animationsEnabled}
                />

                {/* Summary cards */}
                <SummaryCards
                  stats={stats}
                  animationsEnabled={settings.animationsEnabled}
                />

                {/* Filters */}
                <FiltersBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  departmentFilter={departmentFilter}
                  onDepartmentFilterChange={setDepartmentFilter}
                  departments={departments}
                  sortKey={sortKey}
                  onSortKeyChange={setSortKey}
                  sortDirection={sortDirection}
                  onSortDirectionChange={setSortDirection}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />

                {/* Subordinates */}
                {currentGroup.subordinates.length > 0 ? (
                  <SubordinatesGrid
                    subordinates={currentGroup.subordinates}
                    searchQuery={searchQuery}
                    statusFilter={statusFilter}
                    departmentFilter={departmentFilter}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    viewMode={viewMode}
                    animationsEnabled={settings.animationsEnabled}
                  />
                ) : (
                  <EmptyState
                    title="Нет подопечных"
                    description="У этого старшего администратора пока нет подопечных"
                    imageUrl="https://i.imgur.com/gykWRac.png"
                  />
                )}
              </>
            )}

            {/* Unassigned section */}
            <UnassignedSection
              admins={unassigned}
              searchQuery={searchQuery}
              statusFilter={statusFilter}
              departmentFilter={departmentFilter}
              sortKey={sortKey}
              sortDirection={sortDirection}
              viewMode={viewMode}
              animationsEnabled={settings.animationsEnabled}
            />
          </>
        )}
      </main>

      {/* Settings modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onSettingsChange={handleSettingsChange}
      />
    </div>
  );
}
