import { useEffect, useState } from "react";
import { fetchDashboardUsers } from "../services/dashboardService.example";
import { DashboardUser } from "../types/dashboard.types.example";

export function useDashboardData() {
  const [users, setUsers] = useState<DashboardUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetchDashboardUsers()
      .then((nextUsers) => {
        if (isMounted) {
          setUsers(nextUsers);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { users, isLoading };
}
