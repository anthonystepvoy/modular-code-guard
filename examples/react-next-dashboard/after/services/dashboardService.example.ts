import { DashboardUser } from "../types/dashboard.types.example";

export async function fetchDashboardUsers(): Promise<DashboardUser[]> {
  return [
    { id: "1", name: "Ava Chen", email: "ava@example.com", status: "active", revenue: 12400 },
    { id: "2", name: "Miles Grant", email: "miles@example.com", status: "inactive", revenue: 3900 },
    { id: "3", name: "Nora Patel", email: "nora@example.com", status: "active", revenue: 8400 },
  ];
}
