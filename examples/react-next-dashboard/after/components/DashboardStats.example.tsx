import { formatDashboardCurrency } from "../utils/formatDashboardCurrency.example";

type DashboardStatsProps = {
  totalRevenue: number;
};

export function DashboardStats({ totalRevenue }: DashboardStatsProps) {
  return (
    <section>
      <strong>Total revenue</strong>
      <span>{formatDashboardCurrency(totalRevenue)}</span>
    </section>
  );
}
