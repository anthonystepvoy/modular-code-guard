type DashboardHeaderProps = {
  userCount: number;
};

export function DashboardHeader({ userCount }: DashboardHeaderProps) {
  return (
    <header>
      <h1>Dashboard</h1>
      <p>{userCount} users</p>
    </header>
  );
}
