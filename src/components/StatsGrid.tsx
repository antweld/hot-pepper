import type { DashboardStat } from "../mocks/dashboardMock";

interface StatsGridProps {
  stats: DashboardStat[];
}

function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.id}>
          <div className="stat-top">
            <span>{stat.title}</span>
          </div>

          <h2>{stat.value}</h2>
          <p>{stat.description}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsGrid;
