import type { MonthlyMetric } from '../data/mockData';

interface RevenueChartProps {
  data: MonthlyMetric[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h3>Monthly Gross Revenue</h3>
          <p className="muted">Last 6 months across active storefronts</p>
        </div>
        <span className="pill-soft">USD</span>
      </div>

      <div className="chart-wrap" role="img" aria-label="Monthly gross revenue bar chart">
        {data.map((item) => {
          const heightPct = Math.round((item.revenue / maxRevenue) * 100);
          return (
            <div key={item.month} className="chart-col">
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ height: `${heightPct}%` }}
                  title={`${item.month}: $${item.revenue.toLocaleString()}`}
                />
              </div>
              <span className="bar-value">\${(item.revenue / 1000).toFixed(1)}k</span>
              <span className="bar-label">{item.month}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
