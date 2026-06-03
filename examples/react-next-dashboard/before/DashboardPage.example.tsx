"use client";

import { useEffect, useMemo, useState } from "react";

type UserStatus = "active" | "inactive";

type DashboardUser = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  revenue: number;
};

async function fetchDashboardUsers(): Promise<DashboardUser[]> {
  return [
    { id: "1", name: "Ava Chen", email: "ava@example.com", status: "active", revenue: 12400 },
    { id: "2", name: "Miles Grant", email: "miles@example.com", status: "inactive", revenue: 3900 },
    { id: "3", name: "Nora Patel", email: "nora@example.com", status: "active", revenue: 8400 },
  ];
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export default function DashboardPage() {
  const [users, setUsers] = useState<DashboardUser[]>([]);
  const [status, setStatus] = useState<"all" | UserStatus>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchDashboardUsers().then(setUsers);
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesStatus = status === "all" || user.status === status;
      const matchesQuery = user.name.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [query, status, users]);

  const totalRevenue = filteredUsers.reduce((sum, user) => sum + user.revenue, 0);

  return (
    <main>
      <header>
        <h1>Dashboard</h1>
        <p>{filteredUsers.length} users</p>
      </header>

      <section>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search users" />
        <select value={status} onChange={(event) => setStatus(event.target.value as "all" | UserStatus)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </section>

      <section>
        <strong>Total revenue</strong>
        <span>{formatCurrency(totalRevenue)}</span>
      </section>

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
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.status}</td>
              <td>{formatCurrency(user.revenue)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
