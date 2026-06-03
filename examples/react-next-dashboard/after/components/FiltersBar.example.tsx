import { DashboardStatusFilter } from "../types/dashboard.types.example";

type FiltersBarProps = {
  query: string;
  status: DashboardStatusFilter;
  onQueryChange: (query: string) => void;
  onStatusChange: (status: DashboardStatusFilter) => void;
};

export function FiltersBar({ query, status, onQueryChange, onStatusChange }: FiltersBarProps) {
  return (
    <section>
      <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search users" />
      <select value={status} onChange={(event) => onStatusChange(event.target.value as DashboardStatusFilter)}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </section>
  );
}
