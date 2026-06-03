import { DashboardUser } from "../types/dashboard.types.example";
import { formatDashboardCurrency } from "../utils/formatDashboardCurrency.example";

type RecentUsersTableProps = {
  users: DashboardUser[];
  isLoading: boolean;
};

export function RecentUsersTable({ users, isLoading }: RecentUsersTableProps) {
  if (isLoading) {
    return <p>Loading users...</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Status</th>
          <th>Revenue</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.status}</td>
            <td>{formatDashboardCurrency(user.revenue)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
