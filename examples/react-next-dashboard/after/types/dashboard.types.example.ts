export type UserStatus = "active" | "inactive";

export type DashboardStatusFilter = "all" | UserStatus;

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  revenue: number;
};
