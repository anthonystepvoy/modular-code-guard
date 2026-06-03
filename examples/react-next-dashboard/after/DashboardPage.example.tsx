"use client";

import { DashboardHeader } from "./components/DashboardHeader.example";
import { DashboardStats } from "./components/DashboardStats.example";
import { FiltersBar } from "./components/FiltersBar.example";
import { RecentUsersTable } from "./components/RecentUsersTable.example";
import { useDashboardData } from "./hooks/useDashboardData.example";
import { useDashboardFilters } from "./hooks/useDashboardFilters.example";

export default function DashboardPage() {
  const { users, isLoading } = useDashboardData();
  const { filteredUsers, query, setQuery, status, setStatus, totalRevenue } = useDashboardFilters(users);

  return (
    <main>
      <DashboardHeader userCount={filteredUsers.length} />
      <FiltersBar query={query} status={status} onQueryChange={setQuery} onStatusChange={setStatus} />
      <DashboardStats totalRevenue={totalRevenue} />
      <RecentUsersTable users={filteredUsers} isLoading={isLoading} />
    </main>
  );
}
