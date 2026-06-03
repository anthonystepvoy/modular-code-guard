import { useMemo, useState } from "react";
import { DashboardStatusFilter, DashboardUser } from "../types/dashboard.types.example";

export function useDashboardFilters(users: DashboardUser[]) {
  const [status, setStatus] = useState<DashboardStatusFilter>("all");
  const [query, setQuery] = useState("");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesStatus = status === "all" || user.status === status;
      const matchesQuery = user.name.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [query, status, users]);

  const totalRevenue = useMemo(() => {
    return filteredUsers.reduce((sum, user) => sum + user.revenue, 0);
  }, [filteredUsers]);

  return {
    filteredUsers,
    query,
    setQuery,
    status,
    setStatus,
    totalRevenue,
  };
}
